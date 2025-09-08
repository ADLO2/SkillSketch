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
import { Plus, X, Trophy, Award, Medal, Star } from "lucide-react";
import { insertAchievementSchema, type Achievement } from "@shared/schema";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";

interface AchievementFormProps {
  achievement?: Achievement;
  isOpen: boolean;
  onClose: () => void;
}

export default function AchievementForm({ achievement, isOpen, onClose }: AchievementFormProps) {
  const [tags, setTags] = useState<string[]>(achievement?.tags || []);
  const [newTag, setNewTag] = useState("");
  
  const { toast } = useToast();
  const queryClient = useQueryClient();

  const form = useForm({
    resolver: zodResolver(insertAchievementSchema),
    defaultValues: {
      userId: "default-user",
      title: achievement?.title || "",
      type: achievement?.type || "achievement",
      issuer: achievement?.issuer || "",
      issuedDate: achievement?.issuedDate || "",
      expiryDate: achievement?.expiryDate || "",
      credentialId: achievement?.credentialId || "",
      credentialUrl: achievement?.credentialUrl || "",
      description: achievement?.description || "",
      icon: achievement?.icon || "",
      color: achievement?.color || "",
      tags: achievement?.tags || [],
      metrics: achievement?.metrics || null,
    }
  });

  const createMutation = useMutation({
    mutationFn: async (data: any) => {
      const requestData = {
        ...data,
        tags: tags.length > 0 ? tags : null,
        metrics: data.metrics?.value && data.metrics?.label ? data.metrics : null,
      };
      
      if (achievement?.id) {
        return apiRequest("PUT", `/api/achievement/${achievement.id}`, requestData);
      } else {
        return apiRequest("POST", "/api/achievements", requestData);
      }
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/portfolio"] });
      queryClient.invalidateQueries({ queryKey: ["/api/achievements"] });
      onClose();
      toast({
        title: "Success",
        description: `Achievement ${achievement ? "updated" : "created"} successfully`,
      });
    },
    onError: (error) => {
      toast({
        title: "Error",
        description: `Failed to ${achievement ? "update" : "create"} achievement`,
        variant: "destructive",
      });
    }
  });

  const onSubmit = (data: any) => {
    createMutation.mutate(data);
  };

  const addTag = () => {
    if (newTag.trim() && !tags.includes(newTag.trim())) {
      setTags([...tags, newTag.trim()]);
      setNewTag("");
    }
  };

  const removeTag = (tag: string) => {
    setTags(tags.filter(t => t !== tag));
  };

  const getIconForType = (type: string) => {
    switch (type) {
      case "certification":
        return <Award className="h-5 w-5" />;
      case "award":
        return <Trophy className="h-5 w-5" />;
      case "achievement":
        return <Star className="h-5 w-5" />;
      default:
        return <Medal className="h-5 w-5" />;
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={() => onClose()}>
      <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto glass-effect" data-testid="modal-achievement-form">
        <DialogHeader>
          <DialogTitle className="text-2xl font-bold flex items-center gap-2">
            {getIconForType(form.watch("type"))}
            {achievement ? "Edit Achievement" : "Add New Achievement"}
          </DialogTitle>
        </DialogHeader>

        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
            {/* Basic Information */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
              <FormField
                control={form.control}
                name="title"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Title *</FormLabel>
                    <FormControl>
                      <Input {...field} placeholder="e.g. AWS Solutions Architect" data-testid="input-achievement-title" />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="type"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Type *</FormLabel>
                    <Select onValueChange={field.onChange} defaultValue={field.value}>
                      <FormControl>
                        <SelectTrigger data-testid="select-achievement-type">
                          <SelectValue placeholder="Select type" />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent>
                        <SelectItem value="certification">Certification</SelectItem>
                        <SelectItem value="award">Award</SelectItem>
                        <SelectItem value="achievement">Achievement</SelectItem>
                      </SelectContent>
                    </Select>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="issuer"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Issuer/Organization</FormLabel>
                    <FormControl>
                      <Input {...field} placeholder="e.g. Amazon Web Services" data-testid="input-achievement-issuer" />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="issuedDate"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Issued Date</FormLabel>
                    <FormControl>
                      <Input {...field} placeholder="e.g. March 2023" data-testid="input-achievement-issued-date" />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="expiryDate"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Expiry Date</FormLabel>
                    <FormControl>
                      <Input {...field} placeholder="e.g. March 2026 or leave empty if never expires" data-testid="input-achievement-expiry-date" />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="credentialId"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Credential ID</FormLabel>
                    <FormControl>
                      <Input {...field} placeholder="e.g. AWX-12345678" data-testid="input-achievement-credential-id" />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="credentialUrl"
                render={({ field }) => (
                  <FormItem className="lg:col-span-2">
                    <FormLabel>Credential URL</FormLabel>
                    <FormControl>
                      <Input {...field} placeholder="https://..." data-testid="input-achievement-credential-url" />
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
                  <FormLabel>Description</FormLabel>
                  <FormControl>
                    <Textarea 
                      rows={3}
                      placeholder="Describe the achievement, what it represents, and its significance..."
                      {...field} 
                      data-testid="textarea-achievement-description"
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            {/* Metrics (for achievements) */}
            {form.watch("type") === "achievement" && (
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                <FormField
                  control={form.control}
                  name="metrics.value"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Metric Value</FormLabel>
                      <FormControl>
                        <Input {...field} placeholder="e.g. 95%, $2M, 500+" data-testid="input-metric-value" />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="metrics.label"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Metric Label</FormLabel>
                      <FormControl>
                        <Input {...field} placeholder="e.g. increase in performance, revenue generated" data-testid="input-metric-label" />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>
            )}

            {/* Tags */}
            <div>
              <label className="text-sm font-medium">Tags</label>
              <div className="flex flex-wrap gap-2 mb-2">
                {tags.map((tag, index) => (
                  <Badge 
                    key={index} 
                    className="bg-secondary/20 text-secondary flex items-center gap-1"
                  >
                    {tag}
                    <X 
                      className="h-3 w-3 cursor-pointer" 
                      onClick={() => removeTag(tag)}
                      data-testid={`button-remove-tag-${index}`}
                    />
                  </Badge>
                ))}
              </div>
              <div className="flex gap-2">
                <Input
                  value={newTag}
                  onChange={(e) => setNewTag(e.target.value)}
                  placeholder="Add a tag (e.g. cloud, leadership, security)"
                  onKeyPress={(e) => e.key === 'Enter' && (e.preventDefault(), addTag())}
                  data-testid="input-new-tag"
                />
                <Button 
                  type="button" 
                  onClick={addTag}
                  data-testid="button-add-tag"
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
                data-testid="button-cancel-achievement"
              >
                Cancel
              </Button>
              <Button 
                type="submit" 
                disabled={createMutation.isPending}
                data-testid="button-save-achievement"
              >
                {createMutation.isPending ? "Saving..." : (achievement ? "Update Achievement" : "Add Achievement")}
              </Button>
            </div>
          </form>
        </Form>
      </DialogContent>
    </Dialog>
  );
}