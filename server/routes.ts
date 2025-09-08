import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { insertUserInformationSchema, insertExperienceSchema, insertAchievementSchema } from "@shared/schema";

export async function registerRoutes(app: Express): Promise<Server> {
  // Portfolio routes
  app.get("/api/portfolio/:userId?", async (req, res) => {
    try {
      const { userId } = req.params;
      const portfolio = await storage.getPortfolio(userId);
      res.json(portfolio);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch portfolio", error: error instanceof Error ? error.message : "Unknown error" });
    }
  });

  // User Information routes
  app.get("/api/user-information/:userId?", async (req, res) => {
    try {
      const { userId } = req.params;
      const userInfo = await storage.getUserInformation(userId);
      if (!userInfo) {
        return res.status(404).json({ message: "User information not found" });
      }
      res.json(userInfo);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch user information", error: error instanceof Error ? error.message : "Unknown error" });
    }
  });

  app.post("/api/user-information", async (req, res) => {
    try {
      const validatedData = insertUserInformationSchema.parse(req.body);
      const userInfo = await storage.createUserInformation(validatedData);
      res.status(201).json(userInfo);
    } catch (error) {
      res.status(400).json({ message: "Invalid user information data", error: error instanceof Error ? error.message : "Unknown error" });
    }
  });

  app.put("/api/user-information/:id", async (req, res) => {
    try {
      const { id } = req.params;
      const validatedData = insertUserInformationSchema.partial().parse(req.body);
      const userInfo = await storage.updateUserInformation(id, validatedData);
      res.json(userInfo);
    } catch (error) {
      if (error instanceof Error && error.message === "User information not found") {
        return res.status(404).json({ message: error.message });
      }
      res.status(400).json({ message: "Failed to update user information", error: error instanceof Error ? error.message : "Unknown error" });
    }
  });

  // Experience routes
  app.get("/api/experiences/:userId?", async (req, res) => {
    try {
      const { userId } = req.params;
      const experiences = await storage.getExperiences(userId);
      res.json(experiences);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch experiences", error: error instanceof Error ? error.message : "Unknown error" });
    }
  });

  app.get("/api/experience/:id", async (req, res) => {
    try {
      const { id } = req.params;
      const experience = await storage.getExperience(id);
      if (!experience) {
        return res.status(404).json({ message: "Experience not found" });
      }
      res.json(experience);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch experience", error: error instanceof Error ? error.message : "Unknown error" });
    }
  });

  app.post("/api/experiences", async (req, res) => {
    try {
      const validatedData = insertExperienceSchema.parse(req.body);
      const experience = await storage.createExperience(validatedData);
      res.status(201).json(experience);
    } catch (error) {
      res.status(400).json({ message: "Invalid experience data", error: error instanceof Error ? error.message : "Unknown error" });
    }
  });

  app.put("/api/experience/:id", async (req, res) => {
    try {
      const { id } = req.params;
      const validatedData = insertExperienceSchema.partial().parse(req.body);
      const experience = await storage.updateExperience(id, validatedData);
      res.json(experience);
    } catch (error) {
      if (error instanceof Error && error.message === "Experience not found") {
        return res.status(404).json({ message: error.message });
      }
      res.status(400).json({ message: "Failed to update experience", error: error instanceof Error ? error.message : "Unknown error" });
    }
  });

  app.delete("/api/experience/:id", async (req, res) => {
    try {
      const { id } = req.params;
      await storage.deleteExperience(id);
      res.status(204).send();
    } catch (error) {
      if (error instanceof Error && error.message === "Experience not found") {
        return res.status(404).json({ message: error.message });
      }
      res.status(500).json({ message: "Failed to delete experience", error: error instanceof Error ? error.message : "Unknown error" });
    }
  });

  // Achievement routes
  app.get("/api/achievements/:userId?", async (req, res) => {
    try {
      const { userId } = req.params;
      const achievements = await storage.getAchievements(userId);
      res.json(achievements);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch achievements", error: error instanceof Error ? error.message : "Unknown error" });
    }
  });

  app.get("/api/achievement/:id", async (req, res) => {
    try {
      const { id } = req.params;
      const achievement = await storage.getAchievement(id);
      if (!achievement) {
        return res.status(404).json({ message: "Achievement not found" });
      }
      res.json(achievement);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch achievement", error: error instanceof Error ? error.message : "Unknown error" });
    }
  });

  app.post("/api/achievements", async (req, res) => {
    try {
      const validatedData = insertAchievementSchema.parse(req.body);
      const achievement = await storage.createAchievement(validatedData);
      res.status(201).json(achievement);
    } catch (error) {
      res.status(400).json({ message: "Invalid achievement data", error: error instanceof Error ? error.message : "Unknown error" });
    }
  });

  app.put("/api/achievement/:id", async (req, res) => {
    try {
      const { id } = req.params;
      const validatedData = insertAchievementSchema.partial().parse(req.body);
      const achievement = await storage.updateAchievement(id, validatedData);
      res.json(achievement);
    } catch (error) {
      if (error instanceof Error && error.message === "Achievement not found") {
        return res.status(404).json({ message: error.message });
      }
      res.status(400).json({ message: "Failed to update achievement", error: error instanceof Error ? error.message : "Unknown error" });
    }
  });

  app.delete("/api/achievement/:id", async (req, res) => {
    try {
      const { id } = req.params;
      await storage.deleteAchievement(id);
      res.status(204).send();
    } catch (error) {
      if (error instanceof Error && error.message === "Achievement not found") {
        return res.status(404).json({ message: error.message });
      }
      res.status(500).json({ message: "Failed to delete achievement", error: error instanceof Error ? error.message : "Unknown error" });
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}
