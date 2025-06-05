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

  // Enhanced test endpoint for HubSpot connection
  app.get("/api/hubspot/test", async (req: Request, res: Response, next: NextFunction) => {
    try {
      console.log('🧪 HubSpot diagnostic test started');
      console.log('Environment:', process.env.NODE_ENV);
      console.log('Deployment context:', process.env.REPL_DEPLOYMENT ? 'Production' : 'Development');
      
      const hasApiKey = !!process.env.HUBSPOT_API_KEY;
      const apiKey = process.env.HUBSPOT_API_KEY;
      const apiKeyPreview = apiKey ? `${apiKey.substring(0, 12)}...` : 'Not set';
      
      // Enhanced API key format validation
      let apiKeyFormatValid = false;
      let apiKeyFormatMessage = 'API key not set';
      let apiKeyLength = 0;
      
      if (apiKey) {
        apiKeyLength = apiKey.length;
        const validPrefixes = ['pat-', 'eu1-', 'app-'];
        const hasValidPrefix = validPrefixes.some(prefix => apiKey.startsWith(prefix));
        
        if (hasValidPrefix && apiKey.length >= 20) {
          apiKeyFormatValid = true;
          apiKeyFormatMessage = 'API key format appears valid';
        } else if (!hasValidPrefix) {
          apiKeyFormatMessage = `API key format invalid - should start with: ${validPrefixes.join(', ')}`;
        } else {
          apiKeyFormatMessage = 'API key appears too short (minimum 20 characters expected)';
        }
      }
      
      console.log('API Key Status:', { hasApiKey, apiKeyFormatValid, apiKeyLength });

      // Test HubSpot connection if API key exists
      let connectionTest = null;
      let propertiesTest = null;
      
      if (hasApiKey && apiKeyFormatValid) {
        try {
          console.log('🧪 Testing HubSpot connection...');
          
          // Test basic connection by fetching account info
          const testResponse = await fetch('https://api.hubapi.com/account-info/v3/api-usage/daily', {
            method: 'GET',
            headers: {
              'Authorization': `Bearer ${apiKey}`,
              'Content-Type': 'application/json',
            },
            timeout: 10000
          });
          
          if (testResponse.ok) {
            connectionTest = { success: true, message: 'Successfully connected to HubSpot API' };
            
            // Test custom properties existence
            try {
              const propertiesResponse = await fetch('https://api.hubapi.com/crm/v3/properties/contacts', {
                method: 'GET',
                headers: {
                  'Authorization': `Bearer ${apiKey}`,
                  'Content-Type': 'application/json',
                }
              });
              
              if (propertiesResponse.ok) {
                const propertiesData = await propertiesResponse.json();
                const requiredProps = ['building_type', 'estimated_install_date', 'time_frame', 'message', 'lead_source'];
                const existingProps = propertiesData.results?.map((p: any) => p.name) || [];
                const missingProps = requiredProps.filter(prop => !existingProps.includes(prop));
                
                propertiesTest = {
                  success: missingProps.length === 0,
                  message: missingProps.length === 0 ? 'All required custom properties exist' : `Missing properties: ${missingProps.join(', ')}`,
                  requiredProperties: requiredProps,
                  missingProperties: missingProps,
                  totalContactProperties: existingProps.length
                };
              } else {
                propertiesTest = { success: false, message: 'Could not fetch contact properties' };
              }
            } catch (propError) {
              propertiesTest = { success: false, message: `Properties check failed: ${propError}` };
            }
            
          } else {
            const errorText = await testResponse.text();
            connectionTest = { 
              success: false, 
              message: `Connection failed: ${testResponse.status} ${testResponse.statusText}`,
              details: errorText
            };
          }
        } catch (testError: any) {
          connectionTest = { 
            success: false, 
            message: `Connection test failed: ${testError.message}`,
            error: testError.name
          };
        }
      }

      const diagnostics = {
        success: true,
        timestamp: new Date().toISOString(),
        environment: process.env.NODE_ENV,
        hubspotConfigured: hasApiKey,
        apiKeyPreview,
        apiKeyFormatValid,
        apiKeyFormatMessage,
        connectionTest,
        propertiesTest,
        envVars: Object.keys(process.env).filter(key => key.includes('HUBSPOT')),
        recommendations: []
      };

      // Add recommendations based on test results
      if (!hasApiKey) {
        diagnostics.recommendations.push('Set HUBSPOT_API_KEY environment variable');
      } else if (!apiKeyFormatValid) {
        diagnostics.recommendations.push('Check API key format - should be from a HubSpot private app');
      } else if (connectionTest && !connectionTest.success) {
        diagnostics.recommendations.push('Verify API key permissions in HubSpot private app settings');
      } else if (propertiesTest && !propertiesTest.success) {
        diagnostics.recommendations.push('Create missing custom contact properties in HubSpot');
      }

      res.status(200).json(diagnostics);
    } catch (error) {
      next(error);
    }
  });

  // Comprehensive HubSpot diagnostic endpoint
  app.get("/api/hubspot/diagnose", async (req: Request, res: Response, next: NextFunction) => {
    try {
      console.log('🧪 Running comprehensive HubSpot diagnostic...');
      
      const diagnostics: any = {
        timestamp: new Date().toISOString(),
        environment: process.env.NODE_ENV,
        deployment: process.env.REPL_DEPLOYMENT ? 'Production' : 'Development',
        tests: {}
      };

      // Test 1: Environment Variables
      diagnostics.tests.environmentVariables = {
        hasApiKey: !!process.env.HUBSPOT_API_KEY,
        apiKeyLength: process.env.HUBSPOT_API_KEY?.length || 0,
        apiKeyPrefix: process.env.HUBSPOT_API_KEY?.substring(0, 4) || 'none',
        allHubSpotEnvVars: Object.keys(process.env).filter(key => key.includes('HUBSPOT'))
      };

      if (process.env.HUBSPOT_API_KEY) {
        const { HubSpotService } = await import('./hubspotService');
        const hubspot = new HubSpotService(process.env.HUBSPOT_API_KEY);

        // Test 2: Basic Connection
        try {
          await hubspot.makeRequest('/account-info/v3/api-usage/daily', 'GET');
          diagnostics.tests.connection = { success: true, message: 'Connected successfully' };
        } catch (connError: any) {
          diagnostics.tests.connection = { success: false, error: connError.message };
        }

        // Test 3: Contact Properties
        try {
          const contactProps = await hubspot.makeRequest('/crm/v3/properties/contacts', 'GET');
          const requiredProps = ['building_type', 'estimated_install_date', 'time_frame', 'message', 'lead_source'];
          const existingProps = contactProps.results?.map((p: any) => p.name) || [];
          const missingProps = requiredProps.filter(prop => !existingProps.includes(prop));
          
          diagnostics.tests.contactProperties = {
            success: missingProps.length === 0,
            totalProperties: existingProps.length,
            requiredProperties: requiredProps,
            missingProperties: missingProps,
            someExistingProps: existingProps.slice(0, 10)
          };
        } catch (propError: any) {
          diagnostics.tests.contactProperties = { success: false, error: propError.message };
        }

        // Test 4: Deal Properties and Pipelines
        try {
          const [dealProps, pipelines] = await Promise.all([
            hubspot.makeRequest('/crm/v3/properties/deals', 'GET'),
            hubspot.makeRequest('/crm/v3/pipelines/deals', 'GET')
          ]);
          
          diagnostics.tests.dealConfiguration = {
            success: true,
            totalDealProperties: dealProps.results?.length || 0,
            totalPipelines: pipelines.results?.length || 0,
            pipelines: pipelines.results?.map((p: any) => ({
              id: p.id,
              label: p.label,
              stages: p.stages?.length || 0
            })) || []
          };
        } catch (dealError: any) {
          diagnostics.tests.dealConfiguration = { success: false, error: dealError.message };
        }

        // Test 5: Permissions Test (try to create a test contact)
        try {
          const testContact = {
            properties: {
              firstname: 'Diagnostic',
              lastname: 'Test',
              email: `diagnostic.test.${Date.now()}@example.com`,
              lifecyclestage: 'lead'
            }
          };
          
          const createResult = await hubspot.makeRequest('/crm/v3/objects/contacts', 'POST', testContact);
          
          // Clean up - delete the test contact
          if (createResult.id) {
            await hubspot.makeRequest(`/crm/v3/objects/contacts/${createResult.id}`, 'DELETE');
          }
          
          diagnostics.tests.permissions = { 
            success: true, 
            message: 'Can create and delete contacts successfully',
            testContactId: createResult.id 
          };
        } catch (permError: any) {
          diagnostics.tests.permissions = { success: false, error: permError.message };
        }
      }

      // Generate recommendations
      diagnostics.recommendations = [];
      
      if (!diagnostics.tests.environmentVariables?.hasApiKey) {
        diagnostics.recommendations.push('Set HUBSPOT_API_KEY environment variable');
      }
      
      if (diagnostics.tests.connection && !diagnostics.tests.connection.success) {
        diagnostics.recommendations.push('Check API key validity and network connectivity');
      }
      
      if (diagnostics.tests.contactProperties && !diagnostics.tests.contactProperties.success) {
        diagnostics.recommendations.push('Create missing custom contact properties in HubSpot');
      }
      
      if (diagnostics.tests.permissions && !diagnostics.tests.permissions.success) {
        diagnostics.recommendations.push('Check HubSpot app permissions for contact creation');
      }

      res.json(diagnostics);
    } catch (error) {
      console.error('Diagnostic error:', error);
      res.status(500).json({ 
        success: false, 
        error: error instanceof Error ? error.message : 'Unknown error',
        timestamp: new Date().toISOString()
      });
    }
  });

  // Enhanced debug endpoint for testing contact form submission
  app.post("/api/contact/test", async (req: Request, res: Response, next: NextFunction) => {
    try {
      console.log('=== Contact Form Debug Test ===');
      console.log('Timestamp:', new Date().toISOString());
      console.log('Received body:', JSON.stringify(req.body, null, 2));
      console.log('Content-Type:', req.headers['content-type']);
      console.log('User-Agent:', req.headers['user-agent']);
      
      const testData = {
        fullName: 'Debug Test User',
        email: 'debug.test@example.com',
        phone: '123-456-7890',
        location: 'Orlando, Orange County',
        buildingType: 'Commercial Building',
        estimatedInstallDate: 'Spring 2025',
        etaTimeframe: '3-6 months',
        message: 'This is a debug test submission from the enhanced testing endpoint'
      };
      
      console.log('🧪 Starting HubSpot integration test...');
      const testStartTime = Date.now();
      
      // Test HubSpot connection with detailed logging
      const testHubSpot = await sendLeadToHubSpot(testData);
      const testDuration = Date.now() - testStartTime;
      
      console.log(`✅ HubSpot test completed in ${testDuration}ms, result: ${testHubSpot}`);
      
      const response = {
        success: true,
        message: 'Debug test completed',
        timestamp: new Date().toISOString(),
        testDuration: `${testDuration}ms`,
        receivedData: req.body,
        testData,
        hubspotTest: testHubSpot,
        environment: {
          hasHubSpotKey: !!process.env.HUBSPOT_API_KEY,
          apiKeyPreview: process.env.HUBSPOT_API_KEY ? `${process.env.HUBSPOT_API_KEY.substring(0, 8)}...` : 'Not set',
          nodeEnv: process.env.NODE_ENV,
          hubspotEnvVars: Object.keys(process.env).filter(key => key.includes('HUBSPOT'))
        },
        next_steps: testHubSpot 
          ? ['Check HubSpot account for test contact and deal', 'Integration appears to be working correctly']
          : ['Check server logs for detailed error information', 'Verify API key and permissions', 'Check custom properties in HubSpot']
      };
      
      res.status(200).json(response);
    } catch (error) {
      console.error('❌ Debug test error:', error);
      res.status(500).json({
        success: false,
        timestamp: new Date().toISOString(),
        error: error instanceof Error ? error.message : 'Unknown error',
        stack: error instanceof Error ? error.stack : undefined,
        environment: {
          hasHubSpotKey: !!process.env.HUBSPOT_API_KEY,
          nodeEnv: process.env.NODE_ENV
        }
      });
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}
