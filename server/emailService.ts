// Email service disabled - SendGrid removed
console.log("Email service disabled - no email provider configured");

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

export async function sendContactFormEmail(formData: ContactFormData): Promise<boolean> {
  console.log("Email service disabled - contact form data logged:");
  console.log("Contact:", formData.fullName, formData.email, formData.phone);
  console.log("Project:", formData.buildingType, formData.location);
  console.log("Message:", formData.message || 'No message');
  return false;
}