import { Link } from "react-router-dom";
import { FileText, MessageCircle, Share2 } from "lucide-react";

const Footer = () => {
  const handleShare = async () => {
    const shareData = {
      title: "Home Hazard Guidance",
      text: "Check out Home Hazard Guidance — a simple tool to help make your home safer.",
      url: window.location.origin,
    };

    if (navigator.share) {
      try {
        await navigator.share(shareData);
      } catch {
        // User cancelled or share failed silently
      }
    } else {
      await navigator.clipboard.writeText(shareData.url);
      alert("Link copied to clipboard!");
    }
  };

  return (
    <footer className="border-t border-border bg-card px-6 py-6">
      <div className="mx-auto flex max-w-lg items-center justify-center gap-6">
        <Link
          to="/disclaimer"
          className="flex items-center gap-1.5 text-sm font-medium text-muted-foreground transition-colors hover:text-primary"
        >
          <FileText className="h-4 w-4" />
          Disclaimer
        </Link>
        <span className="text-muted-foreground/40">·</span>
        <Link
          to="/feedback"
          className="flex items-center gap-1.5 text-sm font-medium text-muted-foreground transition-colors hover:text-primary"
        >
          <MessageCircle className="h-4 w-4" />
          Feedback / Help
        </Link>
        <span className="text-muted-foreground/40">·</span>
        <button
          onClick={handleShare}
          className="flex items-center gap-1.5 text-sm font-medium text-muted-foreground transition-colors hover:text-primary"
        >
          <Share2 className="h-4 w-4" />
          Share
        </button>
      </div>
    </footer>
  );
};

export default Footer;
