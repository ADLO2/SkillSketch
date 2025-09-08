import { useQuery } from "@tanstack/react-query";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { Calendar, MapPin, Briefcase, CheckCircle, Building } from "lucide-react";
import { type Experience } from "@shared/schema";

interface ExperienceModalProps {
  experienceId: string;
  isEditMode: boolean;
  onClose: () => void;
}

export default function ExperienceModal({ experienceId, isEditMode, onClose }: ExperienceModalProps) {
  const { data: experience, isLoading, error } = useQuery<Experience>({
    queryKey: ["/api/experience", experienceId],
    enabled: !!experienceId,
  });

  const handleEdit = () => {
    onClose();
    // Trigger edit mode - we'll pass this through props
    if (typeof window !== 'undefined') {
      window.dispatchEvent(new CustomEvent('edit-experience', { detail: experience }));
    }
  };

  if (isLoading) {
    return (
      <Dialog open={true} onOpenChange={() => onClose()}>
        <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto glass-effect">
          <div className="flex items-center justify-center p-8">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
            <span className="ml-2">Loading experience details...</span>
          </div>
        </DialogContent>
      </Dialog>
    );
  }

  if (error || !experience) {
    return (
      <Dialog open={true} onOpenChange={() => onClose()}>
        <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto glass-effect">
          <div className="text-center text-destructive p-8">
            <p>Failed to load experience details</p>
            <Button variant="outline" onClick={onClose} className="mt-4">
              Close
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    );
  }

  return (
    <Dialog open={true} onOpenChange={() => onClose()}>
      <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto glass-effect" data-testid="modal-experience-details">
        <DialogHeader>
          <div className="flex items-center gap-4 mb-4">
            {experience.companyLogo ? (
              <img 
                src={experience.companyLogo} 
                alt={`${experience.companyName} Logo`} 
                className="w-16 h-16 rounded-xl object-cover"
                data-testid="img-company-logo"
              />
            ) : (
              <div className="w-16 h-16 rounded-xl bg-muted flex items-center justify-center">
                <Building className="h-8 w-8 text-muted-foreground" />
              </div>
            )}
            <div>
              <DialogTitle className="text-2xl font-bold" data-testid="text-modal-position">
                {experience.position}
              </DialogTitle>
              <p className="text-primary text-lg" data-testid="text-modal-company">
                {experience.companyName}
              </p>
            </div>
          </div>
        </DialogHeader>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
          <div className="lg:col-span-2">
            <h3 className="text-lg font-semibold mb-3">Job Description</h3>
            <div className="text-muted-foreground space-y-3" data-testid="text-modal-description">
              <p>{experience.description}</p>
            </div>
          </div>
          
          <div>
            <h3 className="text-lg font-semibold mb-3">Key Details</h3>
            <div className="space-y-3">
              <div className="flex items-center gap-2 text-sm">
                <Calendar className="h-4 w-4 text-primary" />
                <span data-testid="text-modal-duration">
                  {experience.startDate} - {experience.endDate || "Present"}
                </span>
              </div>
              {experience.location && (
                <div className="flex items-center gap-2 text-sm">
                  <MapPin className="h-4 w-4 text-primary" />
                  <span data-testid="text-modal-location">{experience.location}</span>
                </div>
              )}
              <div className="flex items-center gap-2 text-sm">
                <Briefcase className="h-4 w-4 text-primary" />
                <span data-testid="text-modal-employment-type">
                  {experience.employmentType || "Full-time"}
                </span>
              </div>
            </div>
            
            {experience.technologies && experience.technologies.length > 0 && (
              <>
                <h3 className="text-lg font-semibold mb-3 mt-6">Technologies</h3>
                <div className="flex flex-wrap gap-2" data-testid="list-modal-technologies">
                  {experience.technologies.map((tech, index) => (
                    <Badge 
                      key={index} 
                      className="bg-primary/20 text-primary"
                    >
                      {tech}
                    </Badge>
                  ))}
                </div>
              </>
            )}
          </div>
        </div>

        {experience.achievements && experience.achievements.length > 0 && (
          <div className="mb-6">
            <h3 className="text-lg font-semibold mb-3">Key Achievements</h3>
            <ul className="space-y-2 text-muted-foreground" data-testid="list-modal-achievements">
              {experience.achievements.map((achievement, index) => (
                <li key={index} className="flex items-start gap-2">
                  <CheckCircle className="h-4 w-4 text-primary mt-1 flex-shrink-0" />
                  <span>{achievement}</span>
                </li>
              ))}
            </ul>
          </div>
        )}

        <Separator className="my-4" />

        <div className="flex justify-end gap-3">
          <Button 
            variant="outline" 
            onClick={onClose}
            data-testid="button-modal-close"
          >
            Close
          </Button>
          {isEditMode && (
            <Button 
              onClick={handleEdit}
              data-testid="button-modal-edit"
            >
              Edit Experience
            </Button>
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
}
