import dotenv from "dotenv";
import path from "path";

// Load environment variables from the root directory
dotenv.config({ path: path.resolve(process.cwd(), '.env') });

// Debug: Log the current working directory and if .env file exists
console.log('Current working directory:', process.cwd());
console.log('Looking for .env file at:', path.resolve(process.cwd(), '.env'));
console.log('SMTP_USER from process.env:', process.env.SMTP_USER);
console.log('SMTP_PASS defined:', !!process.env.SMTP_PASS);

// Environment variable validation and defaults
export const ENV = {
  // Server configuration
  PORT: process.env.PORT || "3000",
  NODE_ENV: process.env.NODE_ENV || "development",
  
  // Database configuration
  DATABASE_URL: process.env.DATABASE_URL || "",
  
  // SMTP Email configuration
  SMTP_HOST: process.env.SMTP_HOST || "smtp.gmail.com",
  SMTP_PORT: parseInt(process.env.SMTP_PORT || "587"),
  SMTP_USER: process.env.SMTP_USER || "",
  SMTP_PASS: process.env.SMTP_PASS || "",
  
  // Application URLs
  BASE_URL: process.env.BASE_URL || "http://localhost:3000",
} as const;

// Validation function to check required environment variables
export const validateEnvironment = (): { isValid: boolean; missingVars: string[] } => {
  const requiredVars = [
    { key: "SMTP_USER", value: ENV.SMTP_USER },
    { key: "SMTP_PASS", value: ENV.SMTP_PASS },
  ];
  
  const missingVars = requiredVars
    .filter(({ value }) => !value || value.trim() === "")
    .map(({ key }) => key);
  
  return {
    isValid: missingVars.length === 0,
    missingVars,
  };
};

// Check if email service is configured
export const isEmailConfigured = (): boolean => {
  return !!(ENV.SMTP_USER && ENV.SMTP_PASS && ENV.SMTP_USER.trim() && ENV.SMTP_PASS.trim());
};

// Get environment info for debugging
export const getEnvironmentInfo = () => {
  const validation = validateEnvironment();
  return {
    nodeEnv: ENV.NODE_ENV,
    port: ENV.PORT,
    baseUrl: ENV.BASE_URL,
    smtpHost: ENV.SMTP_HOST,
    smtpPort: ENV.SMTP_PORT,
    smtpUserConfigured: !!ENV.SMTP_USER,
    emailConfigured: isEmailConfigured(),
    validation,
  };
};
