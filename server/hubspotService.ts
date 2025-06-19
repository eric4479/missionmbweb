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

export async function logContactSubmission(formData: ContactFormData): Promise<boolean> {
  try {
    console.log('📝 New contact form submission:');
    console.log('==================================');
    console.log(`Name: ${formData.fullName}`);
    console.log(`Email: ${formData.email}`);
    console.log(`Phone: ${formData.phone}`);
    console.log(`Location: ${formData.location}`);
    console.log(`Building Type: ${formData.buildingType}`);
    console.log(`Install Date: ${formData.estimatedInstallDate || 'Not specified'}`);
    console.log(`Time Frame: ${formData.etaTimeframe || 'Not specified'}`);
    console.log(`Message: ${formData.message || 'No message'}`);
    console.log('==================================');

    return true;
  } catch (error) {
    console.error('Error logging contact submission:', error);
    return false;
  }
}

// Simple test endpoint function
export function getServiceStatus() {
  return {
    service: 'Contact Form',
    status: 'active',
    method: 'email + local storage',
    timestamp: new Date().toISOString()
  };
}