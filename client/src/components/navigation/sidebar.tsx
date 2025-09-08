import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { User, Briefcase, Trophy, Eye, EyeOff, Share2, Download } from "lucide-react";
import { cn } from "@/lib/utils";
import { useIsMobile } from "@/hooks/use-mobile";

interface SidebarProps {
  currentSection: string;
  setCurrentSection: (section: string) => void;
  isEditMode: boolean;
  toggleMode: () => void;
  isOpen: boolean;
  onClose: () => void;
}

export default function Sidebar({ 
  currentSection, 
  setCurrentSection, 
  isEditMode, 
  toggleMode, 
  isOpen, 
  onClose 
}: SidebarProps) {
  const isMobile = useIsMobile();

  const handleSectionChange = (section: string) => {
    setCurrentSection(section);
    if (isMobile) {
      onClose();
    }
  };

  const handleShare = () => {
    const shareUrl = `${window.location.origin}/share`;
    if (navigator.share) {
      navigator.share({
        title: 'Professional Portfolio',
        text: 'Check out this professional portfolio',
        url: shareUrl,
      });
    } else {
      navigator.clipboard.writeText(shareUrl);
    }
  };

  const handleExportPDF = () => {
    // This would integrate with a PDF generation service
    console.log('Export PDF functionality would be implemented here');
  };

  return (
    <>
      {/* Overlay for mobile */}
      {isMobile && isOpen && (
        <div 
          className="fixed inset-0 bg-black/50 z-30 lg:hidden"
          onClick={onClose}
        />
      )}

      {/* Sidebar */}
      <aside className={cn(
        "w-64 bg-card/50 glass-effect border-r border-border fixed left-0 top-0 h-full z-40 transition-transform duration-300 ease-in-out lg:relative lg:translate-x-0",
        isMobile ? (isOpen ? "translate-x-0" : "-translate-x-full") : ""
      )}>
        <div className="p-6">
          {/* Header */}
          <div className="flex items-center gap-3 mb-8">
            <div className="w-10 h-10 bg-gradient-to-br from-primary to-secondary rounded-lg flex items-center justify-center">
              <User className="h-5 w-5 text-primary-foreground" />
            </div>
            <h1 className="text-xl font-bold text-gradient">Portfolio</h1>
          </div>
          
          {/* Navigation */}
          <nav className="space-y-2">
            <Button
              variant={currentSection === "profile" ? "default" : "ghost"}
              className={cn(
                "w-full justify-start gap-3",
                currentSection === "profile" && "nav-link active"
              )}
              onClick={() => handleSectionChange("profile")}
              data-testid="nav-user-information"
            >
              <User className="h-4 w-4" />
              <span>User Information</span>
            </Button>
            
            <Button
              variant={currentSection === "experiences" ? "default" : "ghost"}
              className={cn(
                "w-full justify-start gap-3",
                currentSection === "experiences" && "nav-link active"
              )}
              onClick={() => handleSectionChange("experiences")}
              data-testid="nav-experiences"
            >
              <Briefcase className="h-4 w-4" />
              <span>Experiences</span>
            </Button>
            
            <Button
              variant={currentSection === "achievements" ? "default" : "ghost"}
              className={cn(
                "w-full justify-start gap-3",
                currentSection === "achievements" && "nav-link active"
              )}
              onClick={() => handleSectionChange("achievements")}
              data-testid="nav-achievements"
            >
              <Trophy className="h-4 w-4" />
              <span>Achievements & Certifications</span>
            </Button>
          </nav>
          
          <Separator className="my-8" />
          
          {/* Actions */}
          <div className="space-y-2">
            <Button
              variant="ghost"
              className="w-full justify-start gap-3"
              onClick={toggleMode}
              data-testid="button-toggle-mode"
            >
              {isEditMode ? <Eye className="h-4 w-4" /> : <EyeOff className="h-4 w-4" />}
              <span>{isEditMode ? "View Mode" : "Edit Mode"}</span>
            </Button>
            
            <Button
              variant="ghost"
              className="w-full justify-start gap-3"
              onClick={handleShare}
              data-testid="button-share-portfolio"
            >
              <Share2 className="h-4 w-4" />
              <span>Share Portfolio</span>
            </Button>
            
            <Button
              variant="ghost"
              className="w-full justify-start gap-3"
              onClick={handleExportPDF}
              data-testid="button-export-pdf"
            >
              <Download className="h-4 w-4" />
              <span>Export PDF</span>
            </Button>
          </div>
        </div>
      </aside>
    </>
  );
}
