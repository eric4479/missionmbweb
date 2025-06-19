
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

// OAuth2 token management
class HubSpotOAuth {
  private clientId: string;
  private clientSecret: string;
  private redirectUri: string;
  private refreshToken?: string;

  constructor(clientId: string, clientSecret: string, redirectUri: string, refreshToken?: string) {
    this.clientId = clientId;
    this.clientSecret = clientSecret;
    this.redirectUri = redirectUri;
    this.refreshToken = refreshToken;
  }

  getAuthUrl(scopes: string[] = ['crm.objects.contacts.write', 'crm.objects.deals.write']): string {
    const params = new URLSearchParams({
      client_id: this.clientId,
      redirect_uri: this.redirectUri,
      scope: scopes.join(' '),
      response_type: 'code',
    });

    return `https://app.hubspot.com/oauth/authorize?${params.toString()}`;
  }

  async exchangeCodeForTokens(code: string): Promise<{ access_token: string; refresh_token: string }> {
    const response = await fetch('https://api.hubapi.com/oauth/v1/token', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/x-www-form-urlencoded',
      },
      body: new URLSearchParams({
        grant_type: 'authorization_code',
        client_id: this.clientId,
        client_secret: this.clientSecret,
        redirect_uri: this.redirectUri,
        code,
      }),
    });

    if (!response.ok) {
      throw new Error(`OAuth token exchange failed: ${response.status}`);
    }

    return response.json();
  }

  async refreshAccessToken(): Promise<{ access_token: string; refresh_token: string }> {
    if (!this.refreshToken) {
      throw new Error('No refresh token available');
    }

    const response = await fetch('https://api.hubapi.com/oauth/v1/token', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/x-www-form-urlencoded',
      },
      body: new URLSearchParams({
        grant_type: 'refresh_token',
        client_id: this.clientId,
        client_secret: this.clientSecret,
        refresh_token: this.refreshToken,
      }),
    });

    if (!response.ok) {
      throw new Error(`Token refresh failed: ${response.status}`);
    }

    return response.json();
  }
}

// Simple token storage (in production, use a database)
let currentAccessToken: string | null = null;
let currentRefreshToken: string | null = null;

export async function sendLeadToHubSpot(formData: ContactFormData): Promise<boolean> {
  // Check for required OAuth environment variables
  const clientId = process.env.HUBSPOT_CLIENT_ID;
  const clientSecret = process.env.HUBSPOT_CLIENT_SECRET;
  const redirectUri = process.env.HUBSPOT_REDIRECT_URI || `${process.env.REPL_SLUG}.${process.env.REPL_OWNER}.repl.co/api/hubspot/callback`;

  if (!clientId || !clientSecret) {
    console.error('HubSpot OAuth credentials not found. Please set HUBSPOT_CLIENT_ID and HUBSPOT_CLIENT_SECRET');
    return false;
  }

  // If we have a stored access token, try to use it
  if (currentAccessToken) {
    try {
      const hubspot = new HubSpotService(currentAccessToken);
      await hubspot.createContactAndDeal(formData);
      return true;
    } catch (error: any) {
      if (error.message.includes('401')) {
        console.log('Access token expired, attempting to refresh...');
        currentAccessToken = null;
      } else {
        console.error('HubSpot API error:', error);
        return false;
      }
    }
  }

  // Try to refresh the token if we have a refresh token
  if (currentRefreshToken && !currentAccessToken) {
    try {
      const oauth = new HubSpotOAuth(clientId, clientSecret, redirectUri, currentRefreshToken);
      const tokens = await oauth.refreshAccessToken();
      currentAccessToken = tokens.access_token;
      currentRefreshToken = tokens.refresh_token;

      const hubspot = new HubSpotService(currentAccessToken);
      await hubspot.createContactAndDeal(formData);
      return true;
    } catch (error) {
      console.error('Failed to refresh HubSpot token:', error);
      currentRefreshToken = null;
    }
  }

  // If no valid token, log instructions for OAuth setup
  console.error('No valid HubSpot access token. Please complete OAuth setup.');
  console.log(`Visit this URL to authorize: ${new HubSpotOAuth(clientId, clientSecret, redirectUri).getAuthUrl()}`);
  
  return false;
}

export { HubSpotOAuth };
