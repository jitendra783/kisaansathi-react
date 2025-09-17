import React, { useState } from "react";
import "./ContactUs.css";

interface WhatsAppCardProps {
  name: string;
  phone: string;
  message?: string;
}

function WhatsAppCard({ name, phone, message }: WhatsAppCardProps) {
  const encodedMessage = encodeURIComponent(message || "Hello, I would like to contact you.");
  const whatsappLink = `https://wa.me/${phone.replace(/\D/g, "")}?text=${encodedMessage}`;

  return (
    <div className="whatsapp-card">
      <h3>{name}</h3>
      <p>WhatsApp: {phone}</p>
      <a
        href={whatsappLink}
        target="_blank"
        rel="noopener noreferrer"
        className="whatsapp-button"
      >
        Chat on WhatsApp
      </a>
    </div>
  );
}

export default function ContactUs() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [status, setStatus] = useState<string | null>(null);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    // TODO: Replace with real API integration
    console.log("Form submitted:", formData);
    setStatus("Thank you for contacting us! We will get back to you shortly.");
    setFormData({ name: "", email: "", subject: "", message: "" });
  };

  return (
    <section className="contact-whatsapp-container">
      <form onSubmit={handleSubmit} className="contact-form" noValidate>
        <h2>Contact Us</h2>

        <label htmlFor="name">Full Name:</label>
        <input
          id="name"
          type="text"
          name="name"
          required
          value={formData.name}
          onChange={handleChange}
          placeholder="Your full name"
        />

        <label htmlFor="email">Email Address:</label>
        <input
          id="email"
          type="email"
          name="email"
          required
          value={formData.email}
          onChange={handleChange}
          placeholder="your.email@example.com"
        />

        <label htmlFor="subject">Subject:</label>
        <input
          id="subject"
          type="text"
          name="subject"
          required
          value={formData.subject}
          onChange={handleChange}
          placeholder="Subject of your message"
        />

        <label htmlFor="message">Message:</label>
        <textarea
          id="message"
          name="message"
          rows={5}
          required
          value={formData.message}
          onChange={handleChange}
          placeholder="Write your message here"
        />

        <button type="submit" className="contact-submit-btn">
          Send Message
        </button>

        {status && <p className="contact-status">{status}</p>}
      </form>

      <WhatsAppCard
        name="Kisan Sathi Support"
        phone="+917225902783"
        message="Hello, I need help with Kisaan Sathi."
      />
    </section>
  );
}
