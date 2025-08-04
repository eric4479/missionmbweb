import sgMail from "@sendgrid/mail";

// Set SendGrid API Key
sgMail.setApiKey(process.env.SENDGRID_API_KEY || "");

interface ContactFormEmailData {
  fullName: string;
  email: string;
  phone: string;
  location: string;
  buildingType: string;
  estimatedInstallDate?: string;
  etaTimeframe?: string;
  message?: string;
}

export async function sendContactFormEmail(data: ContactFormEmailData): Promise<boolean> {
  const msg = {
    to: process.env.EMAIL_TO || "",
    from: process.env.EMAIL_FROM || "",
    subject: `New Contact Form Submission from ${data.fullName}`,
    html: `
      <h1>New Contact Form Submission</h1>
      <p><strong>Name:</strong> ${data.fullName}</p>
      <p><strong>Email:</strong> ${data.email}</p>
      <p><strong>Phone:</strong> ${data.phone}</p>
      <p><strong>Location:</strong> ${data.location}</p>
      <p><strong>Building Type:</strong> ${data.buildingType}</p>
      <p><strong>Estimated Install Date:</strong> ${data.estimatedInstallDate || 'N/A'}</p>
      <p><strong>ETA Timeframe:</strong> ${data.etaTimeframe || 'N/A'}</p>
      <p><strong>Message:</strong></p>
      <p>${data.message || 'N/A'}</p>
    `,
  };

  try {
    await sgMail.send(msg);
    console.log("Email sent successfully");
    return true;
  } catch (error) {
    console.error("Error sending email:", error);
    return false;
  }
}