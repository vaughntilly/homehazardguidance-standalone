import { useState, useEffect } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { ArrowRight, ArrowLeft } from "lucide-react";
import { IllustratedHome, IllustratedCamera, IllustratedShoppingCart, IllustratedHazardReview } from "@/components/IllustratedIcons";
import logoImage from "@/assets/logo-hhg.png";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "sonner";

const steps = [
  {
    icon: IllustratedHome,
    title: "Welcome to Home Hazard Guidance",
    description: "We help you identify common fall risks and suggest ways to reduce them. Our guidance is general and may not cover every hazard, so please use your own judgment and seek professional advice when needed.",
    tip: "Scan your own home or help out a loved one!",
  },
  {
    icon: IllustratedCamera,
    title: "How it Works",
    description: "You may upload up to 15 photos or a video of up to 4 minutes. Please only capture what feels safe and comfortable for you. The more you include, the more helpful your assessment may be, but it's not required.",
    tip: "Hold your phone steady at chest height. Move slowly — there's no rush!",
  },
  {
    icon: IllustratedHazardReview,
    title: "Your Home Guidance Report",
    description: "After you upload photos or video, we review what you've shared and create a personalized guidance report with improvement suggestions.",
    tip: "Suggestions are based on common home‑safety principles",
  },
];

const getDeviceId = (): string => {
  let id = localStorage.getItem("safepath_device_id");
  if (!id) {
    id = crypto.randomUUID();
    localStorage.setItem("safepath_device_id", id);
  }
  return id;
};

const Onboarding = () => {
  const [searchParams] = useSearchParams();
  const initialStep = Math.min(Math.max(0, Number(searchParams.get("step") || 1) - 1), steps.length - 1);
  const [currentStep, setCurrentStep] = useState(initialStep);
  const [credits, setCredits] = useState<number | null>(null);
  const navigate = useNavigate();
  const step = steps[currentStep];
  const isLast = currentStep === steps.length - 1;

  useEffect(() => {
    const fetchCredits = async () => {
      const deviceId = getDeviceId();
      const { data, error } = await supabase
        .from("scan_credits")
        .select("credits")
        .eq("device_id", deviceId)
        .maybeSingle();

      if (error) {
        console.error("Error fetching credits:", error);
        setCredits(0);
        return;
      }
      setCredits(data?.credits ?? 0);
    };
    fetchCredits();
  }, []);

  const handleBuyCredit = () => {
    toast.info("In-app purchase coming soon! For now, credits are managed through the app store.");
  };

  return (
    <div className="flex min-h-screen flex-col bg-background">
      {/* Progress bar */}
      <div className="mx-6 mt-4 h-2 overflow-hidden rounded-full bg-secondary">
        <div
          className="h-full rounded-full bg-primary transition-all duration-500"
          style={{ width: `${((currentStep + 1) / steps.length) * 100}%` }}
        />
      </div>

      <div className="flex items-center justify-end px-6 py-3">
        <span className="font-display text-senior-sm text-muted-foreground">
          Step {currentStep + 1} of {steps.length}
        </span>
      </div>

      <main className="flex flex-1 flex-col items-center justify-center px-6 py-12">
        <div className="mx-auto w-full max-w-md text-center">
          <div className="mx-auto mb-8 flex h-24 w-24 items-center justify-center animate-slide-up">
            <step.icon size={72} />
          </div>

          <h1 className="mb-4 font-display text-senior-2xl font-extrabold text-foreground animate-slide-up">
            {step.title}
          </h1>

          <p className="mb-6 text-senior-lg text-muted-foreground animate-slide-up">
            {step.description}
          </p>

          <div className="mb-10 rounded-xl bg-primary/5 p-4 animate-slide-up">
            <p className="text-senior-base font-medium text-primary">
              {step.tip}
            </p>
          </div>
        </div>
      </main>

      <div className="px-6 pb-8 space-y-3">
        {isLast ? (
          <>
            <Button
              variant="hero"
              size="xl"
              className="w-full"
              onClick={() => navigate("/scan")}
              disabled={credits !== null && credits <= 0}
            >
              Scan {credits !== null ? `(${credits} Available)` : ""}
              <ArrowRight className="h-6 w-6" />
            </Button>
            <Button
              variant="outline"
              size="lg"
              className="w-full"
              onClick={handleBuyCredit}
            >
              <IllustratedShoppingCart size={24} />
              Buy Scan
            </Button>
          </>
        ) : (
          <Button
            variant="hero"
            size="xl"
            className="w-full"
            onClick={() => setCurrentStep(currentStep + 1)}
          >
            Next
            <ArrowRight className="h-6 w-6" />
          </Button>
        )}
        <button
          onClick={() => currentStep > 0 ? setCurrentStep(currentStep - 1) : navigate("/")}
          className="flex w-full items-center justify-center gap-1 text-senior-base font-medium text-muted-foreground py-2"
        >
          <ArrowLeft className="h-5 w-5" />
          Back
        </button>
      </div>
    </div>
  );
};

export default Onboarding;
