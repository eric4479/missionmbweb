import { MailService } from '@sendgrid/mail';

let mailService: MailService | null = null;

if (process.env.SENDGRID_API_KEY) {
  mailService = new MailService();
  mailService.setApiKey(process.env.SENDGRID_API_KEY);
} else {
  console.warn("SENDGRID_API_KEY not found - email notifications will be disabled");
}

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
  if (!mailService) {
    console.log("SendGrid not configured - skipping email notification");
    return false;
  }

  try {
    const emailContent = `
New Contact Form Submission from Mission Metal Buildings Website

Contact Information:
- Name: ${formData.fullName}
- Email: ${formData.email}
- Phone: ${formData.phone}
- Location: ${formData.location}

Project Details:
- Building Type: ${formData.buildingType}
- Estimated Install Date: ${formData.estimatedInstallDate || 'Not specified'}
- Time Frame: ${formData.etaTimeframe || 'Not specified'}

Message:
${formData.message || 'No additional message provided'}

---
This email was sent from the Mission Metal Buildings website contact form.
`;

    const htmlContent = `
<div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px;">
  <h2 style="color: #2c5aa0; border-bottom: 2px solid #f39c12; padding-bottom: 10px;">
    New Contact Form Submission
  </h2>
  
  <div style="background-color: #f8f9fa; padding: 15px; border-radius: 5px; margin: 15px 0;">
    <h3 style="color: #2c5aa0; margin-top: 0;">Contact Information</h3>
    <p><strong>Name:</strong> ${formData.fullName}</p>
    <p><strong>Email:</strong> <a href="mailto:${formData.email}">${formData.email}</a></p>
    <p><strong>Phone:</strong> <a href="tel:${formData.phone}">${formData.phone}</a></p>
    <p><strong>Location:</strong> ${formData.location}</p>
  </div>
  
  <div style="background-color: #f8f9fa; padding: 15px; border-radius: 5px; margin: 15px 0;">
    <h3 style="color: #2c5aa0; margin-top: 0;">Project Details</h3>
    <p><strong>Building Type:</strong> ${formData.buildingType}</p>
    <p><strong>Estimated Install Date:</strong> ${formData.estimatedInstallDate || 'Not specified'}</p>
    <p><strong>Time Frame:</strong> ${formData.etaTimeframe || 'Not specified'}</p>
  </div>
  
  ${formData.message ? `
  <div style="background-color: #f8f9fa; padding: 15px; border-radius: 5px; margin: 15px 0;">
    <h3 style="color: #2c5aa0; margin-top: 0;">Message</h3>
    <p style="white-space: pre-wrap;">${formData.message}</p>
  </div>
  ` : ''}
  
  <hr style="border: none; border-top: 1px solid #ddd; margin: 20px 0;">
  <p style="color: #666; font-size: 12px;">
    This email was sent from the Mission Metal Buildings website contact form.
  </p>
</div>
`;

    await mailService!.send({
      to: 'info@missionmb.com',
      from: 'noreply@missionmb.com', // This should be a verified sender in SendGrid
      subject: `New Lead: ${formData.buildingType} - ${formData.fullName}`,
      text: emailContent,
      html: htmlContent,
      replyTo: formData.email,
    });

    return true;
  } catch (error) {
    console.error('SendGrid email error:', error);
    return false;
  }
}