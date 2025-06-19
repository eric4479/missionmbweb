interface ContactFormData {
  fullName: string;
  email: string;
  phone: string;
  location: string;
  buildingType: string;
  estimatedInstallDate?: string;
  etaTimeframe?: string;
  message?: string;
}

interface HubSpotContact {
  properties: {
    firstname: string;
    lastname: string;
    email: string;
    phone: string;
    city: string;
    lifecyclestage: string;
    building_type?: string;
    estimated_install_date?: string;
    time_frame?: string;
    message?: string;
    lead_source?: string;
    hs_content_membership_notes?: string;
    hs_lead_status?: string;
    [key: string]: string | undefined; // Allow additional properties
  };
}

interface HubSpotDeal {
  properties: {
    dealname: string;
    dealstage: string;
    pipeline: string;
    amount?: string;
    closedate?: string;
    building_type?: string;
    estimated_install_date?: string;
    time_frame?: string;
    hubspot_owner_id?: string;
    [key: string]: string | undefined; // Allow additional properties
  };
  associations?: Array<{
    to: {
      id: string;
    };
    types: Array<{
      associationCategory: string;
      associationTypeId: number;
    }>;
  }>;
}

export class HubSpotService {
  private apiKey: string;
  private baseUrl = 'https://api.hubapi.com';

  constructor(apiKey: string) {
    this.apiKey = apiKey;
  }

  private async makeRequest(endpoint: string, method: string = 'GET', data?: any) {
    const url = `${this.baseUrl}${endpoint}`;
    const headers = {
      'Authorization': `Bearer ${this.apiKey}`,
      'Content-Type': 'application/json',
    };

    const config: RequestInit = {
      method,
      headers,
    };

    // Create AbortController for timeout handling
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 30000);
    config.signal = controller.signal;

    if (data && (method === 'POST' || method === 'PATCH')) {
      config.body = JSON.stringify(data);
    }

    console.log(`🌐 Making ${method} request to: ${url}`);
    console.log('📋 Request headers:', JSON.stringify({
      'Authorization': `Bearer ${this.apiKey.substring(0, 8)}...`,
      'Content-Type': headers['Content-Type']
    }, null, 2));
    if (data) {
      console.log('📤 Request body:', JSON.stringify(data, null, 2));
    }

    const startTime = Date.now();

