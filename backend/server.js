import express from "express";
import bodyParser from "body-parser";
import cors from "cors";
import multer from "multer"; // For handling file uploads
import { PrismaClient } from "@prisma/client";
import { S3Client, PutObjectCommand } from "@aws-sdk/client-s3";
import nodemailer from "nodemailer";
import 'dotenv/config'

const prisma = new PrismaClient();
const router = express.Router();
const upload = multer(); // Configure multer to handle in-memory file uploads

const app = express();
const PORT = process.env.PORT;
const adminEmail = process.env.ADMIN_EMAIL || process.env.SMTP_FROM;

const mailTransporter = nodemailer.createTransport({
  host: process.env.SMTP_HOST,
  port: Number(process.env.SMTP_PORT || 465),
  secure: Number(process.env.SMTP_PORT || 465) === 465,
  auth: {
    user: process.env.SMTP_USER,
    pass: process.env.SMTP_PASS,
  },
});

// AWS S3 Client configured for MinIO
const s3Client = new S3Client({
  region: process.env.UPLOAD_S3_REGION,
  credentials: {
    accessKeyId: process.env.UPLOAD_ACCESS_KEY_ID,
    secretAccessKey: process.env.UPLOAD_ACCESS_KEY_SECRET,
  },
  endpoint: process.env.UPLOAD_S3_ENDPOINT,
  forcePathStyle: true, // Required for MinIO
});

// Middleware
app.use(cors());
app.use(bodyParser.json());
app.use("/api", router);

app.post("/contact", async (req, res) => {
  try {
    const { name, email, company, phone, industry, message } = req.body;

    if (!name || !email || !message) {
      return res
        .status(400)
        .json({ error: "name, email and message are required." });
    }

    if (
      !process.env.SMTP_HOST ||
      !process.env.SMTP_USER ||
      !process.env.SMTP_PASS ||
      !process.env.SMTP_FROM
    ) {
      return res.status(500).json({
        error: "SMTP configuration is missing in environment variables.",
      });
    }

    const brandColor = "#5b21b6";
    const accentColor = "#06b6d4";

    const requesterHtml = `
      <div style="font-family:Arial,sans-serif;background:#f4f7ff;padding:24px;">
        <div style="max-width:620px;margin:auto;background:#ffffff;border-radius:14px;overflow:hidden;border:1px solid #e5e7eb;">
          <div style="background:linear-gradient(135deg, ${brandColor}, ${accentColor});padding:22px;color:#ffffff;">
            <h2 style="margin:0;font-size:24px;">Thanks for contacting Variphi</h2>
            <p style="margin:8px 0 0 0;opacity:0.95;">We received your request and our team will get back to you shortly.</p>
          </div>
          <div style="padding:22px;color:#111827;">
            <p style="margin-top:0;">Hi ${name},</p>
            <p>Thanks for reaching out. Here is a quick summary of your request:</p>
            <div style="background:#f9fafb;border:1px solid #e5e7eb;border-radius:10px;padding:14px;">
              <p style="margin:0 0 8px 0;"><strong>Company:</strong> ${company || "-"}</p>
              <p style="margin:0 0 8px 0;"><strong>Phone:</strong> ${phone || "-"}</p>
              <p style="margin:0 0 8px 0;"><strong>Industry:</strong> ${industry || "-"}</p>
              <p style="margin:0;"><strong>Message:</strong> ${message}</p>
            </div>
            <p style="margin:18px 0 0 0;">Regards,<br/>Variphi Team</p>
          </div>
        </div>
      </div>
    `;

    const adminHtml = `
      <div style="font-family:Arial,sans-serif;background:#f8fafc;padding:24px;">
        <div style="max-width:700px;margin:auto;background:#ffffff;border-radius:14px;overflow:hidden;border:1px solid #e5e7eb;">
          <div style="background:linear-gradient(135deg, #0f172a, ${brandColor});padding:22px;color:#ffffff;">
            <h2 style="margin:0;font-size:22px;">New Contact Request</h2>
            <p style="margin:8px 0 0 0;opacity:0.95;">A new lead has submitted the contact form.</p>
          </div>
          <div style="padding:22px;color:#111827;">
            <table style="width:100%;border-collapse:collapse;">
              <tr><td style="padding:10px;border-bottom:1px solid #e5e7eb;"><strong>Name</strong></td><td style="padding:10px;border-bottom:1px solid #e5e7eb;">${name}</td></tr>
              <tr><td style="padding:10px;border-bottom:1px solid #e5e7eb;"><strong>Email</strong></td><td style="padding:10px;border-bottom:1px solid #e5e7eb;">${email}</td></tr>
              <tr><td style="padding:10px;border-bottom:1px solid #e5e7eb;"><strong>Company</strong></td><td style="padding:10px;border-bottom:1px solid #e5e7eb;">${company || "-"}</td></tr>
              <tr><td style="padding:10px;border-bottom:1px solid #e5e7eb;"><strong>Phone</strong></td><td style="padding:10px;border-bottom:1px solid #e5e7eb;">${phone || "-"}</td></tr>
              <tr><td style="padding:10px;border-bottom:1px solid #e5e7eb;"><strong>Industry</strong></td><td style="padding:10px;border-bottom:1px solid #e5e7eb;">${industry || "-"}</td></tr>
              <tr><td style="padding:10px;vertical-align:top;"><strong>Message</strong></td><td style="padding:10px;">${message}</td></tr>
            </table>
          </div>
        </div>
      </div>
    `;

    await Promise.all([
      mailTransporter.sendMail({
        from: process.env.SMTP_FROM,
        to: adminEmail,
        subject: `New contact request from ${name}`,
        html: adminHtml,
      }),
      mailTransporter.sendMail({
        from: process.env.SMTP_FROM,
        to: email,
        subject: "We received your request - Variphi",
        html: requesterHtml,
      }),
    ]);

    return res.status(200).json({
      message: "Contact request sent successfully.",
    });
  } catch (err) {
    console.error("Error sending contact email:", err);
    return res.status(500).json({ error: "Failed to send contact request." });
  }
});


