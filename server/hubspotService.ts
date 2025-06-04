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

    const response = await fetch(url, config);
    
    if (!response.ok) {
      const errorText = await response.text();
      throw new Error(`HubSpot API error: ${response.status} - ${errorText}`);
    }

    return response.json();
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
        building_type: formData.buildingType,
        estimated_install_date: formData.estimatedInstallDate || '',
        time_frame: formData.etaTimeframe || '',
        message: formData.message || '',
        lifecyclestage: 'lead',
        lead_source: 'Website Contact Form',
      },
    };

    try {
      // Try to create new contact
      return await this.makeRequest('/crm/v3/objects/contacts', 'POST', contactData);
    } catch (error: any) {
      console.log('Contact creation error:', error.message);
      
      // Handle duplicate contact error
      if (error.message.includes('Contact already exists') || error.message.includes('DUPLICATE_VALUE')) {
        try {
          // Search for existing contact by email
          const searchResponse = await this.makeRequest('/crm/v3/objects/contacts/search', 'POST', {
            filterGroups: [{
              filters: [{
                propertyName: 'email',
                operator: 'EQ',
                value: formData.email
              }]
            }]
          });
          
          if (searchResponse.results && searchResponse.results.length > 0) {
            const existingId = searchResponse.results[0].id;
            console.log(`Found existing contact, updating contact ID: ${existingId}`);
            
            // Update the existing contact
            await this.makeRequest(`/crm/v3/objects/contacts/${existingId}`, 'PATCH', contactData);
            
            return { id: existingId };
          }
        } catch (searchError) {
          console.error('Error searching for existing contact:', searchError);
        }
      }
      throw error;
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
  if (!process.env.HUBSPOT_API_KEY) {
    console.error('HUBSPOT_API_KEY not found in environment variables');
    return false;
  }

  try {
    console.log('Initializing HubSpot service...');
    const hubspot = new HubSpotService(process.env.HUBSPOT_API_KEY);
    
    console.log('Sending data to HubSpot:', JSON.stringify(formData, null, 2));
    const result = await hubspot.createContactAndDeal(formData);
    
    console.log('HubSpot operation completed successfully:', result);
    return true;
  } catch (error) {
    console.error('Failed to send lead to HubSpot:', error);
    console.error('Error details:', error instanceof Error ? error.message : error);
    return false;
  }
}