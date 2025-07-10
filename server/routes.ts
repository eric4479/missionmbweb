import type { Express, Request, Response, NextFunction } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { insertContactRequestSchema } from "@shared/schema";
// Simplified - no external integrations
import { z } from "zod";
import { fromZodError } from "zod-validation-error";

export async function registerRoutes(app: Express): Promise<Server> {
  // Simplified static website - no form submission needed
  app.post("/api/contact", async (req: Request, res: Response, next: NextFunction) => {
    // Simple acknowledgment - direct customers to call/email instead
    res.status(200).json({ 
      success: true, 
      message: "Thank you! Please call (321) 977-5059 or email info@missionmb.com for immediate assistance."
    });
  });

  // API route for retrieving contact requests (for admin use)
  app.get("/api/contact", async (req: Request, res: Response, next: NextFunction) => {
    try {
      const contacts = await storage.getContactRequests();
      res.status(200).json({ 
        success: true, 
        data: contacts,
        total: contacts.length
      });
    } catch (error) {
      next(error);
    }
  });

  // Health check endpoint
  app.get("/api/health", (req: Request, res: Response) => {
    res.status(200).json({
      success: true,
      message: "Server is running",
      timestamp: new Date().toISOString()
    });
  });

  const httpServer = createServer(app);
  return httpServer;
}