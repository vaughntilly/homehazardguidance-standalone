import { useState, useRef, useCallback, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Square, RotateCcw, ArrowLeft, Loader2, Plus, Trash2, Pause, Play } from "lucide-react";
import { IllustratedCamera, IllustratedVideo, IllustratedImage, IllustratedCheckCircle } from "@/components/IllustratedIcons";
import { toast } from "sonner";
import { Progress } from "@/components/ui/progress";
import { supabase } from "@/integrations/supabase/client";

type ScanPhase = "ready" | "modeSelect" | "photo" | "video" | "uploading" | "analyzing";
type VideoState = "recording" | "paused";

const MAX_PHOTOS = 15;
const MAX_VIDEO_SECONDS = 240; // 4 minutes

const Scan = () => {
  const navigate = useNavigate();
  const [phase, setPhase] = useState<ScanPhase>("ready");
  const [photos, setPhotos] = useState<string[]>([]);
  const [videoSeconds, setVideoSeconds] = useState(0);
  const [videoState, setVideoState] = useState<VideoState>("recording");
  const [showCaptureToast, setShowCaptureToast] = useState(false);
  const [captureCount, setCaptureCount] = useState(0);
  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const frameIntervalRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const videoFramesRef = useRef<string[]>([]);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const stopStream = useCallback(() => {
    streamRef.current?.getTracks().forEach((t) => t.stop());
    streamRef.current = null;
  }, []);

  const clearTimers = useCallback(() => {
    if (timerRef.current) clearInterval(timerRef.current);
    if (frameIntervalRef.current) clearInterval(frameIntervalRef.current);
    timerRef.current = null;
    frameIntervalRef.current = null;
  }, []);

  const captureFrame = useCallback((): string | null => {
    const video = videoRef.current;
    const canvas = canvasRef.current;
    if (!video || !canvas) return null;
    let w = video.videoWidth || 640;
    let h = video.videoHeight || 480;
    canvas.width = w;
    canvas.height = h;
    const ctx = canvas.getContext("2d");
    if (!ctx) return null;
    ctx.drawImage(video, 0, 0, w, h);
    try {
      const dataUrl = canvas.toDataURL("image/jpeg", 0.85);
      const base64 = dataUrl.split(",")[1];
      if (!base64 || base64.length < 100) return null;
      return base64;
    } catch {
      return null;
    }
  }, []);

  const deductCredit = useCallback(async () => {
    try {
      const deviceId = localStorage.getItem("safepath_device_id");
      if (!deviceId) return;
      const { data } = await supabase
        .from("scan_credits")
        .select("credits")
        .eq("device_id", deviceId)
        .maybeSingle();
      if (data && data.credits > 0) {
        await supabase
          .from("scan_credits")
          .update({ credits: data.credits - 1 })
          .eq("device_id", deviceId);
      }
    } catch (err) {
      console.error("Failed to deduct credit:", err);
    }
  }, []);

  const analyzeImages = useCallback(async (images: string[]) => {
    setPhase("analyzing");
    try {
      const resp = await fetch(
        `${import.meta.env.VITE_SUPABASE_URL}/functions/v1/analyze-home`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY}`,
          },
          body: JSON.stringify({ images }),
        }
      );
      if (!resp.ok) {
        const err = await resp.json().catch(() => ({}));
        throw new Error(err.error || `Error ${resp.status}`);
      }
      const data = await resp.json();
      const hazards = data.hazards || [];
      sessionStorage.setItem("safepath_report", JSON.stringify(hazards));

      // Only deduct a credit if hazards were found
      if (hazards.length > 0) {
        await deductCredit();
      }

      navigate("/report");
    } catch (e: any) {
      toast.error(e.message || "Analysis failed. Please try again.");
      setPhase("ready");
    }
  }, [navigate, deductCredit]);

  const startCamera = useCallback(async () => {
    if (!navigator.mediaDevices?.getUserMedia) {
      toast.error("Your browser doesn't support camera access. Please try uploading photos instead.");
      return false;
    }
    const constraints = [
      { video: { facingMode: { ideal: "environment" } }, audio: false },
      { video: true, audio: false },
    ];
    let stream: MediaStream | null = null;
    for (const c of constraints) {
      try {
        stream = await navigator.mediaDevices.getUserMedia(c);
        break;
      } catch { /* try next */ }
    }
    if (!stream) {
      toast.error("Could not access camera. Please check permissions or upload photos instead.");
      return false;
    }
    streamRef.current = stream;
    return true;
  }, []);

  // Attach stream to video when entering photo/video mode
  useEffect(() => {
    if ((phase === "photo" || phase === "video") && videoRef.current && streamRef.current) {
      videoRef.current.srcObject = streamRef.current;
      videoRef.current.play().catch(() => {});
    }
  }, [phase]);

  const handleStartCamera = useCallback(async () => {
    const ok = await startCamera();
    if (ok) setPhase("modeSelect");
  }, [startCamera]);

  const selectPhotoMode = useCallback(() => {
    setPhotos([]);
    setPhase("photo");
  }, []);

  const startVideoTimers = useCallback(() => {
    timerRef.current = setInterval(() => {
      setVideoSeconds((prev) => prev + 1);
    }, 1000);
    frameIntervalRef.current = setInterval(() => {
      const frame = captureFrame();
      if (frame) videoFramesRef.current.push(frame);
    }, 15000);
  }, [captureFrame]);

  const selectVideoMode = useCallback(() => {
    videoFramesRef.current = [];
    setVideoSeconds(0);
    setVideoState("recording");
    setPhase("video");
    startVideoTimers();
    setTimeout(() => {
      const frame = captureFrame();
      if (frame) videoFramesRef.current.push(frame);
    }, 1500);
  }, [captureFrame, startVideoTimers]);

  const pauseVideo = useCallback(() => {
    clearTimers();
    setVideoState("paused");
  }, [clearTimers]);

  const resumeVideo = useCallback(() => {
    setVideoState("recording");
    startVideoTimers();
  }, [startVideoTimers]);

  // Auto-stop video at max duration
  useEffect(() => {
    if (phase === "video" && videoSeconds >= MAX_VIDEO_SECONDS) {
      handleStopVideo();
    }
  }, [videoSeconds, phase]);

  const takePhoto = useCallback(() => {
    if (photos.length >= MAX_PHOTOS) {
      toast.error(`Maximum ${MAX_PHOTOS} photos reached.`);
      return;
    }
    const frame = captureFrame();
    if (frame) {
      setPhotos((prev) => [...prev, frame]);
      setCaptureCount(photos.length + 1);
      setShowCaptureToast(true);
      setTimeout(() => setShowCaptureToast(false), 1200);
    } else {
      toast.error("Could not capture photo. Try again.");
    }
  }, [captureFrame, photos.length]);

  const removePhoto = useCallback((index: number) => {
    setPhotos((prev) => prev.filter((_, i) => i !== index));
  }, []);

  const handleAnalyzePhotos = useCallback(() => {
    if (photos.length === 0) {
      toast.error("Please capture at least one photo.");
      return;
    }
    stopStream();
    analyzeImages(photos);
  }, [photos, stopStream, analyzeImages]);

  const handleStopVideo = useCallback(() => {
    clearTimers();
    // Capture one final frame
    const finalFrame = captureFrame();
    if (finalFrame) videoFramesRef.current.push(finalFrame);
    stopStream();
    const frames = videoFramesRef.current;
    if (frames.length === 0) {
      toast.error("No frames captured. Please try again.");
      setPhase("ready");
      return;
    }
    analyzeImages(frames);
  }, [clearTimers, captureFrame, stopStream, analyzeImages]);

  const handleFileUpload = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files || []);
    if (files.length === 0) return;
    if (files.length > MAX_PHOTOS) {
      toast.error(`Maximum ${MAX_PHOTOS} photos allowed.`);
      return;
    }
    setPhase("analyzing");
    const promises = files.map(
      (file) =>
        new Promise<string>((resolve, reject) => {
          const reader = new FileReader();
          reader.onload = () => resolve((reader.result as string).split(",")[1]);
          reader.onerror = reject;
          reader.readAsDataURL(file);
        })
    );
    Promise.all(promises)
      .then((images) => analyzeImages(images))
      .catch(() => {
        toast.error("Failed to read files.");
        setPhase("ready");
      });
  }, [analyzeImages]);

  const resetScan = useCallback(() => {
    clearTimers();
    stopStream();
    setPhase("ready");
    setPhotos([]);
    setVideoSeconds(0);
    videoFramesRef.current = [];
  }, [clearTimers, stopStream]);

  const formatTime = (s: number) => {
    const m = Math.floor(s / 60);
    const sec = s % 60;
    return `${m}:${sec.toString().padStart(2, "0")}`;
  };

  return (
    <div className="flex min-h-screen flex-col bg-foreground">
      <canvas ref={canvasRef} className="hidden" />
      <input
        ref={fileInputRef}
        type="file"
        accept="image/*"
        multiple
        className="hidden"
        onChange={handleFileUpload}
      />

      <header className="flex items-center justify-between px-6 py-4 text-background">
        <button
          onClick={() => { resetScan(); navigate(-1); }}
          className="flex items-center gap-1 text-lg font-medium"
        >
          <ArrowLeft className="h-5 w-5" />
          Back
        </button>
        <span className="font-display text-base">
          {phase === "photo" ? "Photo Mode" : phase === "video" ? "Video Mode" : phase === "analyzing" ? "Analyzing..." : "Camera"}
        </span>
      </header>

      <main className="relative flex flex-1 items-center justify-center">
        {/* Ready state */}
        {phase === "ready" && (
          <div className="flex flex-col items-center gap-6 px-6 text-center">
            <div className="flex h-28 w-28 items-center justify-center">
              <IllustratedCamera size={80} />
            </div>
            <h2 className="font-display text-2xl font-bold text-background">
              Ready to Scan
            </h2>
            <p className="text-lg text-background/70">
              Use your camera to scan your home, or upload photos of rooms.
            </p>
          </div>
        )}

        {/* Mode selection */}
        {phase === "modeSelect" && (
          <div className="flex flex-col items-center gap-6 px-6 text-center">
            <h2 className="font-display text-2xl font-bold text-background">
              Choose Capture Mode
            </h2>
            <p className="text-lg text-background/70">
              Take photos of spaces you want scanned, or record a slow walkthrough video.
            </p>
            <div className="flex w-full max-w-sm flex-col gap-4 pt-4">
              <button
                onClick={selectPhotoMode}
                className="flex items-center gap-4 rounded-2xl bg-background/10 p-6 text-left transition-colors hover:bg-background/20"
              >
                <div className="flex h-14 w-14 shrink-0 items-center justify-center">
                   <IllustratedCamera size={48} />
                </div>
                <div>
                  <p className="font-display text-lg font-bold text-background">Photo Mode</p>
                  <p className="text-sm text-background/60">Capture up to {MAX_PHOTOS} photos</p>
                </div>
              </button>
              <button
                onClick={selectVideoMode}
                className="flex items-center gap-4 rounded-2xl bg-background/10 p-6 text-left transition-colors hover:bg-background/20"
              >
                <div className="flex h-14 w-14 shrink-0 items-center justify-center">
                   <IllustratedVideo size={48} />
                </div>
                <div>
                  <p className="font-display text-lg font-bold text-background">Video Mode</p>
                  <p className="text-sm text-background/60">Record up to 4 minutes</p>
                </div>
              </button>
            </div>
          </div>
        )}

        {/* Camera preview for photo & video */}
        {(phase === "photo" || phase === "video") && (
          <video
            ref={videoRef}
            autoPlay
            playsInline
            muted
            className="absolute inset-0 h-full w-full object-cover"
          />
        )}

        {/* Photo captured popup */}
        {phase === "photo" && showCaptureToast && (
          <div className="absolute inset-0 z-20 flex items-center justify-center pointer-events-none">
            <div className="flex flex-col items-center gap-3 rounded-2xl bg-background/95 px-8 py-6 shadow-2xl backdrop-blur-md animate-in fade-in zoom-in-95 duration-200">
              <IllustratedCheckCircle size={48} />
              <p className="font-display text-lg font-bold text-foreground">
                Photo {captureCount} Captured!
              </p>
            </div>
          </div>
        )}

        {/* Photo mode overlay */}
        {phase === "photo" && (
          <div className="absolute top-4 left-4 right-4 z-10">
            <div className="rounded-2xl border border-border bg-card p-4 shadow-elevated">
              <div className="mb-2 flex items-center justify-between">
                <p className="font-display text-sm font-bold text-card-foreground">
                  📸 {photos.length} / {MAX_PHOTOS} photos
                </p>
                <Progress value={(photos.length / MAX_PHOTOS) * 100} className="ml-4 h-2 w-24" />
              </div>
              {photos.length > 0 && (
                <div className="flex gap-2 overflow-x-auto pb-1">
                  {photos.map((_, i) => (
                    <div
                      key={i}
                      className="relative flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-primary/10"
                    >
                      <span className="text-xs font-bold text-primary">{i + 1}</span>
                      <button
                        onClick={() => removePhoto(i)}
                        className="absolute -right-1 -top-1 flex h-4 w-4 items-center justify-center rounded-full bg-destructive text-destructive-foreground"
                      >
                        <Trash2 className="h-2.5 w-2.5" />
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        )}

        {/* Video mode overlay */}
        {phase === "video" && (
          <div className="absolute top-4 left-4 right-4 z-10">
            <div className="rounded-2xl border border-border bg-card p-4 shadow-elevated">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  {videoState === "recording" ? (
                    <span className="h-3 w-3 animate-pulse rounded-full bg-destructive" />
                  ) : (
                    <span className="h-3 w-3 rounded-full bg-muted-foreground" />
                  )}
                  <p className="font-display text-sm font-bold text-card-foreground">
                    {videoState === "paused" ? "⏸ Paused" : "🎥 Recording"} — {formatTime(videoSeconds)}
                  </p>
                </div>
                <span className="text-xs text-muted-foreground">
                  Max {formatTime(MAX_VIDEO_SECONDS)}
                </span>
              </div>
              <Progress value={(videoSeconds / MAX_VIDEO_SECONDS) * 100} className="mt-2 h-2" />
            </div>
          </div>
        )}

        {/* Analyzing overlay */}
        {phase === "analyzing" && (
          <div className="absolute inset-0 z-10 flex flex-col items-center justify-center bg-foreground/80 backdrop-blur-sm">
            <Loader2 className="mb-6 h-16 w-16 animate-spin text-primary" />
            <h2 className="font-display text-2xl font-bold text-background">
              Analyzing Your Home...
            </h2>
            <p className="mt-2 text-lg text-background/70">
              Our AI is identifying potential hazards.
            </p>
          </div>
        )}
      </main>

      {/* Bottom controls */}
      <div className="z-10 px-6 pb-8 pt-4">
        {phase === "ready" && (
          <div className="space-y-3">
            <Button variant="hero" size="xl" className="w-full" onClick={handleStartCamera}>
              <IllustratedCamera size={28} />
              Start Camera
            </Button>
            <Button
              variant="outline"
              size="lg"
              className="w-full border-background/30 text-background hover:bg-background/10 hover:text-background"
              onClick={() => fileInputRef.current?.click()}
            >
              <IllustratedImage size={24} />
              Upload Photos Instead
            </Button>
            <p className="text-center text-sm text-background/50">
              Any photo or video uploads you don't use won't be carried over to future scans.
            </p>
          </div>
        )}

        {phase === "modeSelect" && (
          <Button
            variant="outline"
            size="lg"
            className="w-full border-background/30 text-background hover:bg-background/10 hover:text-background"
            onClick={resetScan}
          >
            <ArrowLeft className="h-5 w-5" />
            Cancel
          </Button>
        )}

        {phase === "photo" && (
          <div className="flex gap-3">
            <Button
              variant="outline"
              size="lg"
              className="border-background/30 text-background hover:bg-background/10 hover:text-background"
              onClick={resetScan}
            >
              <RotateCcw className="h-5 w-5" />
            </Button>
            <Button
              variant="hero"
              size="lg"
              className="flex-1"
              onClick={takePhoto}
              disabled={photos.length >= MAX_PHOTOS}
            >
              <Plus className="h-5 w-5" />
              Take Photo ({photos.length}/{MAX_PHOTOS})
            </Button>
            {photos.length > 0 && (
              <Button variant="accent" size="lg" onClick={handleAnalyzePhotos}>
                Analyze
              </Button>
            )}
          </div>
        )}

        {phase === "video" && (
          <div className="flex gap-3">
            <Button
              variant="outline"
              size="lg"
              className="border-background/30 text-background hover:bg-background/10 hover:text-background"
              onClick={resetScan}
            >
              <RotateCcw className="h-5 w-5" />
            </Button>
            <Button
              variant={videoState === "recording" ? "secondary" : "hero"}
              size="lg"
              className="flex-1"
              onClick={videoState === "recording" ? pauseVideo : resumeVideo}
            >
              {videoState === "recording" ? (
                <><Pause className="h-5 w-5" /> Pause</>
              ) : (
                <><Play className="h-5 w-5" /> Resume</>
              )}
            </Button>
            <Button variant="accent" size="lg" className="flex-1" onClick={handleStopVideo}>
              <Square className="h-5 w-5" />
              Stop & Analyze
            </Button>
          </div>
        )}
      </div>
    </div>
  );
};

export default Scan;
