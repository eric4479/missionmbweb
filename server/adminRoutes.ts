import type { Express, Request, Response, NextFunction } from "express";
import { storage } from "./storage";

export function registerAdminRoutes(app: Express) {
  // Middleware to check for admin privileges (replace with your actual auth logic)
  const isAdmin = (req: Request, res: Response, next: NextFunction) => {
    // Example: Check for a specific header or session cookie
    if (req.headers['x-admin-key'] === process.env.ADMIN_KEY) {
      return next();
    }
    res.status(403).json({ message: "Forbidden" });
  };

  // Get all contact requests
  app.get("/api/admin/contacts", isAdmin, async (req: Request, res: Response, next: NextFunction) => {
    try {
      const contacts = await storage.getContactRequests();
      res.status(200).json({ success: true, data: contacts });
    } catch (error) {
      next(error);
    }
  });

  // Get a single contact request by ID
  app.get("/api/admin/contacts/:id", isAdmin, async (req: Request, res: Response, next: NextFunction) => {
    try {
      const contact = await storage.getContactRequest(req.params.id);
      if (!contact) {
        return res.status(404).json({ message: "Contact not found" });
      }
      res.status(200).json({ success: true, data: contact });
    } catch (error) {
      next(error);
    }
  });

  // Delete a contact request
  app.delete("/api/admin/contacts/:id", isAdmin, async (req: Request, res: Response, next: NextFunction) => {
    try {
      await storage.deleteContactRequest(req.params.id);
      res.status(204).send();
    } catch (error) {
      next(error);
    }
  });
}