import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Plus, Trophy, Award, Medal, Star, ExternalLink, Calendar, Users, TrendingUp, Code2 } from "lucide-react";
import { type Achievement } from "@shared/schema";
import AchievementForm from "./achievement-form";

interface AchievementsProps {
  achievements: Achievement[];
  isEditMode: boolean;
}

export default function Achievements({ achievements, isEditMode }: AchievementsProps) {
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingAchievement, setEditingAchievement] = useState<Achievement | undefined>(undefined);

  const certifications = achievements.filter(a => a.type === "certification");
  const awards = achievements.filter(a => a.type === "award");
  const professionalAchievements = achievements.filter(a => a.type === "achievement");

  const handleAddAchievement = () => {
    setEditingAchievement(undefined);
    setIsFormOpen(true);
  };

  const handleEditAchievement = (achievement: Achievement) => {
    setEditingAchievement(achievement);
    setIsFormOpen(true);
  };

  const handleCloseForm = () => {
    setIsFormOpen(false);
    setEditingAchievement(undefined);
  };

  const getIconForAchievement = (achievement: Achievement) => {
    if (achievement.icon) {
      // This would handle custom icons from the data
      return <Trophy className="h-6 w-6 text-white" />;
    }
    
    switch (achievement.type) {
      case "certification":
        return <Award className="h-6 w-6 text-white" />;
      case "award":
        return <Medal className="h-6 w-6 text-white" />;
      case "achievement":
        return <Star className="h-6 w-6 text-white" />;
      default:
        return <Trophy className="h-6 w-6 text-white" />;
    }
  };

  const getColorForIndex = (index: number) => {
    const colors = [
      "from-primary to-secondary",
      "from-secondary to-accent", 
      "from-accent to-primary",
      "from-yellow-500 to-orange-500",
      "from-green-500 to-emerald-500",
      "from-purple-500 to-pink-500",
      "from-blue-500 to-cyan-500",
      "from-red-500 to-orange-500"
    ];
    return colors[index % colors.length];
  };

  if (achievements.length === 0 && !isEditMode) {
    return (
      <div className="container mx-auto px-6 py-8">
        <div className="max-w-6xl mx-auto">
          <div className="mb-8">
            <h1 className="text-4xl font-bold text-gradient mb-2">Achievements & Certifications</h1>
            <p className="text-muted-foreground">Professional accomplishments and industry recognitions</p>
          </div>
          
          <Card className="glass-effect">
            <CardContent className="p-8 text-center">
              <Trophy className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
              <h3 className="text-lg font-medium mb-2">No achievements added yet</h3>
              <p className="text-muted-foreground">
                Switch to edit mode to add your achievements and certifications.
              </p>
            </CardContent>
          </Card>
        </div>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-6 py-8">
      <div className="max-w-6xl mx-auto">
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-4xl font-bold text-gradient mb-2">Achievements & Certifications</h1>
            <p className="text-muted-foreground">Professional accomplishments and industry recognitions</p>
          </div>
          {isEditMode && (
            <Button 
              onClick={handleAddAchievement}
              data-testid="button-add-achievement"
            >
              <Plus className="h-4 w-4 mr-2" />
              Add Achievement
            </Button>
          )}
        </div>
        
        {/* Certifications Section */}
        {certifications.length > 0 && (
          <div className="mb-12">
            <h2 className="text-2xl font-semibold mb-6 flex items-center gap-2">
              <Award className="h-6 w-6 text-primary" />
              Certifications
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {certifications.map((cert, index) => (
                <Card key={cert.id} className="glass-effect hover-glow text-center" data-testid={`card-certification-${cert.id}`}>
                  <CardContent className="p-6">
                    <div className={`w-16 h-16 bg-gradient-to-br ${getColorForIndex(index)} rounded-full mx-auto mb-4 flex items-center justify-center`}>
                      {getIconForAchievement(cert)}
                    </div>
                    <h3 className="text-lg font-semibold mb-2" data-testid={`text-cert-title-${cert.id}`}>
                      {cert.title}
                    </h3>
                    <p className="text-primary text-sm mb-2" data-testid={`text-cert-issuer-${cert.id}`}>
                      {cert.issuer}
                    </p>
                    <p className="text-muted-foreground text-sm mb-4" data-testid={`text-cert-date-${cert.id}`}>
                      Issued: {cert.issuedDate}
                    </p>
                    <div className="flex items-center justify-center gap-2">
                      <Badge className="bg-green-500/20 text-green-400">Valid</Badge>
                      {cert.credentialUrl && (
                        <Button 
                          variant="ghost" 
                          size="sm" 
                          className="h-auto p-1"
                          data-testid={`button-cert-link-${cert.id}`}
                        >
                          <ExternalLink className="h-4 w-4" />
                        </Button>
                      )}
                      {isEditMode && (
                        <Button 
                          variant="ghost" 
                          size="sm" 
                          className="h-auto p-1"
                          onClick={(e) => {
                            e.stopPropagation();
                            handleEditAchievement(cert);
                          }}
                          data-testid={`button-edit-cert-${cert.id}`}
                        >
                          <span className="text-xs">Edit</span>
                        </Button>
                      )}
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        )}

        {/* Awards Section */}
        {awards.length > 0 && (
          <div className="mb-12">
            <h2 className="text-2xl font-semibold mb-6 flex items-center gap-2">
              <Trophy className="h-6 w-6 text-primary" />
              Awards & Recognition
            </h2>
            <div className="space-y-6">
              {awards.map((award, index) => (
                <Card key={award.id} className="glass-effect hover-glow" data-testid={`card-award-${award.id}`}>
                  <CardContent className="p-6">
                    <div className="flex items-start gap-4">
                      <div className={`w-12 h-12 bg-gradient-to-br ${getColorForIndex(index)} rounded-full flex items-center justify-center flex-shrink-0`}>
                        {getIconForAchievement(award)}
                      </div>
                      <div className="flex-1">
                        <h3 className="text-xl font-semibold mb-2" data-testid={`text-award-title-${award.id}`}>
                          {award.title}
                        </h3>
                        <p className="text-primary mb-2" data-testid={`text-award-issuer-${award.id}`}>
                          {award.issuer} • {award.issuedDate}
                        </p>
                        {award.description && (
                          <p className="text-muted-foreground mb-4" data-testid={`text-award-description-${award.id}`}>
                            {award.description}
                          </p>
                        )}
                        <div className="flex items-center justify-between">
                          <div className="flex flex-wrap gap-2">
                            {award.tags && award.tags.length > 0 && award.tags.map((tag, tagIndex) => (
                              <Badge 
                                key={tagIndex} 
                                className={`${
                                  index % 3 === 0 ? "bg-primary/20 text-primary" :
                                  index % 3 === 1 ? "bg-secondary/20 text-secondary" :
                                  "bg-accent/20 text-accent"
                                }`}
                              >
                                {tag}
                              </Badge>
                            ))}
                          </div>
                          {isEditMode && (
                            <Button 
                              variant="ghost" 
                              size="sm" 
                              onClick={() => handleEditAchievement(award)}
                              data-testid={`button-edit-award-${award.id}`}
                            >
                              Edit
                            </Button>
                          )}
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        )}

        {/* Professional Achievements Section */}
        {professionalAchievements.length > 0 && (
          <div>
            <h2 className="text-2xl font-semibold mb-6 flex items-center gap-2">
              <Star className="h-6 w-6 text-primary" />
              Professional Achievements
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {professionalAchievements.map((achievement, index) => (
                <Card key={achievement.id} className="glass-effect hover-glow" data-testid={`card-achievement-${achievement.id}`}>
                  <CardContent className="p-6">
                    <div className="flex items-center gap-3 mb-4">
                      <div className={`w-10 h-10 bg-gradient-to-br ${getColorForIndex(index)} rounded-lg flex items-center justify-center`}>
                        {achievement.title.toLowerCase().includes('performance') && <TrendingUp className="h-5 w-5 text-white" />}
                        {achievement.title.toLowerCase().includes('team') && <Users className="h-5 w-5 text-white" />}
                        {achievement.title.toLowerCase().includes('code') && <Code2 className="h-5 w-5 text-white" />}
                        {!achievement.title.toLowerCase().includes('performance') && 
                         !achievement.title.toLowerCase().includes('team') && 
                         !achievement.title.toLowerCase().includes('code') && getIconForAchievement(achievement)}
                      </div>
                      <h3 className="text-lg font-semibold" data-testid={`text-achievement-title-${achievement.id}`}>
                        {achievement.title}
                      </h3>
                    </div>
                    {achievement.description && (
                      <p className="text-muted-foreground mb-3" data-testid={`text-achievement-description-${achievement.id}`}>
                        {achievement.description}
                      </p>
                    )}
                    {achievement.metrics && (
                      <div className={`text-2xl font-bold ${
                        index % 4 === 0 ? "text-primary" :
                        index % 4 === 1 ? "text-secondary" :
                        index % 4 === 2 ? "text-accent" :
                        "text-yellow-400"
                      }`}>
                        {achievement.metrics.value} 
                        <span className="text-sm text-muted-foreground font-normal ml-1">
                          {achievement.metrics.label}
                        </span>
                      </div>
                    )}
                    {isEditMode && (
                      <div className="flex justify-end mt-4">
                        <Button 
                          variant="ghost" 
                          size="sm" 
                          onClick={() => handleEditAchievement(achievement)}
                          data-testid={`button-edit-achievement-${achievement.id}`}
                        >
                          Edit
                        </Button>
                      </div>
                    )}
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        )}
        
        {/* Achievement Form */}
        <AchievementForm
          achievement={editingAchievement}
          isOpen={isFormOpen}
          onClose={handleCloseForm}
        />
      </div>
    </div>
  );
}
