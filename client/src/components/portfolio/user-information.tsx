import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { Plus, Camera, Code, Database, Wrench, Star, GraduationCap, User2 } from "lucide-react";
import { insertUserInformationSchema, type UserInformation } from "@shared/schema";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";

interface UserInformationProps {
  userInformation: UserInformation | null;
  isEditMode: boolean;
}

export default function UserInformation({ userInformation, isEditMode }: UserInformationProps) {
  const [isEditing, setIsEditing] = useState(false);
  const { toast } = useToast();
  const queryClient = useQueryClient();

  const form = useForm({
    resolver: zodResolver(insertUserInformationSchema),
    defaultValues: {
      fullName: userInformation?.fullName || "",
      professionalTitle: userInformation?.professionalTitle || "",
      email: userInformation?.email || "",
      phone: userInformation?.phone || "",
      location: userInformation?.location || "",
      profilePicture: userInformation?.profilePicture || "",
      professionalSummary: userInformation?.professionalSummary || "",
      skills: userInformation?.skills || {
        frontend: [],
        backend: [],
        tools: [],
        other: []
      },
      education: userInformation?.education || [],
      socialLinks: userInformation?.socialLinks || {}
    }
  });

  const updateMutation = useMutation({
    mutationFn: async (data: any) => {
      if (userInformation?.id) {
        return apiRequest("PUT", `/api/user-information/${userInformation.id}`, data);
      } else {
        return apiRequest("POST", "/api/user-information", data);
      }
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/portfolio"] });
      setIsEditing(false);
      toast({
        title: "Success",
        description: "User information updated successfully",
      });
    },
    onError: (error) => {
      toast({
        title: "Error",
        description: "Failed to update user information",
        variant: "destructive",
      });
    }
  });

  const onSubmit = (data: any) => {
    updateMutation.mutate(data);
  };

  const handleEdit = () => {
    setIsEditing(true);
    // Reset form with current data
    form.reset({
      fullName: userInformation?.fullName || "",
      professionalTitle: userInformation?.professionalTitle || "",
      email: userInformation?.email || "",
      phone: userInformation?.phone || "",
      location: userInformation?.location || "",
      profilePicture: userInformation?.profilePicture || "",
      professionalSummary: userInformation?.professionalSummary || "",
      skills: userInformation?.skills || {
        frontend: [],
        backend: [],
        tools: [],
        other: []
      },
      education: userInformation?.education || [],
      socialLinks: userInformation?.socialLinks || {}
    });
  };

  const handleCancel = () => {
    setIsEditing(false);
    form.reset();
  };

  if (!userInformation && !isEditMode) {
    return (
      <div className="container mx-auto px-6 py-8">
        <div className="max-w-4xl mx-auto">
          <Card className="glass-effect">
            <CardContent className="p-8 text-center">
              <User2 className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
              <h3 className="text-lg font-medium mb-2">No user information available</h3>
              <p className="text-muted-foreground">
                Switch to edit mode to add your professional information.
              </p>
            </CardContent>
          </Card>
        </div>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-6 py-8">
      <div className="max-w-4xl mx-auto">
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-gradient mb-2">User Information</h1>
          <p className="text-muted-foreground">Manage your professional profile and contact details</p>
        </div>

        {isEditMode && (isEditing || !userInformation) ? (
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
              {/* Profile Header Card */}
              <Card className="glass-effect hover-glow">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <User2 className="h-5 w-5 text-primary" />
                    Basic Information
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="flex flex-col lg:flex-row gap-8 items-start">
                    <div className="relative">
                      <div className="w-32 h-32 rounded-xl bg-muted flex items-center justify-center ring-2 ring-primary/50">
                        {form.watch("profilePicture") ? (
                          <img 
                            src={form.watch("profilePicture")} 
                            alt="Profile" 
                            className="w-full h-full rounded-xl object-cover"
                          />
                        ) : (
                          <User2 className="h-16 w-16 text-muted-foreground" />
                        )}
                      </div>
                      <Button
                        type="button"
                        size="sm"
                        className="absolute -bottom-2 -right-2 rounded-full h-8 w-8 p-0"
                        data-testid="button-upload-photo"
                      >
                        <Camera className="h-4 w-4" />
                      </Button>
                    </div>

                    <div className="flex-1 grid grid-cols-1 lg:grid-cols-2 gap-4">
                      <FormField
                        control={form.control}
                        name="fullName"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Full Name</FormLabel>
                            <FormControl>
                              <Input {...field} data-testid="input-full-name" />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />

                      <FormField
                        control={form.control}
                        name="professionalTitle"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Professional Title</FormLabel>
                            <FormControl>
                              <Input {...field} data-testid="input-professional-title" />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />

                      <FormField
                        control={form.control}
                        name="email"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Email</FormLabel>
                            <FormControl>
                              <Input type="email" {...field} data-testid="input-email" />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />

                      <FormField
                        control={form.control}
                        name="phone"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Phone</FormLabel>
                            <FormControl>
                              <Input {...field} data-testid="input-phone" />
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
                              <Input {...field} data-testid="input-location" />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Professional Summary */}
              <Card className="glass-effect hover-glow">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <User2 className="h-5 w-5 text-primary" />
                    Professional Summary
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <FormField
                    control={form.control}
                    name="professionalSummary"
                    render={({ field }) => (
                      <FormItem>
                        <FormControl>
                          <Textarea 
                            rows={4}
                            placeholder="Write a brief professional summary..."
                            {...field} 
                            data-testid="textarea-professional-summary"
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </CardContent>
              </Card>

              {/* Action Buttons */}
              <div className="flex justify-end gap-3">
                <Button 
                  type="button" 
                  variant="outline" 
                  onClick={handleCancel}
                  data-testid="button-cancel"
                >
                  Cancel
                </Button>
                <Button 
                  type="submit" 
                  disabled={updateMutation.isPending}
                  data-testid="button-save"
                >
                  {updateMutation.isPending ? "Saving..." : "Save Changes"}
                </Button>
              </div>
            </form>
          </Form>
        ) : (
          <>
            {/* View Mode */}
            {/* Profile Header Card */}
            <Card className="glass-effect hover-glow mb-8">
              <CardContent className="p-8">
                <div className="flex justify-between items-start mb-6">
                  <div className="flex flex-col lg:flex-row gap-8 items-start flex-1">
                    <div className="relative">
                      {userInformation?.profilePicture ? (
                        <img 
                          src={userInformation.profilePicture} 
                          alt="Profile Picture" 
                          className="w-32 h-32 rounded-xl object-cover ring-2 ring-primary/50"
                        />
                      ) : (
                        <div className="w-32 h-32 rounded-xl bg-muted flex items-center justify-center ring-2 ring-primary/50">
                          <User2 className="h-16 w-16 text-muted-foreground" />
                        </div>
                      )}
                    </div>
                    
                    <div className="flex-1 space-y-2">
                      <h2 className="text-3xl font-bold" data-testid="text-full-name">
                        {userInformation?.fullName || "Your Name"}
                      </h2>
                      <p className="text-xl text-primary" data-testid="text-professional-title">
                        {userInformation?.professionalTitle || "Your Professional Title"}
                      </p>
                      <div className="space-y-1 text-muted-foreground">
                        <p data-testid="text-email">{userInformation?.email}</p>
                        <p data-testid="text-phone">{userInformation?.phone}</p>
                        <p data-testid="text-location">{userInformation?.location}</p>
                      </div>
                    </div>
                  </div>
                  
                  {isEditMode && (
                    <Button onClick={handleEdit} data-testid="button-edit-profile">
                      Edit Profile
                    </Button>
                  )}
                </div>
              </CardContent>
            </Card>

            {/* Professional Summary */}
            {userInformation?.professionalSummary && (
              <Card className="glass-effect hover-glow mb-8">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <User2 className="h-5 w-5 text-primary" />
                    Professional Summary
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground leading-relaxed" data-testid="text-professional-summary">
                    {userInformation.professionalSummary}
                  </p>
                </CardContent>
              </Card>
            )}

            {/* Skills Section */}
            {userInformation?.skills && (
              <Card className="glass-effect hover-glow mb-8">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Code className="h-5 w-5 text-primary" />
                    Skills & Technologies
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                  {userInformation.skills.frontend && userInformation.skills.frontend.length > 0 && (
                    <div>
                      <h3 className="text-lg font-medium mb-3 text-accent">Frontend Development</h3>
                      <div className="flex flex-wrap gap-2">
                        {userInformation.skills.frontend.map((skill, index) => (
                          <Badge key={index} variant="secondary" className="bg-primary/20 text-primary">
                            {skill}
                          </Badge>
                        ))}
                      </div>
                    </div>
                  )}

                  {userInformation.skills.backend && userInformation.skills.backend.length > 0 && (
                    <div>
                      <h3 className="text-lg font-medium mb-3 text-accent">Backend Development</h3>
                      <div className="flex flex-wrap gap-2">
                        {userInformation.skills.backend.map((skill, index) => (
                          <Badge key={index} variant="secondary" className="bg-secondary/20 text-secondary">
                            {skill}
                          </Badge>
                        ))}
                      </div>
                    </div>
                  )}

                  {userInformation.skills.tools && userInformation.skills.tools.length > 0 && (
                    <div>
                      <h3 className="text-lg font-medium mb-3 text-accent">Tools & Technologies</h3>
                      <div className="flex flex-wrap gap-2">
                        {userInformation.skills.tools.map((skill, index) => (
                          <Badge key={index} variant="secondary" className="bg-accent/20 text-accent">
                            {skill}
                          </Badge>
                        ))}
                      </div>
                    </div>
                  )}
                </CardContent>
              </Card>
            )}

            {/* Education Section */}
            {userInformation?.education && userInformation.education.length > 0 && (
              <Card className="glass-effect hover-glow">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <GraduationCap className="h-5 w-5 text-primary" />
                    Education
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-6">
                    {userInformation.education.map((edu, index) => (
                      <div key={edu.id || index} className="border-l-4 border-primary pl-6 py-4">
                        <h3 className="text-xl font-semibold">{edu.degree}</h3>
                        <p className="text-primary font-medium">{edu.institution}</p>
                        <p className="text-muted-foreground">
                          {edu.startDate} - {edu.endDate}
                        </p>
                        {edu.description && (
                          <p className="text-sm mt-2">{edu.description}</p>
                        )}
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            )}
          </>
        )}
      </div>
    </div>
  );
}
