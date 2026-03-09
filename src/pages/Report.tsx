import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { ArrowLeft, RotateCcw, Download } from "lucide-react";
import { IllustratedAlertTriangle, IllustratedCheckCircle, IllustratedInfo, IllustratedGauge } from "@/components/IllustratedIcons";
import jsPDF from "jspdf";
import HazardCard from "@/components/HazardCard";
import Footer from "@/components/Footer";
import { useMemo } from "react";
import logoImage from "@/assets/logo-hhg.png";

export interface Hazard {
  id: string;
  title: string;
  room: string;
  severity: "high" | "medium" | "low";
  description: string;
  recommendation: string;
}

const Report = () => {
  const navigate = useNavigate();

  const hazards = useMemo<Hazard[]>(() => {
    try {
      const stored = sessionStorage.getItem("safepath_report");
      if (stored) return JSON.parse(stored);
    } catch {}
    return [];
  }, []);

  const severityOrder = { high: 0, medium: 1, low: 2 };
  const sorted = [...hazards].sort((a, b) => severityOrder[a.severity] - severityOrder[b.severity]);
  
  const highCount = hazards.filter((h) => h.severity === "high").length;
  const mediumCount = hazards.filter((h) => h.severity === "medium").length;
  const lowCount = hazards.filter((h) => h.severity === "low").length;
  const overallScore = Math.max(0, 100 - highCount * 20 - mediumCount * 10 - lowCount * 3);

  const downloadPDF = async () => {
    const doc = new jsPDF();
    const pageW = doc.internal.pageSize.getWidth();
    let y = 20;

    const checkPage = (needed: number) => {
      if (y + needed > 275) { doc.addPage(); y = 20; }
    };

    const logoModule = await import("@/assets/logo-hhg.png");
    const logoForPdf = await new Promise<string>((resolve) => {
      const img = new Image();
      img.crossOrigin = "anonymous";
      img.onload = () => {
        const canvas = document.createElement("canvas");
        canvas.width = img.width;
        canvas.height = img.height;
        const ctx = canvas.getContext("2d")!;
        ctx.drawImage(img, 0, 0);
        resolve(canvas.toDataURL("image/png"));
      };
      img.onerror = () => resolve("");
      img.src = logoModule.default;
    });

    // Title with logos
    const titleText = "Home Hazard Guidance";
    doc.setFontSize(22);
    doc.setFont("helvetica", "bold");
    doc.setTextColor(0, 128, 128);
    const titleWidth = doc.getTextWidth(titleText);
    const titleX = (pageW - titleWidth) / 2;
    if (logoForPdf) {
      doc.addImage(logoForPdf, "PNG", titleX - 18, y - 12, 14, 14);
      doc.addImage(logoForPdf, "PNG", titleX + titleWidth + 4, y - 12, 14, 14);
    }
    doc.text(titleText, pageW / 2, y, { align: "center" });
    doc.setTextColor(0);
    y += 10;
    doc.setFontSize(12);
    doc.setFont("helvetica", "normal");
    doc.text(`Home Hazard Indicator: ${overallScore}/100`, pageW / 2, y, { align: "center" });
    y += 6;
    doc.setTextColor(220, 50, 50);
    const highText = `${highCount} High`;
    doc.text(highText, pageW / 2 - doc.getTextWidth(`${highCount} High · ${mediumCount} Medium · ${lowCount} Low`) / 2, y);
    const afterHigh = pageW / 2 - doc.getTextWidth(`${highCount} High · ${mediumCount} Medium · ${lowCount} Low`) / 2 + doc.getTextWidth(highText);
    doc.setTextColor(0);
    doc.text(" · ", afterHigh, y);
    const afterDot1 = afterHigh + doc.getTextWidth(" · ");
    doc.setTextColor(200, 150, 0);
    const medText = `${mediumCount} Medium`;
    doc.text(medText, afterDot1, y);
    const afterMed = afterDot1 + doc.getTextWidth(medText);
    doc.setTextColor(0);
    doc.text(" · ", afterMed, y);
    const afterDot2 = afterMed + doc.getTextWidth(" · ");
    doc.setTextColor(40, 160, 80);
    doc.text(`${lowCount} Low`, afterDot2, y);
    doc.setTextColor(0);
    y += 12;

    // Line
    doc.setDrawColor(200);
    doc.line(15, y, pageW - 15, y);
    y += 10;

    // Checklist header
    doc.setFontSize(16);
    doc.setFont("helvetica", "bold");
    doc.text("Checklist", 15, y);
    y += 10;

    sorted.forEach((hazard, i) => {
      const cleanTitle = hazard.title.replace(/[&']/g, "");
      const cleanDesc = hazard.description.replace(/[&']/g, "");
      const cleanRec = hazard.recommendation.replace(/[&']/g, "");
      const cleanRoom = hazard.room.replace(/[&']/g, "");

      const severityLabel = hazard.severity === "high" ? "HIGH" : hazard.severity === "medium" ? "MEDIUM" : "LOW";

      // Estimate block height
      const descLines = doc.splitTextToSize(cleanDesc, pageW - 40);
      const recLines = doc.splitTextToSize(`Suggestion: ${cleanRec}`, pageW - 40);
      const blockHeight = 5 + 5 + descLines.length * 4 + 2 + recLines.length * 4 + 10;
      checkPage(blockHeight);

      // Severity background tint
      if (hazard.severity === "high") {
        doc.setFillColor(255, 235, 235);
      } else if (hazard.severity === "medium") {
        doc.setFillColor(255, 245, 225);
      } else {
        doc.setFillColor(230, 250, 235);
      }
      doc.roundedRect(13, y - 6, pageW - 26, blockHeight, 3, 3, "F");

      // Checkbox square
      doc.setDrawColor(100);
      doc.setLineWidth(0.5);
      doc.rect(17, y - 3, 4, 4);

      // Title + severity
      doc.setFontSize(11);
      doc.setFont("helvetica", "bold");
      doc.setTextColor(0);
      doc.text(`${cleanTitle}  [${severityLabel}]`, 24, y);
      y += 5;

      // Room
      doc.setFontSize(9);
      doc.setFont("helvetica", "normal");
      doc.setTextColor(120);
      doc.text(`Room assumption: ${cleanRoom}`, 24, y);
      y += 5;

      // Description
      doc.setTextColor(60);
      doc.text(descLines, 24, y);
      y += descLines.length * 4 + 2;

      // Recommendation
      doc.setTextColor(0);
      doc.setFont("helvetica", "bold");
      doc.text(recLines, 24, y);
      doc.setFont("helvetica", "normal");
      y += recLines.length * 4 + 10;

      doc.setTextColor(0);
    });

    // Disclaimer
    checkPage(30);
    y += 5;
    doc.setDrawColor(200);
    doc.line(15, y, pageW - 15, y);
    y += 8;
    doc.setFontSize(8);
    doc.setFont("helvetica", "italic");
    doc.setTextColor(120);
    const disclaimerText = "Disclaimer: This report is based solely on the photos or video you provided and reflects general home-safety principles. It is not a professional inspection or a comprehensive assessment, and some issues may not be identified. Any decisions about changes to your home or surroundings should be made using your own judgment or with advice from qualified professionals if you feel it is needed.";
    const disclaimerLines = doc.splitTextToSize(disclaimerText, pageW - 30);
    doc.text(disclaimerLines, 15, y);
    doc.setFont("helvetica", "normal");
    doc.setTextColor(0);

    doc.save("home-safety-checklist.pdf");
  };

  if (hazards.length === 0) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center bg-background px-6 text-center">
        <IllustratedCheckCircle className="mb-4" size={64} />
        <h1 className="mb-2 font-display text-2xl font-bold text-foreground">No Hazards Found</h1>
        <p className="mb-8 text-lg text-muted-foreground">
          Great news! No fall risks were detected. You can scan again to check other rooms.
        </p>
        <Button variant="hero" size="lg" onClick={() => navigate("/onboarding?step=3")}>
          <RotateCcw className="h-5 w-5" />
          Scan Another Room
        </Button>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <header className="flex items-center justify-center px-6 py-4">
        <div className="flex items-center gap-2">
          <img src={logoImage} alt="Home Hazard Guidance logo" className="h-10 w-10 object-contain" />
          <span className="text-xl font-bold tracking-tight text-primary" style={{ fontFamily: "'Inter', sans-serif" }}>
            HOME HAZARD GUIDANCE
          </span>
        </div>
      </header>

      <main className="mx-auto max-w-lg px-6 pb-12">
        {/* Score */}
        <div className="mb-8 rounded-2xl bg-card p-8 text-center shadow-lg">
          <IllustratedGauge className="mx-auto mb-3" size={120} value={overallScore} />
          <h1 className="font-display text-4xl font-extrabold text-foreground">
            {overallScore}<span className="text-xl text-muted-foreground">/100</span>
          </h1>
          <p className="mt-1 font-display text-lg font-bold text-primary">Home Hazard Indicator</p>
          <p className="mt-2 text-base text-muted-foreground">
            {overallScore >= 80 ? "Great job! Your home is quite safe." :
             overallScore >= 50 ? "Some improvements are recommended." :
             "Several hazards were found. Let's fix them!"}
          </p>
        </div>

        {/* Summary */}
        <div className="mb-8 grid grid-cols-3 gap-3">
          <div className="rounded-xl bg-danger/10 p-4 text-center">
            <IllustratedAlertTriangle className="mx-auto mb-1" size={28} />
            <p className="font-display text-xl font-bold text-danger">{highCount}</p>
            <p className="text-sm text-muted-foreground">High</p>
          </div>
          <div className="rounded-xl bg-warning/10 p-4 text-center">
            <IllustratedInfo className="mx-auto mb-1" size={28} />
            <p className="font-display text-xl font-bold text-warning">{mediumCount}</p>
            <p className="text-sm text-muted-foreground">Medium</p>
          </div>
          <div className="rounded-xl bg-success/10 p-4 text-center">
            <IllustratedCheckCircle className="mx-auto mb-1" size={28} />
            <p className="font-display text-xl font-bold text-success">{lowCount}</p>
            <p className="text-sm text-muted-foreground">Low</p>
          </div>
        </div>

        {/* Download PDF */}
        <Button variant="outline" size="lg" className="mb-6 w-full" onClick={downloadPDF}>
          <Download className="h-5 w-5" />
          Download Checklist PDF
        </Button>

        {/* All */}
        <h2 className="mb-4 font-display text-xl font-bold text-foreground">All Identified Hazards</h2>
        <div className="mb-8 space-y-4">
          {sorted.map((hazard) => (
            <HazardCard key={hazard.id} hazard={hazard} />
          ))}
        </div>

        {/* Actions */}
        <div className="space-y-3">
          <Button variant="hero" size="lg" className="w-full" onClick={() => navigate("/onboarding?step=3")}>
            <RotateCcw className="h-5 w-5" />
            Rescan a Room
          </Button>
          <Button variant="outline" size="lg" className="w-full" onClick={downloadPDF}>
            <Download className="h-5 w-5" />
            Save Hazard List
          </Button>
        </div>

        <p className="mt-6 text-center text-sm text-muted-foreground">
          If you don't download/save the Hazard list there will be no way to retrieve it once you leave this page.
        </p>

        <Button
          variant="outline"
          size="lg"
          className="mt-4 w-full"
          onClick={() => navigate("/")}
        >
          <ArrowLeft className="h-5 w-5" />
          Home
        </Button>

        <p className="mt-4 text-center text-xs text-muted-foreground/70 italic">
          Disclaimer: This report is based solely on the photos or video you provided and reflects general home‑safety principles. It is not a professional inspection or a comprehensive assessment, and some issues may not be identified. Any decisions about changes to your home or surroundings should be made using your own judgment or with advice from qualified professionals if you feel it is needed.
        </p>
      </main>

      <Footer />
    </div>
  );
};

export default Report;
