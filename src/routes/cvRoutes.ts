import express from "express";
import { cvSchema, CVData } from "../schemas/cvSchema";
import { generatePDF } from "../utils/pdfGenerator";
import { sendCVSuccessEmail } from "../utils/emailService";
import prisma from "../config/database";
import path from "path";
import nodemailer from "nodemailer";
import { ENV, isEmailConfigured, getEnvironmentInfo } from "../config/env";

const router = express.Router();

// Serve the CV form page
router.get("/form", (req, res) => {
  res.sendFile(path.join(__dirname, "../public/cv-form.html"));
});

// Create a new CV
router.post("/create", async (req, res) => {
  try {
    console.log("Received CV data:", JSON.stringify(req.body, null, 2));

    // Validate the request body
    const validatedData = cvSchema.parse(req.body);

    const userId = 1;

    // Create CV in database
    const cv = await prisma.cV.create({
      data: {
        userId,
        title: `${validatedData.personalInfo.firstName} ${validatedData.personalInfo.lastName} - CV`,
        data: validatedData as any,
      },
    });

    // Generate PDF
    const pdfPath = await generatePDF(validatedData, cv.id);

    // Update CV with PDF path
    await prisma.cV.update({
      where: { id: cv.id },
      data: { pdfPath },
    });

    // Send success email to user (only if email is configured)
    let emailSent = false;
    if (isEmailConfigured()) {
      const downloadLink = `${req.protocol}://${req.get(
        "host"
      )}/api/cv/download/${cv.id}`;
      emailSent = await sendCVSuccessEmail(validatedData, cv.id, downloadLink);
    } else {
      console.log(
        "⚠️ Email service not configured - skipping email notification"
      );
    }

    if (emailSent) {
      console.log(
        `✅ Success email sent to ${validatedData.personalInfo.contact.email}`
      );
    } else {
      console.log(
        `❌ Failed to send email to ${validatedData.personalInfo.contact.email}`
      );
    }

    res.json({
      success: true,
      message: "CV created successfully",
      cvId: cv.id,
      pdfPath: `/api/cv/download/${cv.id}`,
      emailSent: emailSent,
    });
  } catch (error) {
    console.error("Error creating CV:", error);

    // If it's a Zod validation error, provide more details
    if (error instanceof Error && error.name === "ZodError") {
      console.error("Validation errors:", error.message);
    }

    res.status(400).json({
      success: false,
      message: "Failed to create CV",
      error: error instanceof Error ? error.message : "Unknown error",
      details: error instanceof Error ? error.stack : undefined,
    });
  }
});

// Get CV by ID
router.get("/:id", async (req, res) => {
  try {
    const cvId = parseInt(req.params.id);
    const cv = await prisma.cV.findUnique({
      where: { id: cvId },
      include: { user: true },
    });

    if (!cv) {
      return res.status(404).json({ message: "CV not found" });
    }

    res.json(cv);
  } catch (error) {
    console.error("Error fetching CV:", error);
    res.status(500).json({ message: "Internal server error" });
  }
});

// Download PDF
router.get("/download/:id", async (req, res) => {
  try {
    const cvId = parseInt(req.params.id);
    const cv = await prisma.cV.findUnique({
      where: { id: cvId },
    });

    if (!cv || !cv.pdfPath) {
      return res.status(404).json({ message: "PDF not found" });
    }

    const filePath = path.join(__dirname, "../public/pdfs", `${cvId}.pdf`);
    res.download(filePath);
  } catch (error) {
    console.error("Error downloading PDF:", error);
    res.status(500).json({ message: "Internal server error" });
  }
});

// List all CVs
router.get("/", async (req, res) => {
  try {
    const cvs = await prisma.cV.findMany({
      include: { user: true },
      orderBy: { createdAt: "desc" },
    });

    res.json(cvs);
  } catch (error) {
    console.error("Error fetching CVs:", error);
    res.status(500).json({ message: "Internal server error" });
  }
});

export default router;
