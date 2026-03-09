import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useNavigate } from "react-router-dom";
import heroImage from "@/assets/hero-home.jpg";
import { IllustratedCamera, IllustratedFileText, IllustratedCheckCircle, IllustratedHazardReview } from "@/components/IllustratedIcons";
import logoImage from "@/assets/logo-hhg.png";
import Footer from "@/components/Footer";

const features = [
  {
    icon: IllustratedCamera,
    title: "Photograph or Record a Walkthrough",
    description: "Move through your home while recording a short video or add your photos.",
  },
  {
    icon: IllustratedHazardReview,
    title: "Hazard Review",
    description: "Home Hazard Guidance looks for signs of common fall‑risk factors and typical home‑safety concerns in what you've shared.",
  },
  {
    icon: IllustratedFileText,
    title: "Home Guidance Report",
    description: "Get a clear, prioritized list of suggestions based on common home-safety principles.",
  },
];

const Index = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="flex items-center justify-center px-6 py-4">
        <div className="flex items-center gap-2">
          <img src={logoImage} alt="Home Hazard Guidance logo" className="h-10 w-10 object-contain" />
          <span className="text-xl font-bold tracking-tight text-primary" style={{ fontFamily: "'Inter', sans-serif" }}>
            HOME HAZARD GUIDANCE
          </span>
        </div>
      </header>

      {/* Hero */}
      <section className="relative overflow-hidden px-6 pb-12 pt-8">
        <div className="mx-auto max-w-lg">
          <div className="mb-8 overflow-hidden rounded-2xl shadow-elevated">
            <img
              src={heroImage}
              alt="A warm, welcoming home interior"
              className="h-48 w-full object-cover sm:h-64"
              loading="lazy"
            />
          </div>

          <h1 className="mb-4 text-center font-display text-senior-3xl font-extrabold leading-tight text-foreground">
            Make Your Home <span className="text-primary">Safer</span>, Step&nbsp;by&nbsp;Step
          </h1>

          <p className="mb-8 text-center text-senior-lg text-muted-foreground">
            Home Hazard Guidance looks for signs of common fall‑ and injury‑risk factors in your home and offers suggestions to help you feel more confident in your space.
          </p>

          <Button
            variant="hero"
            size="xl"
            className="mb-8 w-full"
            onClick={() => navigate("/onboarding")}
          >
            Get Started
            <ArrowRight className="h-6 w-6" />
          </Button>

          {/* Example Hazards */}
          <div className="mb-6">
            <p className="mb-3 text-center text-senior-base font-semibold text-foreground">
              Examples of what Home Hazard Guidance may flag
            </p>
            <div className="flex flex-wrap justify-center gap-2">
              {["Missing handrails", "Tripping hazards", "Missing non-slip mats", "Poor lighting", "and far more"].map((label) => (
                <span key={label} className="rounded-full bg-primary/10 px-4 py-1.5 text-sm font-medium text-primary">
                  {label}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* How it Works */}
      <section className="bg-card px-6 py-12">
        <div className="mx-auto max-w-lg">
          <h2 className="mb-8 text-center font-display text-senior-2xl font-bold text-foreground">
            How It Works
          </h2>

          <div className="space-y-6">
            {features.map((feature, index) => (
              <div
                key={feature.title}
                className="flex items-start gap-4 rounded-xl bg-background p-5 shadow-card animate-slide-up"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <div className="flex h-14 w-14 shrink-0 items-center justify-center">
                  <feature.icon size={48} />
                </div>
                <div>
                  <h3 className="font-display text-senior-lg font-bold text-foreground">
                    {index + 1}. {feature.title}
                  </h3>
                  <p className="mt-1 text-senior-base text-muted-foreground">
                    {feature.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Reassurance */}
      <section className="px-6 py-12">
        <div className="mx-auto max-w-lg text-center">
          <img src={logoImage} alt="" className="mx-auto mb-4" style={{ width: 56, height: 56, objectFit: 'contain' }} />
          <h2 className="mb-3 font-display text-senior-2xl font-bold text-foreground">
            Built for You
          </h2>
          <p className="mb-8 text-senior-lg text-muted-foreground">
            Large buttons, clear instructions, and voice guidance make Home Hazard Guidance easy for everyone to use.
          </p>
          <Button
            variant="outline"
            size="lg"
            onClick={() => navigate("/onboarding")}
          >
            Start Your Assessment
            <ArrowRight className="h-5 w-5" />
          </Button>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Index;
