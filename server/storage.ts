import { type UserInformation, type InsertUserInformation, type Experience, type InsertExperience, type Achievement, type InsertAchievement, type Portfolio } from "@shared/schema";
import { randomUUID } from "crypto";

export interface IStorage {
  // User Information
  getUserInformation(userId?: string): Promise<UserInformation | undefined>;
  createUserInformation(userInfo: InsertUserInformation): Promise<UserInformation>;
  updateUserInformation(id: string, userInfo: Partial<InsertUserInformation>): Promise<UserInformation>;
  
  // Experiences
  getExperiences(userId?: string): Promise<Experience[]>;
  getExperience(id: string): Promise<Experience | undefined>;
  createExperience(experience: InsertExperience): Promise<Experience>;
  updateExperience(id: string, experience: Partial<InsertExperience>): Promise<Experience>;
  deleteExperience(id: string): Promise<void>;
  
  // Achievements
  getAchievements(userId?: string): Promise<Achievement[]>;
  getAchievement(id: string): Promise<Achievement | undefined>;
  createAchievement(achievement: InsertAchievement): Promise<Achievement>;
  updateAchievement(id: string, achievement: Partial<InsertAchievement>): Promise<Achievement>;
  deleteAchievement(id: string): Promise<void>;
  
  // Portfolio
  getPortfolio(userId?: string): Promise<Portfolio>;
}

export class MemStorage implements IStorage {
  private userInformation: Map<string, UserInformation>;
  private experiences: Map<string, Experience>;
  private achievements: Map<string, Achievement>;
  private defaultUserId = "default-user";

  constructor() {
    this.userInformation = new Map();
    this.experiences = new Map();
    this.achievements = new Map();
  }

  async getUserInformation(userId: string = this.defaultUserId): Promise<UserInformation | undefined> {
    // For the default user, return the first (and presumably only) user information record
    // For specific user IDs, match against the id field
    if (userId === this.defaultUserId) {
      const userInfos = Array.from(this.userInformation.values());
      return userInfos.length > 0 ? userInfos[0] : undefined;
    } else {
      return this.userInformation.get(userId);
    }
  }

  async createUserInformation(userInfo: InsertUserInformation): Promise<UserInformation> {
    const id = randomUUID();
    const now = new Date();
    const newUserInfo: UserInformation = {
      ...userInfo,
      id,
      createdAt: now,
      updatedAt: now,
      phone: userInfo.phone || null,
      location: userInfo.location || null,
      profilePicture: userInfo.profilePicture || null,
      professionalSummary: userInfo.professionalSummary || null,
      skills: userInfo.skills || null,
      education: userInfo.education || null,
      socialLinks: userInfo.socialLinks || null,
    };
    this.userInformation.set(id, newUserInfo);
    return newUserInfo;
  }

  async updateUserInformation(id: string, userInfo: Partial<InsertUserInformation>): Promise<UserInformation> {
    const existing = this.userInformation.get(id);
    if (!existing) {
      throw new Error("User information not found");
    }
    
    const updated: UserInformation = {
      ...existing,
      ...userInfo,
      updatedAt: new Date(),
      phone: userInfo.phone !== undefined ? userInfo.phone : existing.phone,
      location: userInfo.location !== undefined ? userInfo.location : existing.location,
      profilePicture: userInfo.profilePicture !== undefined ? userInfo.profilePicture : existing.profilePicture,
      professionalSummary: userInfo.professionalSummary !== undefined ? userInfo.professionalSummary : existing.professionalSummary,
      skills: userInfo.skills !== undefined ? userInfo.skills : existing.skills,
      education: userInfo.education !== undefined ? userInfo.education : existing.education,
      socialLinks: userInfo.socialLinks !== undefined ? userInfo.socialLinks : existing.socialLinks,
    };
    this.userInformation.set(id, updated);
    return updated;
  }

  async getExperiences(userId: string = this.defaultUserId): Promise<Experience[]> {
    return Array.from(this.experiences.values())
      .filter(exp => userId ? exp.userId === userId : true)
      .sort((a, b) => new Date(b.startDate).getTime() - new Date(a.startDate).getTime());
  }

  async getExperience(id: string): Promise<Experience | undefined> {
    return this.experiences.get(id);
  }