    try {
      const response = await fetch(url, config);
      clearTimeout(timeoutId);
      const duration = Date.now() - startTime;
      
      console.log(`📨 Response received: ${response.status} ${response.statusText} (${duration}ms)`);
      console.log('📋 Response headers:', JSON.stringify(Object.fromEntries(response.headers.entries()), null, 2));
      
      if (!response.ok) {
        const errorText = await response.text();
        console.error('❌ HubSpot API error response:', errorText);
        
        // Parse error details if JSON
        let errorDetails;
        try {
          errorDetails = JSON.parse(errorText);
          console.error('🔍 Parsed error details:', JSON.stringify(errorDetails, null, 2));
        } catch {
          console.error('🔍 Raw error text:', errorText);
        }
        
        // Enhanced error context
        const errorContext = {
          status: response.status,
          statusText: response.statusText,
          url,
          method,
          endpoint,
          duration,
          timestamp: new Date().toISOString()
        };
        
        console.error('🔍 Error context:', JSON.stringify(errorContext, null, 2));
        
        throw new Error(`HubSpot API error: ${response.status} ${response.statusText} - ${errorText}`);
      }

      const responseData = await response.json();
      console.log('✅ Response data received:', JSON.stringify(responseData, null, 2));
      console.log(`⏱️ Request completed in ${duration}ms`);
      return responseData;
    } catch (fetchError: any) {
      const duration = Date.now() - startTime;
      console.error(`❌ Fetch error after ${duration}ms:`, fetchError);
      
      // Enhanced error classification
      if (fetchError.name === 'AbortError') {
        console.error('⏰ Request was aborted (likely timeout)');
      } else if (fetchError.name === 'TypeError' && fetchError.message.includes('fetch')) {
        console.error('🌐 Network error - check internet connection and firewall settings');
      } else if (fetchError.code === 'ECONNREFUSED') {
        console.error('🔌 Connection refused - HubSpot API may be unreachable');
      }
      
      throw fetchError;
    }
  }

  private parseFullName(fullName: string): { firstname: string; lastname: string } {
    const nameParts = fullName.trim().split(' ');
    const firstname = nameParts[0] || '';
    const lastname = nameParts.slice(1).join(' ') || '';
    return { firstname, lastname };
  }

  private parseCityFromLocation(location: string): string {
    // Extract city from "City, County" format
    return location.split(',')[0]?.trim() || location;
  }

  async createOrUpdateContact(formData: ContactFormData): Promise<any> {
    const { firstname, lastname } = this.parseFullName(formData.fullName);
    const city = this.parseCityFromLocation(formData.location);

    const contactData: HubSpotContact = {
      properties: {
        firstname,
        lastname,
        email: formData.email,
        phone: formData.phone,
        city,
        lifecyclestage: 'lead',
        hs_content_membership_notes: `Building Type: ${formData.buildingType}${formData.estimatedInstallDate ? `, Install Date: ${formData.estimatedInstallDate}` : ''}${formData.etaTimeframe ? `, Time Frame: ${formData.etaTimeframe}` : ''}${formData.message ? `, Message: ${formData.message}` : ''}`,
      },
    };

    // Try to add custom properties, but don't fail if they don't exist
    try {
      console.log('🔍 Checking for custom properties...');
      const propertiesResponse = await this.makeRequest('/crm/v3/properties/contacts', 'GET');
      const existingProps = propertiesResponse.results?.map((p: any) => p.name) || [];
      
      console.log('📋 Available properties:', existingProps.slice(0, 10));
      
      // Only add custom properties if they exist
      if (existingProps.includes('building_type')) {
        contactData.properties.building_type = formData.buildingType;
      } else {
        console.log('⚠️ building_type property not found, using hs_content_membership_notes instead');
        contactData.properties.hs_content_membership_notes = `Building Type: ${formData.buildingType}`;
      }
      
      if (existingProps.includes('estimated_install_date')) {
        contactData.properties.estimated_install_date = formData.estimatedInstallDate || '';
      }
      
      if (existingProps.includes('time_frame')) {
        contactData.properties.time_frame = formData.etaTimeframe || '';
      }
      
      if (existingProps.includes('message')) {
        contactData.properties.message = formData.message || '';
      } else {
        console.log('⚠️ message property not found, using hs_content_membership_notes');
        if (formData.message) {
          contactData.properties.hs_content_membership_notes = 
            (contactData.properties.hs_content_membership_notes || '') + 
            `\nMessage: ${formData.message}`;
        }
      }
      
      if (existingProps.includes('lead_source')) {
        contactData.properties.lead_source = 'Website Contact Form';
      } else {
        console.log('⚠️ lead_source property not found, using hs_lead_status');
        contactData.properties.hs_lead_status = 'NEW';
      }
      
    } catch (propError) {
      console.log('⚠️ Could not check properties, using fallback approach:', propError);
      // Use standard properties as fallback
      contactData.properties.hs_content_membership_notes = 
        `Building Type: ${formData.buildingType}\n` +
        `Install Date: ${formData.estimatedInstallDate || 'Not specified'}\n` +
        `Time Frame: ${formData.etaTimeframe || 'Not specified'}\n` +
        `Message: ${formData.message || 'None'}`;
      contactData.properties.hs_lead_status = 'NEW';
    }

    console.log('HubSpot contact payload:', JSON.stringify(contactData, null, 2));

    try {
      // Try to create new contact
      console.log('Attempting to create new contact...');
      const result = await this.makeRequest('/crm/v3/objects/contacts', 'POST', contactData);
      console.log('Contact created successfully:', result);
      return result;
    } catch (error: any) {
      console.log('Contact creation failed:', error.message);
      
      // Handle duplicate contact error
      if (error.message.includes('Contact already exists') || 
          error.message.includes('DUPLICATE_VALUE') || 
          error.message.includes('409')) {
        console.log('Attempting to find and update existing contact...');
        try {
          // Search for existing contact by email
          const searchPayload = {
            filterGroups: [{
              filters: [{
                propertyName: 'email',
                operator: 'EQ',
                value: formData.email
              }]
            }],
            properties: ['id', 'email', 'firstname', 'lastname']
          };
          
          console.log('Search payload:', JSON.stringify(searchPayload, null, 2));
          const searchResponse = await this.makeRequest('/crm/v3/objects/contacts/search', 'POST', searchPayload);
          console.log('Search response:', JSON.stringify(searchResponse, null, 2));
          
          if (searchResponse.results && searchResponse.results.length > 0) {
            const existingId = searchResponse.results[0].id;
            console.log(`Found existing contact, updating contact ID: ${existingId}`);
            
            // Update the existing contact
            const updateResult = await this.makeRequest(`/crm/v3/objects/contacts/${existingId}`, 'PATCH', contactData);
            console.log('Contact updated successfully:', updateResult);
            
            return { id: existingId, updated: true };
          } else {
            console.log('No existing contact found despite duplicate error');
            throw new Error('Contact creation failed and no existing contact found');
          }
        } catch (searchError) {
          console.error('Error searching for existing contact:', searchError);
          throw searchError;
        }
      } else {
        console.error('Unexpected contact creation error:', error);
        throw error;
      }
    }
  }

  async createDeal(formData: ContactFormData, contactId: string): Promise<any> {
    console.log('=== HubSpot Deal Creation ===');
    const dealName = `${formData.buildingType} - ${formData.fullName} - ${this.parseCityFromLocation(formData.location)}`;
    
    // Get available pipelines and stages
    let dealstage = 'appointmentscheduled';
    let pipeline = 'default';
    
    try {
      console.log('🔍 Checking available pipelines...');
      const pipelinesResponse = await this.makeRequest('/crm/v3/pipelines/deals', 'GET');
      
      if (pipelinesResponse.results && pipelinesResponse.results.length > 0) {
        const firstPipeline = pipelinesResponse.results[0];
        pipeline = firstPipeline.id || firstPipeline.label || 'default';
        
        // Use the first stage of the first pipeline
        if (firstPipeline.stages && firstPipeline.stages.length > 0) {
          dealstage = firstPipeline.stages[0].id || firstPipeline.stages[0].label || 'appointmentscheduled';
        }
        
        console.log(`✅ Using pipeline: ${pipeline}, stage: ${dealstage}`);
      }
    } catch (pipelineError) {
      console.log('⚠️ Could not fetch pipelines, using defaults:', pipelineError);
    }
    
    const dealData: HubSpotDeal = {
      properties: {
        dealname: dealName,
        dealstage,
        pipeline,
        amount: '0', // Add default amount
      },
      associations: [
        {
          to: {
            id: contactId,
          },
          types: [
            {
              associationCategory: 'HUBSPOT_DEFINED',
              associationTypeId: 3, // Contact to Deal association
            },
          ],
        },
      ],
    };

    // Try to add custom properties for deals if they exist
    try {
      const dealPropsResponse = await this.makeRequest('/crm/v3/properties/deals', 'GET');
      const existingDealProps = dealPropsResponse.results?.map((p: any) => p.name) || [];
      
      if (existingDealProps.includes('building_type')) {
        dealData.properties.building_type = formData.buildingType;
      }
      
      if (existingDealProps.includes('estimated_install_date')) {
        dealData.properties.estimated_install_date = formData.estimatedInstallDate || '';
      }
      
      if (existingDealProps.includes('time_frame')) {
        dealData.properties.time_frame = formData.etaTimeframe || '';
      }
      
    } catch (dealPropError) {
      console.log('⚠️ Could not check deal properties:', dealPropError);
    }

    console.log('📤 Deal payload:', JSON.stringify(dealData, null, 2));
    return this.makeRequest('/crm/v3/objects/deals', 'POST', dealData);
  }

  async createContactAndDeal(formData: ContactFormData): Promise<{ contact: any; deal: any }> {
    try {
      // First, create or update the contact
      const contact = await this.createOrUpdateContact(formData);
      console.log('Created/Updated HubSpot contact:', contact.id);

      // Then, create a deal associated with the contact
      const deal = await this.createDeal(formData, contact.id);
      console.log('Created HubSpot deal:', deal.id);

      return { contact, deal };
    } catch (error) {
      console.error('HubSpot integration error:', error);
      throw error;
    }
  }
}

