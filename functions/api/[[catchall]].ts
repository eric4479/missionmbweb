import { sendContactFormEmail } from '../../server/emailService';
import { sendLeadToHubSpot } from '../../server/hubspotService';
import { storage } from '../../server/storage';
import { insertContactRequestSchema } from '../../shared/schema';
import { fromZodError } from 'zod-validation-error';
import { z } from 'zod';

// Define the environment variables
interface Env {
  DB: D1Database;
}

// Handle API requests
export const onRequest: PagesFunction<Env> = async (context) => {
  const { request, env } = context;
  const url = new URL(request.url);
  const path = url.pathname;

  // Initialize storage with the D1 database binding
  storage.init(env.DB);

  try {
    // Handle POST requests to /api/contact
    if (path === '/api/contact' && request.method === 'POST') {
      const contactData = await request.json();
      const validatedData = insertContactRequestSchema.parse(contactData);
      const savedContact = await storage.createContactRequest(validatedData);

      // Asynchronously send lead to HubSpot and email notification
      context.waitUntil(Promise.all([
        sendLeadToHubSpot(validatedData),
        sendContactFormEmail(validatedData),
      ]));

      return new Response(JSON.stringify({ 
        success: true, 
        message: 'Contact request submitted successfully!',
        data: savedContact,
      }), { status: 201, headers: { 'Content-Type': 'application/json' } });
    }

    // Handle GET requests to /api/contact
    if (path === '/api/contact' && request.method === 'GET') {
      const contacts = await storage.getContactRequests();
      return new Response(JSON.stringify({ success: true, data: contacts }), { status: 200, headers: { 'Content-Type': 'application/json' } });
    }

    // Handle GET requests to /api/health
    if (path === '/api/health' && request.method === 'GET') {
      return new Response(JSON.stringify({ success: true, message: 'Server is running' }), { status: 200, headers: { 'Content-Type': 'application/json' } });
    }

    // Handle all other requests with a 404 Not Found response
    return new Response('Not Found', { status: 404 });

  } catch (error) {
    if (error instanceof z.ZodError) {
      const validationError = fromZodError(error);
      return new Response(JSON.stringify({ success: false, message: 'Invalid form data', errors: validationError.message }), { status: 400, headers: { 'Content-Type': 'application/json' } });
    }
    console.error('Request handling error:', error);
    return new Response('Internal Server Error', { status: 500 });
  }
};
