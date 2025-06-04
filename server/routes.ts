import type { Express, Request, Response, NextFunction } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { insertContactRequestSchema } from "@shared/schema";
import { sendContactFormEmail } from "./emailService";
import { sendLeadToHubSpot } from "./hubspotService";
import { z } from "zod";
import { fromZodError } from "zod-validation-error";

export async function registerRoutes(app: Express): Promise<Server> {
  // API route for submitting contact form
  app.post("/api/contact", async (req: Request, res: Response, next: NextFunction) => {
    try {
      // Validate request body against schema
      const contactData = insertContactRequestSchema.parse(req.body);
      
      // Store contact request
      const savedContact = await storage.createContactRequest(contactData);
      
      let hubspotSuccess = false;
      let emailSent = false;
      
      // Send lead to HubSpot CRM
      try {
        console.log("Attempting to send lead to HubSpot with data:", {
          fullName: contactData.fullName,
          email: contactData.email,
          phone: contactData.phone,
          location: contactData.location,
          buildingType: contactData.buildingType,
          estimatedInstallDate: contactData.estimatedInstallDate ?? undefined,
          etaTimeframe: contactData.etaTimeframe ?? undefined,
          message: contactData.message ?? undefined,
        });
        
        hubspotSuccess = await sendLeadToHubSpot({
          fullName: contactData.fullName,
          email: contactData.email,
          phone: contactData.phone,
          location: contactData.location,
          buildingType: contactData.buildingType,
          estimatedInstallDate: contactData.estimatedInstallDate ?? undefined,
          etaTimeframe: contactData.etaTimeframe ?? undefined,
          message: contactData.message ?? undefined,
        });
        console.log("HubSpot integration success:", hubspotSuccess);
      } catch (hubspotError) {
        console.error("HubSpot integration error:", hubspotError);
      }
      
      // Send email notification as backup
      try {
        emailSent = await sendContactFormEmail({
          fullName: contactData.fullName,
          email: contactData.email,
          phone: contactData.phone,
          location: contactData.location,
          buildingType: contactData.buildingType,
          estimatedInstallDate: contactData.estimatedInstallDate ?? undefined,
          etaTimeframe: contactData.etaTimeframe ?? undefined,
          message: contactData.message ?? undefined,
        });
        console.log("Email notification success:", emailSent);
      } catch (emailError) {
        console.error("Email notification error:", emailError);
      }
      
      // Return success response with integration status
      res.status(201).json({ 
        success: true, 
        message: "Contact request submitted successfully",
        data: savedContact,
        integrations: {
          hubspot: hubspotSuccess,
          email: emailSent
        }
      });
    } catch (error) {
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

  // API route for retrieving contact requests (would be protected in a real app)
  app.get("/api/contact", async (req: Request, res: Response, next: NextFunction) => {
    try {
      const contacts = await storage.getContactRequests();
      res.status(200).json({ 
        success: true, 
        data: contacts
      });
    } catch (error) {
      next(error);
    }
  });

  // Test endpoint for HubSpot connection
  app.get("/api/hubspot/test", async (req: Request, res: Response, next: NextFunction) => {
    try {
      const hasApiKey = !!process.env.HUBSPOT_API_KEY;
      const apiKeyPreview = process.env.HUBSPOT_API_KEY ? 
        `${process.env.HUBSPOT_API_KEY.substring(0, 8)}...` : 'Not set';
      
      res.status(200).json({
        success: true,
        hubspotConfigured: hasApiKey,
        apiKeyPreview,
        message: hasApiKey ? 'HubSpot API key is configured' : 'HubSpot API key is missing',
        envVars: Object.keys(process.env).filter(key => key.includes('HUBSPOT'))
      });
    } catch (error) {
      next(error);
    }
  });

  // Debug endpoint for testing contact form submission
  app.post("/api/contact/test", async (req: Request, res: Response, next: NextFunction) => {
    try {
      console.log('=== Contact Form Debug Test ===');
      console.log('Received body:', JSON.stringify(req.body, null, 2));
      console.log('Content-Type:', req.headers['content-type']);
      
      // Test HubSpot connection
      const testHubSpot = await sendLeadToHubSpot({
        fullName: 'Test User',
        email: 'test@example.com',
        phone: '123-456-7890',
        location: 'Orlando, Orange County',
        buildingType: 'Commercial Building',
        message: 'This is a test submission'
      });
      
      res.status(200).json({
        success: true,
        message: 'Debug test completed',
        receivedData: req.body,
        hubspotTest: testHubSpot,
        environment: {
          hasHubSpotKey: !!process.env.HUBSPOT_API_KEY,
          nodeEnv: process.env.NODE_ENV
        }
      });
    } catch (error) {
      console.error('Debug test error:', error);
      res.status(500).json({
        success: false,
        error: error instanceof Error ? error.message : 'Unknown error',
        stack: error instanceof Error ? error.stack : undefined
      });
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}
