import type { Express, Request, Response, NextFunction } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { insertContactRequestSchema } from "@shared/schema";
import { sendContactFormEmail } from "./emailService";
import { z } from "zod";
import { fromZodError } from "zod-validation-error";

export async function registerRoutes(app: Express): Promise<Server> {
  // Contact form submission endpoint
  app.post("/api/contact", async (req: Request, res: Response, next: NextFunction) => {
    try {
      // Validate the request body using the schema
      const validatedData = insertContactRequestSchema.parse(req.body);
      
      // Save to storage
      const savedContact = await storage.createContactRequest(validatedData);
      
      console.log("New contact request saved:", savedContact);
      
      // Send email notification
      try {
        const emailSent = await sendContactFormEmail(validatedData);
        if (emailSent) {
          console.log("Email notification sent successfully");
        } else {
          console.log("Email notification failed or disabled");
        }
      } catch (emailError) {
        console.error("Email notification error:", emailError);
      }
      
      res.status(201).json({ 
        success: true, 
        message: "Your inquiry has been submitted successfully! We'll respond within 24 hours.",
        data: savedContact
      });
    } catch (error) {
      if (error instanceof z.ZodError) {
        const validationError = fromZodError(error);
        res.status(400).json({
          success: false,
          message: "Validation error",
          errors: validationError.details
        });
      } else {
        console.error("Contact form submission error:", error);
        res.status(500).json({
          success: false,
          message: "Internal server error"
        });
      }
    }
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