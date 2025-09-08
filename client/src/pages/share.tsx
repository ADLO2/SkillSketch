import { useParams } from "wouter";
import { useState } from "react";
import { usePortfolio } from "@/hooks/use-portfolio";
import UserInformation from "@/components/portfolio/user-information";
import Experiences from "@/components/portfolio/experiences";
import Achievements from "@/components/portfolio/achievements";
import ExperienceModal from "@/components/portfolio/experience-modal";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Share2, Download, ArrowLeft } from "lucide-react";

export default function Share() {
  const { userId } = useParams();
  const [currentSection, setCurrentSection] = useState<string>("profile");
  const [selectedExperienceId, setSelectedExperienceId] = useState<string | null>(null);
  
  const { data: portfolio, isLoading, error } = usePortfolio(userId);

  const openExperienceModal = (experienceId: string) => {
    setSelectedExperienceId(experienceId);
  };

  const closeExperienceModal = () => {
    setSelectedExperienceId(null);
  };

  const handleShare = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: `${portfolio?.userInformation?.fullName}'s Portfolio`,
          text: 'Check out this professional portfolio',
          url: window.location.href,
        });
      } catch (error) {
        console.log('Error sharing:', error);
      }
    } else {
      // Fallback to copying URL
      navigator.clipboard.writeText(window.location.href);
    }
  };

  const handleDownloadPDF = () => {
    // This would integrate with a PDF generation service
    console.log('Download PDF functionality would be implemented here');
  };

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto mb-4"></div>
          <p className="text-muted-foreground">Loading portfolio...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center text-destructive">
          <p>Failed to load portfolio data</p>
          <p className="text-sm text-muted-foreground mt-2">
            {error instanceof Error ? error.message : "Unknown error occurred"}
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen">
      {/* Header */}
      <header className="sticky top-0 z-40 bg-background/80 backdrop-blur-sm border-b border-border">
        <div className="container mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <Button 
                variant="ghost" 
                size="sm" 
                onClick={() => window.history.back()}
                data-testid="button-back"
              >
                <ArrowLeft className="h-4 w-4 mr-2" />
                Back
              </Button>
              <div>
                <h1 className="text-2xl font-bold text-gradient">
                  {portfolio?.userInformation?.fullName}'s Portfolio
                </h1>
                <p className="text-sm text-muted-foreground">
                  {portfolio?.userInformation?.professionalTitle}
                </p>
              </div>
            </div>
            
            <div className="flex items-center gap-2">
              <Button 
                variant="outline" 
                size="sm" 
                onClick={handleShare}
                data-testid="button-share"
              >
                <Share2 className="h-4 w-4 mr-2" />
                Share
              </Button>
              <Button 
                variant="outline" 
                size="sm" 
                onClick={handleDownloadPDF}
                data-testid="button-download"
              >
                <Download className="h-4 w-4 mr-2" />
                Download PDF
              </Button>
            </div>
          </div>
        </div>
      </header>

      {/* Navigation */}
      <div className="container mx-auto px-6 py-4">
        <Card className="glass-effect">
          <CardContent className="p-4">
            <nav className="flex flex-wrap gap-2">
              <Button
                variant={currentSection === "profile" ? "default" : "ghost"}
                size="sm"
                onClick={() => setCurrentSection("profile")}
                data-testid="nav-profile"
              >
                User Information
              </Button>
              <Button
                variant={currentSection === "experiences" ? "default" : "ghost"}
                size="sm"
                onClick={() => setCurrentSection("experiences")}
                data-testid="nav-experiences"
              >
                Experiences
              </Button>
              <Button
                variant={currentSection === "achievements" ? "default" : "ghost"}
                size="sm"
                onClick={() => setCurrentSection("achievements")}
                data-testid="nav-achievements"
              >
                Achievements
              </Button>
            </nav>
          </CardContent>
        </Card>
      </div>

      {/* Content */}
      <main>
        {currentSection === "profile" && (
          <UserInformation 
            userInformation={portfolio?.userInformation} 
            isEditMode={false} 
          />
        )}
        {currentSection === "experiences" && (
          <Experiences 
            experiences={portfolio?.experiences || []} 
            isEditMode={false}
            onExperienceClick={openExperienceModal}
          />
        )}
        {currentSection === "achievements" && (
          <Achievements 
            achievements={portfolio?.achievements || []} 
            isEditMode={false} 
          />
        )}
      </main>

      {/* Experience Modal */}
      {selectedExperienceId && (
        <ExperienceModal
          experienceId={selectedExperienceId}
          isEditMode={false}
          onClose={closeExperienceModal}
        />
      )}
    </div>
  );
}
