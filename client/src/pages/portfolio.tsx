import { useState } from "react";
import { usePortfolio } from "@/hooks/use-portfolio";
import Sidebar from "@/components/navigation/sidebar";
import UserInformation from "@/components/portfolio/user-information";
import Experiences from "@/components/portfolio/experiences";
import Achievements from "@/components/portfolio/achievements";
import ExperienceModal from "@/components/portfolio/experience-modal";
import { useIsMobile } from "@/hooks/use-mobile";

export default function Portfolio() {
  const [currentSection, setCurrentSection] = useState<string>("profile");
  const [isEditMode, setIsEditMode] = useState<boolean>(false);
  const [isSidebarOpen, setIsSidebarOpen] = useState<boolean>(false);
  const [selectedExperienceId, setSelectedExperienceId] = useState<string | null>(null);
  const isMobile = useIsMobile();
  
  const { data: portfolio, isLoading, error } = usePortfolio();

  const toggleMode = () => {
    setIsEditMode(!isEditMode);
  };

  const toggleSidebar = () => {
    setIsSidebarOpen(!isSidebarOpen);
  };

  const closeSidebar = () => {
    if (isMobile) {
      setIsSidebarOpen(false);
    }
  };

  const openExperienceModal = (experienceId: string) => {
    setSelectedExperienceId(experienceId);
  };

  const closeExperienceModal = () => {
    setSelectedExperienceId(null);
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
    <div className="flex min-h-screen">
      {/* Mobile Menu Toggle */}
      {isMobile && (
        <button 
          className="lg:hidden fixed top-4 left-4 z-50 bg-card p-2 rounded-lg glass-effect"
          onClick={toggleSidebar}
          data-testid="button-toggle-sidebar"
        >
          <i className="fas fa-bars text-primary"></i>
        </button>
      )}

      {/* Sidebar */}
      <Sidebar
        currentSection={currentSection}
        setCurrentSection={setCurrentSection}
        isEditMode={isEditMode}
        toggleMode={toggleMode}
        isOpen={isSidebarOpen}
        onClose={closeSidebar}
      />

      {/* Main Content */}
      <main className="flex-1 lg:ml-0 ml-0 min-h-screen">
        {currentSection === "profile" && (
          <UserInformation 
            userInformation={portfolio?.userInformation} 
            isEditMode={isEditMode} 
          />
        )}
        {currentSection === "experiences" && (
          <Experiences 
            experiences={portfolio?.experiences || []} 
            isEditMode={isEditMode}
            onExperienceClick={openExperienceModal}
          />
        )}
        {currentSection === "achievements" && (
          <Achievements 
            achievements={portfolio?.achievements || []} 
            isEditMode={isEditMode} 
          />
        )}
      </main>

      {/* Experience Modal */}
      {selectedExperienceId && (
        <ExperienceModal
          experienceId={selectedExperienceId}
          isEditMode={isEditMode}
          onClose={closeExperienceModal}
        />
      )}
    </div>
  );
}
