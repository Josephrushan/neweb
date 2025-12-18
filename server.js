
import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';
import nodemailer from 'nodemailer';
import dotenv from 'dotenv';
import cors from 'cors';

// Load environment variables
dotenv.config();

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(express.json());

// API Routes
app.post('/api/contact', async (req, res) => {
  const { name, email, details, budget } = req.body;

  // Basic Validation
  if (!name || !email || !details) {
    return res.status(400).json({ error: 'Missing required fields' });
  }

  try {
    // Configure Email Transporter
    // Note: Ensure your environment variables EMAIL_USER and EMAIL_PASS are set correctly
    const transporter = nodemailer.createTransport({
      service: 'gmail', 
      auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS
      }
    });

    const mailOptions = {
      from: process.env.EMAIL_USER,
      to: 'info@visualmotion.co.za', // Destination email as requested
      replyTo: email,
      subject: `New Project Inquiry from ${name}`,
      text: `
        Name: ${name}
        Email: ${email}
        Budget: ${budget}
        
        Project Details:
        ${details}
      `
    };

    await transporter.sendMail(mailOptions);
    res.status(200).json({ message: 'Email sent successfully' });
  } catch (error) {
    console.error('Email Error:', error);
    res.status(500).json({ error: 'Failed to send email' });
  }
});

// Serve Static Files (Production)
// This serves the built React files from the 'dist' folder
app.use(express.static(path.join(__dirname, 'dist')));

// Fallback for SPA Routing (React Router)
app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, 'dist', 'index.html'));
});

app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
