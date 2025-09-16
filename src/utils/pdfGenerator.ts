import puppeteer from "puppeteer";
import { CVData } from "../schemas/cvSchema";
import path from "path";
import fs from "fs";

export async function generatePDF(
  cvData: CVData,
  cvId: number
): Promise<string> {
  const browser = await puppeteer.launch({
    headless: true,
    args: ["--no-sandbox", "--disable-setuid-sandbox"],
  });

  try {
    const page = await browser.newPage();

    // Generate HTML content
    const htmlContent = generateHTML(cvData);

    await page.setContent(htmlContent, { waitUntil: "networkidle0" });

    // Ensure PDFs directory exists
    const pdfsDir = path.join(__dirname, "../public/pdfs");
    if (!fs.existsSync(pdfsDir)) {
      fs.mkdirSync(pdfsDir, { recursive: true });
    }

    const pdfPath = path.join(pdfsDir, `${cvId}.pdf`);

    await page.pdf({
      path: pdfPath,
      format: "A4",
      printBackground: true,
      margin: {
        top: "20mm",
        right: "20mm",
        bottom: "20mm",
        left: "20mm",
      },
    });

    return `/pdfs/${cvId}.pdf`;
  } finally {
    await browser.close();
  }
}

function generateHTML(cvData: CVData): string {
  const {
    personalInfo,
    experience,
    education,
    skills,
    languages,
    certifications,
  } = cvData;

  return `
    <!DOCTYPE html>
    <html lang="en">
    <head>
        <meta charset="UTF-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <title>CV - ${personalInfo.firstName} ${personalInfo.lastName}</title>
        <style>
            * {
                margin: 0;
                padding: 0;
                box-sizing: border-box;
            }
            
            body {
                font-family: 'Arial', sans-serif;
                line-height: 1.6;
                color: #333;
                background: white;
            }
            
            .container {
                max-width: 800px;
                margin: 0 auto;
                padding: 20px;
            }
            
            .header {
                text-align: center;
                margin-bottom: 30px;
                border-bottom: 3px solid #2c3e50;
                padding-bottom: 20px;
            }
            
            .header h1 {
                font-size: 2.5em;
                color: #2c3e50;
                margin-bottom: 10px;
            }
            
            .header h2 {
                font-size: 1.3em;
                color: #7f8c8d;
                margin-bottom: 20px;
            }
            
            .contact-info {
                display: flex;
                justify-content: center;
                flex-wrap: wrap;
                gap: 20px;
                font-size: 0.9em;
            }
            
            .contact-info span {
                color: #34495e;
            }
            
            .section {
                margin-bottom: 30px;
            }
            
            .section h3 {
                font-size: 1.4em;
                color: #2c3e50;
                border-bottom: 2px solid #3498db;
                padding-bottom: 5px;
                margin-bottom: 15px;
            }
            
            .summary {
                font-size: 1.1em;
                line-height: 1.7;
                text-align: justify;
            }
            
            .experience-item, .education-item {
                margin-bottom: 20px;
                padding-left: 20px;
                border-left: 3px solid #ecf0f1;
            }
            
            .item-header {
                display: flex;
                justify-content: space-between;
                align-items: center;
                margin-bottom: 8px;
            }
            
            .item-title {
                font-weight: bold;
                color: #2c3e50;
                font-size: 1.1em;
            }
            
            .item-company {
                color: #3498db;
                font-weight: 600;
            }
            
            .item-date {
                color: #7f8c8d;
                font-size: 0.9em;
            }
            
            .item-description {
                margin-top: 8px;
                line-height: 1.6;
            }
            
            .skills-grid {
                display: grid;
                grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
                gap: 15px;
            }
            
            .skill-item {
                display: flex;
                justify-content: space-between;
                align-items: center;
                padding: 8px 12px;
                background: #f8f9fa;
                border-radius: 5px;
            }
            
            .skill-name {
                font-weight: 600;
                color: #2c3e50;
            }
            
            .skill-level {
                color: #3498db;
                font-size: 0.9em;
            }
            
            .languages-grid, .certifications-grid {
                display: grid;
                grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
                gap: 15px;
            }
            
            .language-item, .certification-item {
                padding: 10px;
                background: #f8f9fa;
                border-radius: 5px;
                border-left: 4px solid #3498db;
            }
            
            .certification-name {
                font-weight: bold;
                color: #2c3e50;
            }
            
            .certification-issuer {
                color: #7f8c8d;
                font-size: 0.9em;
            }
            
            .certification-date {
                color: #95a5a6;
                font-size: 0.8em;
            }
        </style>
    </head>
    <body>
        <div class="container">
            <div class="header">
                <h1>${personalInfo.firstName} ${personalInfo.lastName}</h1>
                <h2>${personalInfo.title}</h2>
                <div class="contact-info">
                    <span>📧 ${personalInfo.contact.email}</span>
                    <span>📱 ${personalInfo.contact.phone}</span>
                    <span>📍 ${personalInfo.contact.city}, ${
    personalInfo.contact.country
  }</span>
                    ${
                      personalInfo.contact.linkedin
                        ? `<span>🔗 LinkedIn: ${personalInfo.contact.linkedin}</span>`
                        : ""
                    }
                    ${
                      personalInfo.contact.github
                        ? `<span>💻 GitHub: ${personalInfo.contact.github}</span>`
                        : ""
                    }
                </div>
            </div>
            
            <div class="section">
                <h3>Professional Summary</h3>
                <div class="summary">${personalInfo.summary}</div>
            </div>
            
            <div class="section">
                <h3>Professional Experience</h3>
                ${experience
                  .map(
                    (exp) => `
                    <div class="experience-item">
                        <div class="item-header">
                            <div>
                                <div class="item-title">${exp.position}</div>
                                <div class="item-company">${exp.company}</div>
                            </div>
                            <div class="item-date">
                                ${exp.startDate} - ${
                      exp.current ? "Present" : exp.endDate || "Present"
                    }
                            </div>
                        </div>
                        <div class="item-description">${exp.description}</div>
                    </div>
                `
                  )
                  .join("")}
            </div>
            
            <div class="section">
                <h3>Education</h3>
                ${education
                  .map(
                    (edu) => `
                    <div class="education-item">
                        <div class="item-header">
                            <div>
                                <div class="item-title">${edu.degree} in ${
                      edu.field
                    }</div>
                                <div class="item-company">${
                                  edu.institution
                                }</div>
                            </div>
                            <div class="item-date">
                                ${edu.startDate} - ${
                      edu.current ? "Present" : edu.endDate || "Present"
                    }
                                ${edu.gpa ? ` | GPA: ${edu.gpa}` : ""}
                            </div>
                        </div>
                    </div>
                `
                  )
                  .join("")}
            </div>
            
            <div class="section">
                <h3>Skills</h3>
                <div class="skills-grid">
                    ${skills
                      .map(
                        (skill) => `
                        <div class="skill-item">
                            <span class="skill-name">${skill.name}</span>
                            <span class="skill-level">${skill.level}</span>
                        </div>
                    `
                      )
                      .join("")}
                </div>
            </div>
            
            ${
              languages && languages.length > 0
                ? `
                <div class="section">
                    <h3>Languages</h3>
                    <div class="languages-grid">
                        ${languages
                          .map(
                            (lang) => `
                            <div class="language-item">
                                <div class="skill-name">${lang.name}</div>
                                <div class="skill-level">${lang.level}</div>
                            </div>
                        `
                          )
                          .join("")}
                    </div>
                </div>
            `
                : ""
            }
            
            ${
              certifications && certifications.length > 0
                ? `
                <div class="section">
                    <h3>Certifications</h3>
                    <div class="certifications-grid">
                        ${certifications
                          .map(
                            (cert) => `
                            <div class="certification-item">
                                <div class="certification-name">${
                                  cert.name
                                }</div>
                                <div class="certification-issuer">${
                                  cert.issuer
                                }</div>
                                <div class="certification-date">${cert.date}${
                              cert.expiryDate
                                ? ` - Expires: ${cert.expiryDate}`
                                : ""
                            }</div>
                            </div>
                        `
                          )
                          .join("")}
                    </div>
                </div>
            `
                : ""
            }
        </div>
    </body>
    </html>
  `;
}
