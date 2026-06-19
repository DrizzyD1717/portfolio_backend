import Inquiry from "../models/Inquiry.mjs";
import { Resend } from "resend";

// Initialize Resend with your API Key
const resend = new Resend(process.env.RESEND_API_KEY);

export const submitContactForm = async (req, res) => {
  try {
    const { name, email, message } = req.body;

    // 1. Basic Validation
    if (!name || !email || !message) {
      return res
        .status(400)
        .json({ error: "Please provide all required fields." });
    }

    // 2. Save to MongoDB (This works fine and acts as your permanent backup!)
    const newInquiry = await Inquiry.create({ name, email, message });

    // 3. Send Email via Resend (Bypasses the Render Port 465 block)
    const { data, error } = await resend.emails.send({
      from: "onboarding@resend.dev", // Resend's default testing address
      to: process.env.EMAIL_USER, // Sends to the email you signed up with
      subject: `New Portfolio Inquiry from ${name}`,
      text: `You have a new message from your portfolio.\n\nName: ${name}\nEmail: ${email}\nMessage:\n${message}`,
      reply_to: email, // Allows you to hit "Reply" and email the client directly
    });

    if (error) {
      console.error("Resend API Error:", error);
      return res
        .status(500)
        .json({ error: "Failed to send the email notification." });
    }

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
