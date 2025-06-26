import { NextResponse } from "next/server";
import nodemailer from "nodemailer";

export async function POST(req: Request) {
  try {
    const {
      name,
      email,
      phone,
      qualification,
      message,
    } = await req.json();

    if (!name || !email || !phone || !qualification) {
      return NextResponse.json(
        { message: "Missing required fields" },
        { status: 400 }
      );
    }

    const emailMessage = `
      New contact form submission:

      - Name: ${name}
      - Email: ${email}
      - Phone: ${phone}
      - Qualification: ${qualification}
      - Message: ${message || "Not provided"}
    `;

    const transporter = nodemailer.createTransport({
      service: "gmail",
      auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS,
      },
    });

    await transporter.sendMail({
      from: `RKdemy Contact Form <${process.env.EMAIL_USER}>`,
      to: "yourdestination@email.com", // change this
      subject: `New Inquiry from ${name}`,
      text: emailMessage,
      html: emailMessage.replace(/\n/g, "<br>"),
    });

    return NextResponse.json(
      { message: "Message sent successfully!" },
      { status: 200 }
    );
  } catch (error: any) {
    console.error("Email Error:", error);
    return NextResponse.json(
      { message: "Failed to send email", error: error.message },
      { status: 500 }
    );
  }
}
