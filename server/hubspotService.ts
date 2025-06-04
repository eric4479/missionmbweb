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
    };

    if (data && (method === 'POST' || method === 'PATCH')) {
      config.body = JSON.stringify(data);
    }

    console.log(`Making ${method} request to: ${url}`);
    console.log('Request headers:', JSON.stringify(headers, null, 2));
    if (data) {
      console.log('Request body:', JSON.stringify(data, null, 2));
    }

    try {
      const response = await fetch(url, config);
      console.log(`Response status: ${response.status} ${response.statusText}`);
      
      if (!response.ok) {
        const errorText = await response.text();
        console.error('HubSpot API error response:', errorText);
        throw new Error(`HubSpot API error: ${response.status} - ${errorText}`);
      }

      const responseData = await response.json();
      console.log('Response data:', JSON.stringify(responseData, null, 2));
      return responseData;
    } catch (fetchError) {
      console.error('Fetch error:', fetchError);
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
  
  if (!process.env.HUBSPOT_API_KEY) {
    console.error('HUBSPOT_API_KEY not found in environment variables');
    console.log('Available env vars:', Object.keys(process.env).filter(key => key.includes('HUBSPOT')));
    return false;
  }

  // Validate required fields
  const requiredFields = ['fullName', 'email', 'phone', 'location', 'buildingType'];
  const missingFields = requiredFields.filter(field => !formData[field as keyof ContactFormData]);
  
  if (missingFields.length > 0) {
    console.error('Missing required fields:', missingFields);
    return false;
  }

  try {
    console.log('Initializing HubSpot service...');
    console.log('API Key preview:', `${process.env.HUBSPOT_API_KEY.substring(0, 8)}...`);
    
    const hubspot = new HubSpotService(process.env.HUBSPOT_API_KEY);
    
    console.log('Sending data to HubSpot:', JSON.stringify(formData, null, 2));
    const result = await hubspot.createContactAndDeal(formData);
    
    console.log('HubSpot operation completed successfully:', result);
    return true;
  } catch (error) {
    console.error('Failed to send lead to HubSpot:', error);
    console.error('Error stack:', error instanceof Error ? error.stack : error);
    return false;
  }
}