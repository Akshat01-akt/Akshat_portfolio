import { Download } from "lucide-react";
import { profile } from "@data/portfolio";
import { Button } from "@/components/ui/button";

export function ResumeButton() {
  if (!profile.resumeUrl)
    return (
      <Button variant="outline" size="lg" disabled className="border-dashed">
        <Download aria-hidden /> Resume coming soon
      </Button>
    );
  return (
    <Button variant="outline" size="lg" asChild>
      <a href={profile.resumeUrl} download><Download aria-hidden /> Download Resume</a>
    </Button>
  );
}
