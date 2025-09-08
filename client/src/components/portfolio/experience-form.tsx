import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Badge } from "@/components/ui/badge";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Plus, X, Building, Calendar, MapPin } from "lucide-react";
import { insertExperienceSchema, type Experience } from "@shared/schema";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";

interface ExperienceFormProps {
  experience?: Experience;
  isOpen: boolean;
  onClose: () => void;
}

export default function ExperienceForm({ experience, isOpen, onClose }: ExperienceFormProps) {
  const [technologies, setTechnologies] = useState<string[]>(experience?.technologies || []);
  const [achievements, setAchievements] = useState<string[]>(experience?.achievements || []);
  const [newTechnology, setNewTechnology] = useState("");
  const [newAchievement, setNewAchievement] = useState("");
  
  const { toast } = useToast();
  const queryClient = useQueryClient();

  const form = useForm({
    resolver: zodResolver(insertExperienceSchema),
    defaultValues: {
      userId: "default-user",
      companyName: experience?.companyName || "",
      position: experience?.position || "",
      companyLogo: experience?.companyLogo || "",
      startDate: experience?.startDate || "",
      endDate: experience?.endDate || "",
      location: experience?.location || "",
      description: experience?.description || "",
      technologies: experience?.technologies || [],
      achievements: experience?.achievements || [],
      employmentType: experience?.employmentType || "Full-time",
    }
  });

  const createMutation = useMutation({
    mutationFn: async (data: any) => {
      const requestData = {
        ...data,
        technologies: technologies.length > 0 ? technologies : null,
        achievements: achievements.length > 0 ? achievements : null,
      };
      
      if (experience?.id) {
        return apiRequest("PUT", `/api/experience/${experience.id}`, requestData);
      } else {
        return apiRequest("POST", "/api/experiences", requestData);
      }
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/portfolio"] });
      queryClient.invalidateQueries({ queryKey: ["/api/experiences"] });
      onClose();
      toast({
        title: "Success",
        description: `Experience ${experience ? "updated" : "created"} successfully`,
      });
    },
    onError: (error) => {
      toast({
        title: "Error",
        description: `Failed to ${experience ? "update" : "create"} experience`,
        variant: "destructive",
      });
    }
  });

  const onSubmit = (data: any) => {
    createMutation.mutate(data);
  };

  const addTechnology = () => {
    if (newTechnology.trim() && !technologies.includes(newTechnology.trim())) {
      setTechnologies([...technologies, newTechnology.trim()]);
      setNewTechnology("");
    }
  };

  const removeTechnology = (tech: string) => {
    setTechnologies(technologies.filter(t => t !== tech));
  };

  const addAchievement = () => {
    if (newAchievement.trim() && !achievements.includes(newAchievement.trim())) {
      setAchievements([...achievements, newAchievement.trim()]);
      setNewAchievement("");
    }
  };

  const removeAchievement = (achievement: string) => {
    setAchievements(achievements.filter(a => a !== achievement));
  };

  return (
    <Dialog open={isOpen} onOpenChange={() => onClose()}>
      <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto glass-effect" data-testid="modal-experience-form">
        <DialogHeader>
          <DialogTitle className="text-2xl font-bold flex items-center gap-2">
            <Building className="h-6 w-6 text-primary" />
            {experience ? "Edit Experience" : "Add New Experience"}
          </DialogTitle>
        </DialogHeader>

        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
            {/* Basic Information */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
              <FormField
                control={form.control}
                name="companyName"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Company Name *</FormLabel>
                    <FormControl>
                      <Input {...field} placeholder="e.g. Google" data-testid="input-company-name" />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="position"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Position *</FormLabel>
                    <FormControl>
                      <Input {...field} placeholder="e.g. Senior Software Engineer" data-testid="input-position" />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="companyLogo"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Company Logo URL</FormLabel>
                    <FormControl>
                      <Input {...field} placeholder="https://..." data-testid="input-company-logo" />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="employmentType"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Employment Type</FormLabel>
                    <Select onValueChange={field.onChange} defaultValue={field.value}>
                      <FormControl>
                        <SelectTrigger data-testid="select-employment-type">
                          <SelectValue placeholder="Select type" />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent>
                        <SelectItem value="Full-time">Full-time</SelectItem>
                        <SelectItem value="Part-time">Part-time</SelectItem>
                        <SelectItem value="Contract">Contract</SelectItem>
                        <SelectItem value="Freelance">Freelance</SelectItem>
                        <SelectItem value="Internship">Internship</SelectItem>
                      </SelectContent>
                    </Select>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="startDate"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Start Date *</FormLabel>
                    <FormControl>
                      <Input {...field} placeholder="e.g. Jan 2022" data-testid="input-start-date" />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="endDate"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>End Date</FormLabel>
                    <FormControl>
                      <Input {...field} placeholder="e.g. Dec 2023 or leave empty for current" data-testid="input-end-date" />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="location"
                render={({ field }) => (
                  <FormItem className="lg:col-span-2">
                    <FormLabel>Location</FormLabel>
                    <FormControl>
                      <Input {...field} placeholder="e.g. San Francisco, CA" data-testid="input-location" />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>

            {/* Description */}
            <FormField
              control={form.control}
              name="description"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Job Description *</FormLabel>
                  <FormControl>
                    <Textarea 
                      rows={4}
                      placeholder="Describe your role, responsibilities, and key projects..."
                      {...field} 
                      data-testid="textarea-description"
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            {/* Technologies */}
            <div>
              <label className="text-sm font-medium">Technologies & Skills</label>
              <div className="flex flex-wrap gap-2 mb-2">
                {technologies.map((tech, index) => (
                  <Badge 
                    key={index} 
                    className="bg-primary/20 text-primary flex items-center gap-1"
                  >
                    {tech}
                    <X 
                      className="h-3 w-3 cursor-pointer" 
                      onClick={() => removeTechnology(tech)}
                      data-testid={`button-remove-tech-${index}`}
                    />
                  </Badge>
                ))}
              </div>
              <div className="flex gap-2">
                <Input
                  value={newTechnology}
                  onChange={(e) => setNewTechnology(e.target.value)}
                  placeholder="Add technology (e.g. React, Python)"
                  onKeyPress={(e) => e.key === 'Enter' && (e.preventDefault(), addTechnology())}
                  data-testid="input-new-technology"
                />
                <Button 
                  type="button" 
                  onClick={addTechnology}
                  data-testid="button-add-technology"
                >
                  <Plus className="h-4 w-4" />
                </Button>
              </div>
            </div>

            {/* Achievements */}
            <div>
              <label className="text-sm font-medium">Key Achievements</label>
              <div className="space-y-2 mb-2">
                {achievements.map((achievement, index) => (
                  <div 
                    key={index} 
                    className="flex items-start gap-2 p-2 bg-muted/50 rounded"
                  >
                    <span className="flex-1 text-sm">{achievement}</span>
                    <X 
                      className="h-4 w-4 cursor-pointer text-muted-foreground hover:text-destructive" 
                      onClick={() => removeAchievement(achievement)}
                      data-testid={`button-remove-achievement-${index}`}
                    />
                  </div>
                ))}
              </div>
              <div className="flex gap-2">
                <Textarea
                  value={newAchievement}
                  onChange={(e) => setNewAchievement(e.target.value)}
                  placeholder="Add an achievement or accomplishment..."
                  rows={2}
                  onKeyPress={(e) => e.key === 'Enter' && e.ctrlKey && (e.preventDefault(), addAchievement())}
                  data-testid="textarea-new-achievement"
                />
                <Button 
                  type="button" 
                  onClick={addAchievement}
                  className="self-start"
                  data-testid="button-add-achievement"
                >
                  <Plus className="h-4 w-4" />
                </Button>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex justify-end gap-3 pt-4">
              <Button 
                type="button" 
                variant="outline" 
                onClick={onClose}
                data-testid="button-cancel-experience"
              >
                Cancel
              </Button>
              <Button 
                type="submit" 
                disabled={createMutation.isPending}
                data-testid="button-save-experience"
              >
                {createMutation.isPending ? "Saving..." : (experience ? "Update Experience" : "Add Experience")}
              </Button>
            </div>
          </form>
        </Form>
      </DialogContent>
    </Dialog>
  );
}