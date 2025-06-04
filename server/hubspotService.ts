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
    building_type: string;
    estimated_install_date?: string;
    time_frame?: string;
    message?: string;
    lifecyclestage: string;
    lead_source: string;
  };
}

interface HubSpotDeal {
  properties: {
    dealname: string;
    dealstage: string;
    pipeline: string;
    amount?: string;
    closedate?: string;
    building_type: string;
    estimated_install_date?: string;
    time_frame?: string;
    hubspot_owner_id?: string;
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
      timeout: 30000, // 30 second timeout
    };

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
    console.log('=== HubSpot Contact Creation ===');
    console.log('Input data:', JSON.stringify(formData, null, 2));
    
    const { firstname, lastname } = this.parseFullName(formData.fullName);
    const city = this.parseCityFromLocation(formData.location);

    console.log(`Parsed name: ${firstname} ${lastname}`);
    console.log(`Parsed city: ${city}`);

    const contactData: HubSpotContact = {
      properties: {
        firstname,
        lastname,
        email: formData.email,
        phone: formData.phone,
        city,
        building_type: formData.buildingType,
        estimated_install_date: formData.estimatedInstallDate || '',
        time_frame: formData.etaTimeframe || '',
        message: formData.message || '',
        lifecyclestage: 'lead',
        lead_source: 'Website Contact Form',
      },
    };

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
    const dealName = `${formData.buildingType} - ${formData.fullName} - ${this.parseCityFromLocation(formData.location)}`;
    
    const dealData: HubSpotDeal = {
      properties: {
        dealname: dealName,
        dealstage: 'appointmentscheduled', // Default HubSpot stage, adjust as needed
        pipeline: 'default', // Default pipeline
        building_type: formData.buildingType,
        estimated_install_date: formData.estimatedInstallDate || '',
        time_frame: formData.etaTimeframe || '',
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
  
  // Enhanced environment variable validation
  if (!process.env.HUBSPOT_API_KEY) {
    console.error('❌ HUBSPOT_API_KEY not found in environment variables');
    console.log('Available env vars containing "HUBSPOT":', Object.keys(process.env).filter(key => key.includes('HUBSPOT')));
    console.log('All environment variable keys:', Object.keys(process.env).slice(0, 20).join(', '), '...');
    return false;
  }

  // Validate API key format
  const apiKey = process.env.HUBSPOT_API_KEY;
  if (!apiKey.startsWith('pat-') && !apiKey.startsWith('eu1-') && !apiKey.startsWith('app-')) {
    console.error('❌ Invalid HubSpot API key format. Expected to start with "pat-", "eu1-", or "app-"');
    console.log('API key preview:', `${apiKey.substring(0, 8)}... (length: ${apiKey.length})`);
    return false;
  }

  console.log('✅ API key format appears valid:', `${apiKey.substring(0, 8)}... (length: ${apiKey.length})`);

  // Validate required fields with detailed logging
  const requiredFields = ['fullName', 'email', 'phone', 'location', 'buildingType'];
  const missingFields = requiredFields.filter(field => !formData[field as keyof ContactFormData]);
  
  if (missingFields.length > 0) {
    console.error('❌ Missing required fields:', missingFields);
    console.log('Received form data:', JSON.stringify(formData, null, 2));
    return false;
  }

  console.log('✅ All required fields present');

  try {
    console.log('🚀 Initializing HubSpot service...');
    const hubspot = new HubSpotService(apiKey);
    
    console.log('📤 Sending data to HubSpot:', JSON.stringify(formData, null, 2));
    const result = await hubspot.createContactAndDeal(formData);
    
    console.log('✅ HubSpot operation completed successfully:', {
      contactId: result.contact?.id,
      dealId: result.deal?.id,
      timestamp: new Date().toISOString()
    });
    return true;
  } catch (error) {
    console.error('❌ Failed to send lead to HubSpot:');
    console.error('Error message:', error instanceof Error ? error.message : String(error));
    console.error('Error stack:', error instanceof Error ? error.stack : 'No stack trace available');
    
    // Enhanced error categorization
    if (error instanceof Error) {
      if (error.message.includes('401') || error.message.includes('Unauthorized')) {
        console.error('🔐 Authentication Error: Check API key permissions and validity');
      } else if (error.message.includes('403') || error.message.includes('Forbidden')) {
        console.error('🚫 Permission Error: API key lacks required permissions');
      } else if (error.message.includes('404')) {
        console.error('🔍 Not Found Error: Endpoint or resource not found');
      } else if (error.message.includes('429')) {
        console.error('⏰ Rate Limit Error: Too many requests');
      } else if (error.message.includes('network') || error.message.includes('ECONNREFUSED')) {
        console.error('🌐 Network Error: Connection failed');
      } else if (error.message.includes('timeout')) {
        console.error('⏱️ Timeout Error: Request took too long');
      }
    }
    
    return false;
  }
}