export async function sendLeadToHubSpot(formData: ContactFormData): Promise<boolean> {
  console.log('=== Starting HubSpot Integration ===');
  console.log('Timestamp:', new Date().toISOString());
  console.log('Environment:', process.env.NODE_ENV);
  console.log('Deployment context:', process.env.REPL_DEPLOYMENT ? 'Production' : 'Development');
  
  // Enhanced environment variable validation
  if (!process.env.HUBSPOT_API_KEY) {
    console.error('❌ HUBSPOT_API_KEY not found in environment variables');
    console.log('Available env vars containing "HUBSPOT":', Object.keys(process.env).filter(key => key.includes('HUBSPOT')));
    console.log('Total environment variables count:', Object.keys(process.env).length);
    
    // Deployment-specific guidance
    if (process.env.REPL_DEPLOYMENT) {
      console.error('🚨 PRODUCTION DEPLOYMENT: HubSpot API key must be set in deployment secrets');
      console.error('📝 Action needed: Set HUBSPOT_API_KEY in Replit deployment environment variables');
    } else {
      console.error('🔧 DEVELOPMENT: HubSpot API key must be set in .env or environment variables');
      console.error('📝 Action needed: Add HUBSPOT_API_KEY to your environment');
    }
    return false;
  }

  // Validate API key format with enhanced checks
  const apiKey = process.env.HUBSPOT_API_KEY;
  const validPrefixes = ['pat-', 'eu1-', 'app-'];
  const hasValidPrefix = validPrefixes.some(prefix => apiKey.startsWith(prefix));
  
  if (!hasValidPrefix) {
    console.error('❌ Invalid HubSpot API key format');
    console.error('Expected prefixes:', validPrefixes.join(', '));
    console.log('API key preview:', `${apiKey.substring(0, 12)}... (length: ${apiKey.length})`);
    console.error('📝 Action needed: Verify API key is from a HubSpot private app');
    return false;
  }

  // Check for minimum key length
  if (apiKey.length < 20) {
    console.error('❌ API key appears too short');
    console.log('API key length:', apiKey.length);
    console.error('📝 Action needed: Verify complete API key was copied');
    return false;
  }

  console.log('✅ API key format appears valid:', `${apiKey.substring(0, 12)}... (length: ${apiKey.length})`);

  // Validate required fields with detailed logging
  const requiredFields = ['fullName', 'email', 'phone', 'location', 'buildingType'];
  const missingFields = requiredFields.filter(field => {
    const value = formData[field as keyof ContactFormData];
    return !value || (typeof value === 'string' && value.trim() === '');
  });
  
  if (missingFields.length > 0) {
    console.error('❌ Missing or empty required fields:', missingFields);
    console.log('Received form data:', JSON.stringify(formData, null, 2));
    console.error('📝 Action needed: Ensure all required form fields are filled');
    return false;
  }

  console.log('✅ All required fields present and valid');

  try {
    console.log('🚀 Initializing HubSpot service...');
    const hubspot = new HubSpotService(apiKey);
    
    // Pre-flight test to verify API connectivity
    console.log('🔍 Testing HubSpot API connectivity...');
    try {
      await hubspot.makeRequest('/account-info/v3/api-usage/daily', 'GET');
      console.log('✅ HubSpot API connectivity confirmed');
    } catch (connectError) {
      console.error('❌ HubSpot API connectivity test failed:', connectError);
      console.error('📝 Action needed: Check network connectivity and API key validity');
      throw connectError;
    }
    
    console.log('📤 Sending data to HubSpot:', JSON.stringify(formData, null, 2));
    const result = await hubspot.createContactAndDeal(formData);
    
    console.log('✅ HubSpot operation completed successfully:', {
      contactId: result.contact?.id,
      dealId: result.deal?.id,
      timestamp: new Date().toISOString(),
      environment: process.env.NODE_ENV,
      deployment: process.env.REPL_DEPLOYMENT ? 'Production' : 'Development'
    });
    return true;
  } catch (error) {
    console.error('❌ Failed to send lead to HubSpot:');
    console.error('Error message:', error instanceof Error ? error.message : String(error));
    console.error('Error stack:', error instanceof Error ? error.stack : 'No stack trace available');
    
    // Enhanced error categorization with specific remediation steps
    if (error instanceof Error) {
      const errorMsg = error.message.toLowerCase();
      
      if (errorMsg.includes('401') || errorMsg.includes('unauthorized')) {
        console.error('🔐 Authentication Error: API key is invalid or expired');
        console.error('📝 Action needed: Regenerate API key in HubSpot private app settings');
      } else if (errorMsg.includes('403') || errorMsg.includes('forbidden')) {
        console.error('🚫 Permission Error: API key lacks required scopes');
        console.error('📝 Action needed: Update private app permissions to include:');
        console.error('   - crm.objects.contacts.write');
        console.error('   - crm.objects.contacts.read');
        console.error('   - crm.objects.deals.write');
        console.error('   - crm.objects.deals.read');
      } else if (errorMsg.includes('404')) {
        console.error('🔍 Not Found Error: Endpoint or resource not found');
        console.error('📝 Action needed: Verify HubSpot account has required features enabled');
      } else if (errorMsg.includes('429')) {
        console.error('⏰ Rate Limit Error: Too many requests');
        console.error('📝 Action needed: Implement retry logic or reduce request frequency');
      } else if (errorMsg.includes('network') || errorMsg.includes('econnrefused') || errorMsg.includes('fetch')) {
        console.error('🌐 Network Error: Connection to HubSpot failed');
        console.error('📝 Action needed: Check internet connectivity and firewall settings');
      } else if (errorMsg.includes('timeout')) {
        console.error('⏱️ Timeout Error: Request took too long');
        console.error('📝 Action needed: Check network speed and HubSpot service status');
      } else if (errorMsg.includes('duplicate') || errorMsg.includes('409')) {
        console.error('🔄 Duplicate Error: Contact already exists');
        console.log('ℹ️ This may be normal - attempting to update existing contact');
      } else {
        console.error('❓ Unknown Error: Unexpected error occurred');
        console.error('📝 Action needed: Check HubSpot service status and API documentation');
      }
    }
    
    return false;
  }
}