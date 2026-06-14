import Inquiry from "../models/Inquiry.mjs";
import nodemailer from "nodemailer";

export const submitContactForm = async (req, res) => {
  try {
    const { name, email, message } = req.body;

    // 1. Basic Validation
    if (!name || !email || !message) {
      return res
        .status(400)
        .json({ error: "Please provide all required fields." });
    }

    // 2. Save to MongoDB
    const newInquiry = await Inquiry.create({ name, email, message });

    // 3. Configure Nodemailer
    const transporter = nodemailer.createTransport({
      service: "gmail",
      auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS,
      },
    });

    const mailOptions = {
      from: process.env.EMAIL_USER,
      to: process.env.EMAIL_USER, // Sends the email to yourself
      subject: `New Portfolio Inquiry from ${name}`,
      text: `You have a new message from your portfolio.\n\nName: ${name}\nEmail: ${email}\nMessage:\n${message}`,
    };

    // Send the email
    await transporter.sendMail(mailOptions);

    // 4. Send Success Response to Frontend
    res
      .status(201)
      .json({ success: true, message: "Message saved and sent successfully!" });
  } catch (error) {
    console.error("Contact Form Error:", error);
    res
      .status(500)
      .json({ error: "An error occurred while processing your request." });
  }
};
