import React, { useState } from "react";
import "./ContactUs.css";
import { useLanguage } from "../context/LanguageContext";

interface WhatsAppCardProps {
  name: string;
  phone: string;
  message?: string;
}

function WhatsAppCard({ name, phone, message }: WhatsAppCardProps) {
  const { t } = useLanguage();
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
        {t("contact.chat")}
      </a>
    </div>
  );
}

export default function ContactUs() {
  const { t } = useLanguage();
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
    setStatus(t("contact.status"));
    setFormData({ name: "", email: "", subject: "", message: "" });
  };

  return (
    <section className="contact-whatsapp-container">
      <form onSubmit={handleSubmit} className="contact-form" noValidate>
        <h2>{t("contact.title")}</h2>

        <label htmlFor="name">{t("contact.fullName")}:</label>
        <input
          id="name"
          type="text"
          name="name"
          required
          value={formData.name}
          onChange={handleChange}
          placeholder={t("contact.fullName")}
        />

        <label htmlFor="email">{t("contact.emailAddress")}:</label>
        <input
          id="email"
          type="email"
          name="email"
          required
          value={formData.email}
          onChange={handleChange}
          placeholder="your.email@example.com"
        />

        <label htmlFor="subject">{t("contact.subject")}:</label>
        <input
          id="subject"
          type="text"
          name="subject"
          required
          value={formData.subject}
          onChange={handleChange}
          placeholder={t("contact.subject")}
        />

        <label htmlFor="message">{t("contact.message")}:</label>
        <textarea
          id="message"
          name="message"
          rows={5}
          required
          value={formData.message}
          onChange={handleChange}
          placeholder={t("contact.message")}
        />

        <button type="submit" className="contact-submit-btn">
          {t("contact.sendMessage")}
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
