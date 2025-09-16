import { z } from "zod";

// Experience schema
export const experienceSchema = z.object({
  company: z.string().min(1, "Company name is required"),
  position: z.string().min(1, "Position is required"),
  startDate: z.string().min(1, "Start date is required"),
  endDate: z.string().optional(),
  current: z.boolean().default(false),
  description: z.string().min(1, "Description is required"),
});

// Education schema
export const educationSchema = z.object({
  institution: z.string().min(1, "Institution name is required"),
  degree: z.string().min(1, "Degree is required"),
  field: z.string().min(1, "Field of study is required"),
  startDate: z.string().min(1, "Start date is required"),
  endDate: z.string().optional(),
  current: z.boolean().default(false),
  gpa: z.string().optional(),
});

// Skill schema
export const skillSchema = z.object({
  name: z.string().min(1, "Skill name is required"),
  level: z.enum(["Beginner", "Intermediate", "Advanced", "Expert"]),
});

// Contact schema
export const contactSchema = z.object({
  email: z.string().email("Invalid email address"),
  phone: z.string().min(1, "Phone number is required"),
  address: z.string().min(1, "Address is required"),
  city: z.string().min(1, "City is required"),
  country: z.string().min(1, "Country is required"),
  linkedin: z.string().url("Invalid LinkedIn URL").optional(),
  github: z.string().url("Invalid GitHub URL").optional(),
  website: z.string().url("Invalid website URL").optional(),
});

// Main CV schema
export const cvSchema = z.object({
  personalInfo: z.object({
    firstName: z.string().min(1, "First name is required"),
    lastName: z.string().min(1, "Last name is required"),
    title: z.string().min(1, "Professional title is required"),
    summary: z.string().min(50, "Summary must be at least 50 characters"),
    contact: contactSchema,
  }),
  experience: z
    .array(experienceSchema)
    .min(1, "At least one experience is required"),
  education: z
    .array(educationSchema)
    .min(1, "At least one education entry is required"),
  skills: z.array(skillSchema).min(1, "At least one skill is required"),
  languages: z
    .array(
      z.object({
        name: z.string().min(1, "Language name is required"),
        level: z.enum(["Basic", "Intermediate", "Advanced", "Native"]),
      })
    )
    .optional(),
  certifications: z
    .array(
      z.object({
        name: z.string().min(1, "Certification name is required"),
        issuer: z.string().min(1, "Issuer is required"),
        date: z.string().min(1, "Date is required"),
        expiryDate: z.string().optional(),
      })
    )
    .optional(),
});

export type CVData = z.infer<typeof cvSchema>;
export type Experience = z.infer<typeof experienceSchema>;
export type Education = z.infer<typeof educationSchema>;
export type Skill = z.infer<typeof skillSchema>;
export type Contact = z.infer<typeof contactSchema>;
