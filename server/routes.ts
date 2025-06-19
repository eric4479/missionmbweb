import type { Express, Request, Response, NextFunction } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { insertContactRequestSchema } from "@shared/schema";
import { sendContactFormEmail } from "./emailService";
import { sendLeadToHubSpot, HubSpotOAuth } from "./hubspotService";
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

      // Send lead to HubSpot CRM
      const hubspotSuccess = await sendLeadToHubSpot({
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

      if (!hubspotSuccess) {
        console.error("Failed to send lead to HubSpot CRM");
      } else {
        console.log("Successfully sent lead to HubSpot CRM");
      }

      if (!emailSent) {
        console.error("Failed to send email notification");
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

  // HubSpot OAuth2 authorization endpoint
  app.get("/api/hubspot/auth", (req: Request, res: Response) => {
    const clientId = process.env.HUBSPOT_CLIENT_ID;
    const clientSecret = process.env.HUBSPOT_CLIENT_SECRET;
    const redirectUri = process.env.HUBSPOT_REDIRECT_URI || `${process.env.REPL_SLUG}.${process.env.REPL_OWNER}.repl.co/api/hubspot/callback`;

    if (!clientId || !clientSecret) {
      return res.status(500).json({
        success: false,
        message: "HubSpot OAuth credentials not configured"
      });
    }

    const oauth = new HubSpotOAuth(clientId, clientSecret, redirectUri);
    const authUrl = oauth.getAuthUrl();
    
    res.redirect(authUrl);
  });

  // HubSpot OAuth2 callback endpoint
  app.get("/api/hubspot/callback", async (req: Request, res: Response) => {
    const { code, error } = req.query;

    if (error) {
      return res.status(400).json({
        success: false,
        message: `OAuth error: ${error}`
      });
    }

    if (!code) {
      return res.status(400).json({
        success: false,
        message: "No authorization code received"
      });
    }

    try {
      const clientId = process.env.HUBSPOT_CLIENT_ID!;
      const clientSecret = process.env.HUBSPOT_CLIENT_SECRET!;
      const redirectUri = process.env.HUBSPOT_REDIRECT_URI || `${process.env.REPL_SLUG}.${process.env.REPL_OWNER}.repl.co/api/hubspot/callback`;

      const oauth = new HubSpotOAuth(clientId, clientSecret, redirectUri);
      const tokens = await oauth.exchangeCodeForTokens(code as string);

      // Store tokens (in production, save to database)
      // For now, we'll just log success
      console.log('HubSpot OAuth successful! Tokens received.');
      
      res.json({
        success: true,
        message: "HubSpot authorization successful! You can now use the contact form.",
        data: {
          authorized: true,
          timestamp: new Date().toISOString()
        }
      });
    } catch (error) {
      console.error('OAuth callback error:', error);
      res.status(500).json({
        success: false,
        message: "Failed to exchange authorization code for tokens"
      });
    }
  });

  // HubSpot OAuth status check
  app.get("/api/hubspot/status", (req: Request, res: Response) => {
    const clientId = process.env.HUBSPOT_CLIENT_ID;
    const clientSecret = process.env.HUBSPOT_CLIENT_SECRET;
    
    res.json({
      success: true,
      data: {
        configured: !!(clientId && clientSecret),
        clientId: clientId ? clientId.substring(0, 8) + '...' : 'Not set',
        authUrl: clientId && clientSecret ? '/api/hubspot/auth' : null
      }
    });
  });

  const httpServer = createServer(app);
  return httpServer;
}