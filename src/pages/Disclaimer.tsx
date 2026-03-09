import { ArrowLeft } from "lucide-react";
import { useNavigate } from "react-router-dom";
import logoImage from "@/assets/logo-hhg.png";

const Disclaimer = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-background">
      <header className="flex items-center justify-between px-6 py-4">
        <button onClick={() => navigate(-1)} className="flex items-center gap-1 text-lg font-medium text-muted-foreground">
          <ArrowLeft className="h-5 w-5" />
          Back
        </button>
        <img src={logoImage} alt="Home Hazard Guidance logo" className="h-8 w-8 object-contain" />
      </header>

      <main className="mx-auto max-w-lg px-6 pb-12 pt-4">
        <h1 className="mb-6 font-display text-2xl font-bold text-foreground">Disclaimer</h1>

        <div className="space-y-4 text-base text-muted-foreground leading-relaxed">
          <p>
            This report is based solely on the photos or video you provided and reflects general home‑safety principles. It is not a professional inspection or a comprehensive assessment, and some issues may not be identified.
          </p>
          <p>
            Any decisions about changes to your home or surroundings should be made using your own judgment or with advice from qualified professionals if you feel it is needed.
          </p>
          <p>
            Home Hazard Guidance is intended as a helpful tool to raise awareness of common fall‑risk and injury‑risk factors. It does not guarantee the detection of all hazards, nor does it replace the expertise of a certified home inspector, occupational therapist, or other qualified professional.
          </p>
          <p>
            By using this service, you acknowledge that the information provided is for general guidance only and that Home Hazard Guidance, its creators, and affiliates accept no liability for any loss, injury, or damage arising from the use of or reliance on this report.
          </p>
        </div>
      </main>
    </div>
  );
};

export default Disclaimer;
