import { useState, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Briefcase, Plus, Calendar, MapPin, ArrowRight, Building } from "lucide-react";
import { type Experience } from "@shared/schema";
import ExperienceForm from "./experience-form";

interface ExperiencesProps {
  experiences: Experience[];
  isEditMode: boolean;
  onExperienceClick: (experienceId: string) => void;
}

export default function Experiences({ experiences, isEditMode, onExperienceClick }: ExperiencesProps) {
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingExperience, setEditingExperience] = useState<Experience | undefined>(undefined);

  const handleAddExperience = () => {
    setEditingExperience(undefined);
    setIsFormOpen(true);
  };

  const handleEditExperience = (experience: Experience) => {
    setEditingExperience(experience);
    setIsFormOpen(true);
  };

  const handleCloseForm = () => {
    setIsFormOpen(false);
    setEditingExperience(undefined);
  };

  // Listen for edit events from experience modal
  useEffect(() => {
    const handleEditEvent = (event: CustomEvent) => {
      const experience = event.detail;
      handleEditExperience(experience);
    };

    window.addEventListener('edit-experience', handleEditEvent as EventListener);
    return () => {
      window.removeEventListener('edit-experience', handleEditEvent as EventListener);
    };
  }, []);

  if (experiences.length === 0 && !isEditMode) {
    return (
      <div className="container mx-auto px-6 py-8">
        <div className="max-w-7xl mx-auto">
          <div className="mb-8">
            <h1 className="text-4xl font-bold text-gradient mb-2">Professional Experiences</h1>
            <p className="text-muted-foreground">Explore detailed work history and project achievements</p>
          </div>
          
          <Card className="glass-effect">
            <CardContent className="p-8 text-center">
              <Briefcase className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
              <h3 className="text-lg font-medium mb-2">No experiences added yet</h3>
              <p className="text-muted-foreground">
                Switch to edit mode to add your professional experiences.
              </p>
            </CardContent>
          </Card>
        </div>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-6 py-8">
      <div className="max-w-7xl mx-auto">
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-4xl font-bold text-gradient mb-2">Professional Experiences</h1>
            <p className="text-muted-foreground">Explore detailed work history and project achievements</p>
          </div>
          {isEditMode && (
            <Button 
              onClick={handleAddExperience}
              data-testid="button-add-experience"
            >
              <Plus className="h-4 w-4 mr-2" />
              Add Experience
            </Button>
          )}
        </div>
        
        {/* Experiences Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
          {experiences.map((experience, index) => (
            <Card 
              key={experience.id} 
              className="glass-effect hover-glow cursor-pointer transform transition-all"
              onClick={() => onExperienceClick(experience.id)}
              data-testid={`card-experience-${experience.id}`}
            >
              <CardContent className="p-6">
                <div className="flex items-center gap-3 mb-4">
                  {experience.companyLogo ? (
                    <img 
                      src={experience.companyLogo} 
                      alt={`${experience.companyName} Logo`} 
                      className="w-12 h-12 rounded-lg object-cover"
                    />
                  ) : (
                    <div className="w-12 h-12 rounded-lg bg-muted flex items-center justify-center">
                      <Building className="h-6 w-6 text-muted-foreground" />
                    </div>
                  )}
                  <div>
                    <h3 className="text-lg font-semibold" data-testid={`text-company-${experience.id}`}>
                      {experience.companyName}
                    </h3>
                    <p className="text-primary text-sm" data-testid={`text-position-${experience.id}`}>
                      {experience.position}
                    </p>
                  </div>
                </div>
                
                <div className="mb-4">
                  <div className="flex items-center gap-2 text-sm text-muted-foreground mb-2">
                    <Calendar className="h-4 w-4" />
                    <span data-testid={`text-duration-${experience.id}`}>
                      {experience.startDate} - {experience.endDate || "Present"}
                    </span>
                  </div>
                  {experience.location && (
                    <div className="flex items-center gap-2 text-sm text-muted-foreground">
                      <MapPin className="h-4 w-4" />
                      <span data-testid={`text-location-${experience.id}`}>
                        {experience.location}
                      </span>
                    </div>
                  )}
                </div>
                
                <p className="text-sm text-muted-foreground mb-4 line-clamp-3" data-testid={`text-description-${experience.id}`}>
                  {experience.description}
                </p>
                
                {experience.technologies && experience.technologies.length > 0 && (
                  <div className="flex flex-wrap gap-2 mb-4">
                    {experience.technologies.slice(0, 3).map((tech, techIndex) => (
                      <Badge 
                        key={techIndex} 
                        variant="secondary" 
                        className={`text-xs ${
                          index % 3 === 0 ? "bg-primary/20 text-primary" :
                          index % 3 === 1 ? "bg-secondary/20 text-secondary" :
                          "bg-accent/20 text-accent"
                        }`}
                      >
                        {tech}
                      </Badge>
                    ))}
                    {experience.technologies.length > 3 && (
                      <Badge variant="outline" className="text-xs">
                        +{experience.technologies.length - 3}
                      </Badge>
                    )}
                  </div>
                )}
                
                <div className="flex justify-between items-center">
                  <span className="text-xs text-muted-foreground">Click for details</span>
                  <div className="flex items-center gap-2">
                    {isEditMode && (
                      <Button
                        variant="ghost"
                        size="sm"
                        className="h-6 w-6 p-0"
                        onClick={(e) => {
                          e.stopPropagation();
                          handleEditExperience(experience);
                        }}
                        data-testid={`button-edit-experience-${experience.id}`}
                      >
                        <span className="text-xs">Edit</span>
                      </Button>
                    )}
                    <ArrowRight className={`h-4 w-4 ${
                      index % 3 === 0 ? "text-primary" :
                      index % 3 === 1 ? "text-secondary" :
                      "text-accent"
                    }`} />
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
        
        {/* Experience Form */}
        <ExperienceForm
          experience={editingExperience}
          isOpen={isFormOpen}
          onClose={handleCloseForm}
        />
      </div>
    </div>
  );
}
