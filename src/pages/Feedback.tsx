import { ArrowLeft, Mail } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useNavigate } from "react-router-dom";
import Footer from "@/components/Footer";
import logoImage from "@/assets/logo-hhg.png";

const Feedback = () => {
  const navigate = useNavigate();

  return (
    <div className="flex min-h-screen flex-col bg-background">
      <header className="flex items-center gap-3 px-6 py-4">
        <Button variant="ghost" size="icon" onClick={() => navigate(-1)} aria-label="Go back">
          <ArrowLeft className="h-5 w-5" />
        </Button>
        <div className="flex items-center gap-2">
          <img src={logoImage} alt="Home Hazard Guidance logo" className="h-8 w-8 object-contain" />
          <span className="text-lg font-bold tracking-tight text-primary">Feedback / Help</span>
        </div>
      </header>

      <main className="flex flex-1 flex-col items-center px-6 py-8">
        <div className="w-full max-w-lg text-center">
          <h1 className="mb-2 font-display text-senior-2xl font-bold text-foreground">
            Need Help or Have Feedback?
          </h1>
          <p className="mb-6 text-senior-base text-muted-foreground">
            Reach out to us by email and we'll get back to you as soon as possible.
          </p>

          <a
            href="mailto:vaughnother@yahoo.com"
            className="inline-flex items-center gap-2 rounded-lg bg-primary px-6 py-3 text-lg font-semibold text-primary-foreground transition-colors hover:bg-primary/90"
          >
            <Mail className="h-5 w-5" />
            vaughnother@yahoo.com
          </a>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default Feedback;
