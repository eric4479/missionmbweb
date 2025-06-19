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

export class HubSpotService {
  private accessToken: string;
  private baseUrl = 'https://api.hubapi.com';

  constructor(accessToken: string) {
    this.accessToken = accessToken;
  }

  private async makeRequest(endpoint: string, method: string = 'GET', data?: any) {
    const url = `${this.baseUrl}${endpoint}`;
    const headers = {
      'Authorization': `Bearer ${this.accessToken}`,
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
    return location.split(',')[0]?.trim() || location;
  }

  async createOrUpdateContact(formData: ContactFormData): Promise<any> {
    const { firstname, lastname } = this.parseFullName(formData.fullName);
    const city = this.parseCityFromLocation(formData.location);

    const contactData = {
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

    try {
      return await this.makeRequest('/crm/v3/objects/contacts', 'POST', contactData);
    } catch (error: any) {
      if (error.message.includes('Contact already exists') && error.message.includes('Existing ID:')) {
        const existingIdMatch = error.message.match(/Existing ID: (\d+)/);
        if (existingIdMatch) {
          const existingId = existingIdMatch[1];
          console.log(`Contact already exists, updating contact ID: ${existingId}`);

          await this.makeRequest(`/crm/v3/objects/contacts/${existingId}`, 'PATCH', contactData);
          return { id: existingId };
        }
      }
      throw error;
    }
  }

  async createDeal(formData: ContactFormData, contactId: string): Promise<any> {
    const dealName = `${formData.buildingType} - ${formData.fullName} - ${this.parseCityFromLocation(formData.location)}`;

    const dealData = {
      properties: {
        dealname: dealName,
        dealstage: 'appointmentscheduled',
        pipeline: 'default',
      },
      associations: [
        {
          to: {
            id: contactId,
          },
          types: [
            {
              associationCategory: 'HUBSPOT_DEFINED',
              associationTypeId: 3,
            },
          ],
        },
      ],
    };

    return this.makeRequest('/crm/v3/objects/deals', 'POST', dealData);
  }

  async createContactAndDeal(formData: ContactFormData): Promise<{ contact: any; deal: any }> {
    try {
      const contact = await this.createOrUpdateContact(formData);
      console.log('Created/Updated HubSpot contact:', contact.id);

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
  const apiKey = process.env.HUBSPOT_PRIVATE_APP_TOKEN;

  if (!apiKey) {
    console.error('HUBSPOT_PRIVATE_APP_TOKEN not found in environment variables');
    return false;
  }

  try {
    const hubspot = new HubSpotService(apiKey);
    await hubspot.createContactAndDeal(formData);
    console.log('Successfully sent lead to HubSpot');
    return true;
  } catch (error) {
    console.error('Failed to send lead to HubSpot:', error);
    return false;
  }
}