router.post("/client", async (req, res) => {
  try {
    const {
      first_name,
      last_name,
      designation,
      company_name,
      email,
      mobile,
      revenue,
      exp,
    } = req.body;

    const createdClient = await prisma.client.create({
      data: {
        first_name,
        last_name,
        designation,
        company_name,
        email,
        mobile,
        revenue,
        experience: exp,
      },
    });

    res
      .status(200)
      .json({ message: "Client created successfully", client: createdClient });
  } catch (err) {
    console.error("Error creating client:", err);
    res.status(500).json({ error: "Failed to create client" });
  }
});

// POST /joiners - Accepts FormData with file
router.post("/joiners", upload.single("file"), async (req, res) => {
  try {
    const { file, body } = req;

    // Save file to S3
    const s3Params = {
      Bucket: process.env.UPLOAD_S3_BUCKET_NAME,
      Key: `resume/${file.originalname}`,
      Body: file.buffer,
      ContentType: file.mimetype,
      ACL: "public-read", // Optional: Set ACL permissions
    };

    //save this file to s3 through @aws/client
    const uploadCommand = new PutObjectCommand(s3Params);
    await s3Client.send(uploadCommand);

    // Get S3 URL of the uploaded file
    const s3Url = `${process.env.UPLOAD_S3_ENDPOINT}/${s3Params.Bucket}/${s3Params.Key}`;

    const { first_name, last_name, role, company_name, email, mobile, bio } =
      body;

    const createdJoiner = await prisma.joiner.create({
      data: {
        first_name,
        last_name,
        role,
        company_name,
        email,
        mobile,
        description: bio,
        resume: s3Url,
      },
    });

    // Process the file upload as needed (e.g., save to AWS S3, local storage, etc.)
    // Example: Return the file details or S3 URL
    res.status(200).json({ message: "File uploaded successfully" });
  } catch (err) {
    console.error("Error uploading file", err);
    res.status(500).json({ error: "Failed to upload file" });
  }
});

// Start server
app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
