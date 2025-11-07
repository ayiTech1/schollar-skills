import nodemailer from 'nodemailer';

// Create transporter with Gmail service
const transporter = nodemailer.createTransport({
  service: 'gmail',
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASSWORD,
  },
});

// Alternative configuration for other email services:
/*
const transporter = nodemailer.createTransport({
  host: process.env.EMAIL_HOST,
  port: parseInt(process.env.EMAIL_PORT || '587'),
  secure: false, // true for 465, false for other ports
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASSWORD,
  },
});
*/

export async function sendApplicationEmail(formData: any) {
  try {
    const mailOptions = {
      from: process.env.EMAIL_FROM,
      to: process.env.EMAIL_TO,
      subject: `New Application: ${formData.service} - ${formData.fullName}`,
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
          <h2 style="color: #0284c7;">New Service Application</h2>
          <div style="background: #f8fafc; padding: 20px; border-radius: 8px;">
            <h3 style="color: #1e293b; margin-bottom: 16px;">Application Details</h3>
            <table style="width: 100%; border-collapse: collapse;">
              <tr>
                <td style="padding: 8px; border-bottom: 1px solid #e2e8f0; font-weight: bold;">Service:</td>
                <td style="padding: 8px; border-bottom: 1px solid #e2e8f0;">${formData.service}</td>
              </tr>
              <tr>
                <td style="padding: 8px; border-bottom: 1px solid #e2e8f0; font-weight: bold;">Full Name:</td>
                <td style="padding: 8px; border-bottom: 1px solid #e2e8f0;">${formData.fullName}</td>
              </tr>
              <tr>
                <td style="padding: 8px; border-bottom: 1px solid #e2e8f0; font-weight: bold;">Email:</td>
                <td style="padding: 8px; border-bottom: 1px solid #e2e8f0;">${formData.email}</td>
              </tr>
              <tr>
                <td style="padding: 8px; border-bottom: 1px solid #e2e8f0; font-weight: bold;">Phone:</td>
                <td style="padding: 8px; border-bottom: 1px solid #e2e8f0;">${formData.phone}</td>
              </tr>
              ${formData.subject ? `
              <tr>
                <td style="padding: 8px; border-bottom: 1px solid #e2e8f0; font-weight: bold;">Subject:</td>
                <td style="padding: 8px; border-bottom: 1px solid #e2e8f0;">${formData.subject}</td>
              </tr>
              ` : ''}
              ${formData.level ? `
              <tr>
                <td style="padding: 8px; border-bottom: 1px solid #e2e8f0; font-weight: bold;">Level:</td>
                <td style="padding: 8px; border-bottom: 1px solid #e2e8f0;">${formData.level}</td>
              </tr>
              ` : ''}
              ${formData.message ? `
              <tr>
                <td style="padding: 8px; border-bottom: 1px solid #e2e8f0; font-weight: bold;">Message:</td>
                <td style="padding: 8px; border-bottom: 1px solid #e2e8f0;">${formData.message}</td>
              </tr>
              ` : ''}
            </table>
          </div>
          <p style="color: #64748b; margin-top: 20px;">
            This application was submitted through the Skillaker website.
          </p>
        </div>
      `,
    };

    const result = await transporter.sendMail(mailOptions);
    console.log('Application email sent:', result.messageId);
    return { success: true, messageId: result.messageId };
    
  } catch (error) {
    console.error('Error sending application email:', error);
    throw new Error('Failed to send application email');
  }
}

export async function sendContactEmail(formData: any) {
  try {
    const mailOptions = {
      from: process.env.EMAIL_FROM,
      to: process.env.EMAIL_TO,
      subject: `Contact Form: ${formData.subject}`,
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
          <h2 style="color: #0284c7;">New Contact Form Submission</h2>
          <div style="background: #f8fafc; padding: 20px; border-radius: 8px;">
            <h3 style="color: #1e293b; margin-bottom: 16px;">Contact Details</h3>
            <table style="width: 100%; border-collapse: collapse;">
              <tr>
                <td style="padding: 8px; border-bottom: 1px solid #e2e8f0; font-weight: bold;">Name:</td>
                <td style="padding: 8px; border-bottom: 1px solid #e2e8f0;">${formData.name}</td>
              </tr>
              <tr>
                <td style="padding: 8px; border-bottom: 1px solid #e2e8f0; font-weight: bold;">Email:</td>
                <td style="padding: 8px; border-bottom: 1px solid #e2e8f0;">${formData.email}</td>
              </tr>
              <tr>
                <td style="padding: 8px; border-bottom: 1px solid #e2e8f0; font-weight: bold;">Subject:</td>
                <td style="padding: 8px; border-bottom: 1px solid #e2e8f0;">${formData.subject}</td>
              </tr>
              <tr>
                <td style="padding: 8px; border-bottom: 1px solid #e2e8f0; font-weight: bold;">Message:</td>
                <td style="padding: 8px; border-bottom: 1px solid #e2e8f0;">${formData.message}</td>
              </tr>
            </table>
          </div>
          <p style="color: #64748b; margin-top: 20px;">
            This message was submitted through the Skillaker website contact form.
          </p>
        </div>
      `,
    };

    const result = await transporter.sendMail(mailOptions);
    console.log('Contact email sent:', result.messageId);
    return { success: true, messageId: result.messageId };
    
  } catch (error) {
    console.error('Error sending contact email:', error);
    throw new Error('Failed to send contact email');
  }
}

// Test email connection (optional)
export async function testEmailConnection() {
  try {
    await transporter.verify();
    console.log('Email server connection verified');
    return true;
  } catch (error) {
    console.error('Email server connection failed:', error);
    return false;
  }
}