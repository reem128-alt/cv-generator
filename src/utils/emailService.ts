import nodemailer from "nodemailer";
import { CVData } from "../schemas/cvSchema";
import { ENV, isEmailConfigured } from "../config/env";

// Email configuration
const createTransporter = () => {
  if (!isEmailConfigured()) {
    throw new Error("Email service is not configured. Please set SMTP_USER and SMTP_PASS environment variables.");
  }

  return nodemailer.createTransport({
    host: ENV.SMTP_HOST,
    port: ENV.SMTP_PORT,
    secure: false, // true for 465, false for other ports
    auth: {
      user: ENV.SMTP_USER,
      pass: ENV.SMTP_PASS,
    },
  });
};

// Email templates
const createCVSuccessEmailHTML = (
  cvData: CVData,
  cvId: number,
  downloadLink: string
) => {
  return `
    <!DOCTYPE html>
    <html>
    <head>
        <meta charset="utf-8">
        <title>CV Created Successfully</title>
        <style>
            body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; }
            .container { max-width: 600px; margin: 0 auto; padding: 20px; }
            .header { background-color: #4CAF50; color: white; padding: 20px; text-align: center; border-radius: 5px 5px 0 0; }
            .content { background-color: #f9f9f9; padding: 20px; border-radius: 0 0 5px 5px; }
            .button { display: inline-block; background-color: #4CAF50; color: white; padding: 12px 24px; text-decoration: none; border-radius: 5px; margin: 10px 0; }
            .footer { text-align: center; margin-top: 20px; color: #666; font-size: 12px; }
        </style>
    </head>
    <body>
        <div class="container">
            <div class="header">
                <h1>🎉 CV Created Successfully!</h1>
            </div>
            <div class="content">
                <h2>Hello ${cvData.personalInfo.firstName} ${
    cvData.personalInfo.lastName
  }!</h2>
                <p>Your CV has been successfully created and is ready for download.</p>
                
                <h3>CV Details:</h3>
                <ul>
                    <li><strong>Name:</strong> ${
                      cvData.personalInfo.firstName
                    } ${cvData.personalInfo.lastName}</li>
                    <li><strong>Title:</strong> ${
                      cvData.personalInfo.title
                    }</li>
                    <li><strong>CV ID:</strong> ${cvId}</li>
                    <li><strong>Created:</strong> ${new Date().toLocaleString()}</li>
                </ul>
                
                <p>You can download your CV using the button below:</p>
                <a href="${downloadLink}" class="button">📄 Download CV (PDF)</a>
                
                <p>If the button doesn't work, you can copy and paste this link into your browser:</p>
                <p style="word-break: break-all; background-color: #e9e9e9; padding: 10px; border-radius: 3px;">
                    ${downloadLink}
                </p>
                
                <p>Thank you for using our CV Generator service!</p>
            </div>
            <div class="footer">
                <p>This is an automated message. Please do not reply to this email.</p>
            </div>
        </div>
    </body>
    </html>
  `;
};

const createCVSuccessEmailText = (
  cvData: CVData,
  cvId: number,
  downloadLink: string
) => {
  return `
CV Created Successfully!

Hello ${cvData.personalInfo.firstName} ${cvData.personalInfo.lastName}!

Your CV has been successfully created and is ready for download.

CV Details:
- Name: ${cvData.personalInfo.firstName} ${cvData.personalInfo.lastName}
- Title: ${cvData.personalInfo.title}
- CV ID: ${cvId}
- Created: ${new Date().toLocaleString()}

Download your CV: ${downloadLink}

Thank you for using our CV Generator service!

This is an automated message. Please do not reply to this email.
  `;
};

// Main email sending function
export const sendCVSuccessEmail = async (
  cvData: CVData,
  cvId: number,
  downloadLink: string
): Promise<boolean> => {
  try {
    const transporter = createTransporter();

    const mailOptions = {
      from: `"CV Generator" <${ENV.SMTP_USER}>`,
      to: cvData.personalInfo.contact.email,
      subject: "🎉 Your CV has been created successfully!",
      text: createCVSuccessEmailText(cvData, cvId, downloadLink),
      html: createCVSuccessEmailHTML(cvData, cvId, downloadLink),
    };

    const info = await transporter.sendMail(mailOptions);
    console.log("✅ Email sent successfully:", info.messageId);
    return true;
  } catch (error) {
    console.error("❌ Error sending email:", error);
    return false;
  }
};

// Test email configuration
export const testEmailConfiguration = async (): Promise<boolean> => {
  try {
    const transporter = createTransporter();
    await transporter.verify();
    console.log("✅ Email configuration is valid");
    return true;
  } catch (error) {
    console.error("❌ Email configuration error:", error);
    return false;
  }
};
