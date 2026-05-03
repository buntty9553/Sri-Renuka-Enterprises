import { NextRequest, NextResponse } from 'next/server';
import nodemailer from 'nodemailer';

// Email transporter configuration
const transporter = nodemailer.createTransport({
  host: process.env.SMTP_HOST,
  port: parseInt(process.env.SMTP_PORT || '587'),
  secure: process.env.SMTP_SECURE === 'true', // true for 465, false for other ports
  auth: {
    user: process.env.SMTP_USER,
    pass: process.env.SMTP_PASS,
  },
});

interface ContactFormData {
  name: string;
  email: string;
  phone: string;
  message: string;
  productInterest?: string;
}

export async function POST(request: NextRequest) {
  try {
    const body: ContactFormData = await request.json();

    // Validate required fields
    if (!body.name || !body.email || !body.phone || !body.message) {
      return NextResponse.json(
        { error: 'Missing required fields' },
        { status: 400 }
      );
    }

    // Validate email format
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(body.email)) {
      return NextResponse.json(
        { error: 'Invalid email format' },
        { status: 400 }
      );
    }

    // Validate phone format
    const phoneRegex = /^\d{10}$|^\+91\d{10}$/;
    if (!phoneRegex.test(body.phone.replace(/\s/g, ''))) {
      return NextResponse.json(
        { error: 'Invalid phone number' },
        { status: 400 }
      );
    }

    // Email to admin
    const adminEmailContent = `
      <h2>New Enquiry from Sri Renuka Website</h2>
      <p><strong>Name:</strong> ${body.name}</p>
      <p><strong>Email:</strong> ${body.email}</p>
      <p><strong>Phone:</strong> ${body.phone}</p>
      <p><strong>Product Interest:</strong> ${body.productInterest || 'Not specified'}</p>
      <p><strong>Message:</strong></p>
      <p>${body.message.replace(/\n/g, '<br>')}</p>
      <hr>
      <p><small>Received at: ${new Date().toISOString()}</small></p>
    `;

    // Email to user
    const userEmailContent = `
      <h2>Thank you for your enquiry!</h2>
      <p>Dear ${body.name},</p>
      <p>We have received your enquiry and will get back to you shortly.</p>
      <p><strong>Your Details:</strong></p>
      <ul>
        <li>Name: ${body.name}</li>
        <li>Email: ${body.email}</li>
        <li>Phone: ${body.phone}</li>
        <li>Product Interest: ${body.productInterest || 'Not specified'}</li>
      </ul>
      <p>Our team at Sri Renuka Enterprises will contact you within 24 hours to discuss your requirements and provide the best solution.</p>
      <p>In the meantime, feel free to reach out to us directly:</p>
      <ul>
        <li>📞 Ch. Renuka Reddy: +91 9959196419</li>
        <li>📞 KPK Prasad: +91 8247375165</li>
        <li>💬 WhatsApp: <a href="https://wa.me/919959196419">Send Message</a></li>
      </ul>
      <p>Best regards,<br>Sri Renuka Enterprises Team</p>
    `;

    // Send emails
    await Promise.all([
      // Email to admin
      transporter.sendMail({
        from: process.env.SMTP_USER,
        to: process.env.ADMIN_EMAIL || process.env.SMTP_USER,
        subject: `New Enquiry: ${body.productInterest || 'General'} - ${body.name}`,
        html: adminEmailContent,
      }),
      // Email to user
      transporter.sendMail({
        from: process.env.SMTP_USER,
        to: body.email,
        subject: 'Thank you for your enquiry - Sri Renuka Enterprises',
        html: userEmailContent,
      }),
    ]);

    return NextResponse.json(
      {
        success: true,
        message: 'Enquiry submitted successfully',
      },
      { status: 200 }
    );
  } catch (error) {
    console.error('Contact form error:', error);
    return NextResponse.json(
      {
        error: 'Failed to process enquiry',
        details: error instanceof Error ? error.message : 'Unknown error',
      },
      { status: 500 }
    );
  }
}
