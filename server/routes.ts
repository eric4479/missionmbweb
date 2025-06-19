import type { Express, Request, Response, NextFunction } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { insertContactRequestSchema } from "@shared/schema";
import { sendContactFormEmail } from "./emailService";
import { logContactSubmission, getServiceStatus } from "./hubspotService";
import { z } from "zod";
import { fromZodError } from "zod-validation-error";

export async function registerRoutes(app: Express): Promise<Server> {
  // API route for submitting contact form
  app.post("/api/contact", async (req: Request, res: Response, next: NextFunction) => {
    try {
      console.log("Contact form submission received:", req.body);

      // Validate request body against schema
      const contactData = insertContactRequestSchema.parse(req.body);

      // Store contact request locally
      const savedContact = await storage.createContactRequest(contactData);
      console.log("Contact saved successfully:", savedContact.id);

      // Log contact submission to console
      const logged = await logContactSubmission({
        fullName: contactData.fullName,
        email: contactData.email,
        phone: contactData.phone,
        location: contactData.location,
        buildingType: contactData.buildingType,
        estimatedInstallDate: contactData.estimatedInstallDate ?? undefined,
        etaTimeframe: contactData.etaTimeframe ?? undefined,
        message: contactData.message ?? undefined,
      });

      // Send email notification
      const emailSent = await sendContactFormEmail({
        fullName: contactData.fullName,
        email: contactData.email,
        phone: contactData.phone,
        location: contactData.location,
        buildingType: contactData.buildingType,
        estimatedInstallDate: contactData.estimatedInstallDate ?? undefined,
        etaTimeframe: contactData.etaTimeframe ?? undefined,
        message: contactData.message ?? undefined,
      });

      if (!emailSent) {
        console.warn("Email notification failed, but contact saved locally");
      } else {
        console.log("Successfully sent email notification");
      }

      // Return success response
      res.status(201).json({ 
        success: true, 
        message: "Contact request submitted successfully! We'll get back to you within 24 hours.",
        data: savedContact,
        id: savedContact.id,
        submittedAt: new Date().toISOString()
      });
    } catch (error) {
      console.error("Contact form submission error:", error);

      if (error instanceof z.ZodError) {
        // Handle validation errors
        const validationError = fromZodError(error);
        res.status(400).json({ 
          success: false, 
          message: "Invalid form data",
          errors: validationError.message
        });
      } else {
        // Forward other errors to the error handler
        next(error);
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

  // Simple service status endpoint
  app.get("/api/service/status", (req: Request, res: Response) => {
    const status = getServiceStatus();
    res.json({
      success: true,
      data: status
    });
  });

  const httpServer = createServer(app);
  return httpServer;
}