  async createExperience(experience: InsertExperience): Promise<Experience> {
    const id = randomUUID();
    const now = new Date();
    const newExperience: Experience = {
      ...experience,
      id,
      userId: experience.userId || this.defaultUserId,
      createdAt: now,
      updatedAt: now,
      companyLogo: experience.companyLogo || null,
      endDate: experience.endDate || null,
      location: experience.location || null,
      technologies: experience.technologies || null,
      achievements: experience.achievements || null,
      employmentType: experience.employmentType || null,
    };
    this.experiences.set(id, newExperience);
    return newExperience;
  }

  async updateExperience(id: string, experience: Partial<InsertExperience>): Promise<Experience> {
    const existing = this.experiences.get(id);
    if (!existing) {
      throw new Error("Experience not found");
    }
    
    const updated: Experience = {
      ...existing,
      ...experience,
      updatedAt: new Date(),
      companyLogo: experience.companyLogo !== undefined ? experience.companyLogo : existing.companyLogo,
      endDate: experience.endDate !== undefined ? experience.endDate : existing.endDate,
      location: experience.location !== undefined ? experience.location : existing.location,
      technologies: experience.technologies !== undefined ? experience.technologies : existing.technologies,
      achievements: experience.achievements !== undefined ? experience.achievements : existing.achievements,
      employmentType: experience.employmentType !== undefined ? experience.employmentType : existing.employmentType,
    };
    this.experiences.set(id, updated);
    return updated;
  }

  async deleteExperience(id: string): Promise<void> {
    if (!this.experiences.has(id)) {
      throw new Error("Experience not found");
    }
    this.experiences.delete(id);
  }

  async getAchievements(userId: string = this.defaultUserId): Promise<Achievement[]> {
    return Array.from(this.achievements.values())
      .filter(achievement => userId ? achievement.userId === userId : true)
      .sort((a, b) => new Date(b.issuedDate || 0).getTime() - new Date(a.issuedDate || 0).getTime());
  }

  async getAchievement(id: string): Promise<Achievement | undefined> {
    return this.achievements.get(id);
  }

  async createAchievement(achievement: InsertAchievement): Promise<Achievement> {
    const id = randomUUID();
    const now = new Date();
    const newAchievement: Achievement = {
      ...achievement,
      id,
      userId: achievement.userId || this.defaultUserId,
      createdAt: now,
      updatedAt: now,
      issuer: achievement.issuer || null,
      issuedDate: achievement.issuedDate || null,
      expiryDate: achievement.expiryDate || null,
      credentialId: achievement.credentialId || null,
      credentialUrl: achievement.credentialUrl || null,
      description: achievement.description || null,
      icon: achievement.icon || null,
      color: achievement.color || null,
      tags: achievement.tags || null,
      metrics: achievement.metrics || null,
    };
    this.achievements.set(id, newAchievement);
    return newAchievement;
  }

  async updateAchievement(id: string, achievement: Partial<InsertAchievement>): Promise<Achievement> {
    const existing = this.achievements.get(id);
    if (!existing) {
      throw new Error("Achievement not found");
    }
    
    const updated: Achievement = {
      ...existing,
      ...achievement,
      updatedAt: new Date(),
      issuer: achievement.issuer !== undefined ? achievement.issuer : existing.issuer,
      issuedDate: achievement.issuedDate !== undefined ? achievement.issuedDate : existing.issuedDate,
      expiryDate: achievement.expiryDate !== undefined ? achievement.expiryDate : existing.expiryDate,
      credentialId: achievement.credentialId !== undefined ? achievement.credentialId : existing.credentialId,
      credentialUrl: achievement.credentialUrl !== undefined ? achievement.credentialUrl : existing.credentialUrl,
      description: achievement.description !== undefined ? achievement.description : existing.description,
      icon: achievement.icon !== undefined ? achievement.icon : existing.icon,
      color: achievement.color !== undefined ? achievement.color : existing.color,
      tags: achievement.tags !== undefined ? achievement.tags : existing.tags,
      metrics: achievement.metrics !== undefined ? achievement.metrics : existing.metrics,
    };
    this.achievements.set(id, updated);
    return updated;
  }

  async deleteAchievement(id: string): Promise<void> {
    if (!this.achievements.has(id)) {
      throw new Error("Achievement not found");
    }
    this.achievements.delete(id);
  }

  async getPortfolio(userId: string = this.defaultUserId): Promise<Portfolio> {
    const userInformation = await this.getUserInformation(userId);
    const experiences = await this.getExperiences(userId);
    const achievements = await this.getAchievements(userId);
    
    return {
      userInformation: userInformation || null,
      experiences,
      achievements,
    };
  }
}

export const storage = new MemStorage();
