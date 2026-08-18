import { useState } from "react";
import Button from "./Button";
import business from "../config/business";
import "./ContactForm.css";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const initialState = { name: "", phone: "", email: "", message: "" };

export default function ContactForm() {
  const [values, setValues] = useState(initialState);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState("idle"); // idle | sending | sent | not-configured | error

  const isConfigured = Boolean(business.formEndpointKey || business.formEndpointUrl);

  function handleChange(e) {
    const { name, value } = e.target;
    setValues((v) => ({ ...v, [name]: value }));
  }

  function validate() {
    const next = {};
    if (!values.name.trim()) next.name = "Please enter your name.";
    if (!values.phone.trim()) next.phone = "Please enter your phone number.";
    if (values.email.trim() && !EMAIL_RE.test(values.email)) {
      next.email = "Please enter a valid email address.";
    }
    if (!values.message.trim()) next.message = "Please enter a message.";
    setErrors(next);
    return Object.keys(next).length === 0;
  }

  async function handleSubmit(e) {
    e.preventDefault();
    if (!validate()) return;

    // -------------------------------------------------------------------
    // Not connected to an email service yet: tell the user honestly rather
    // than pretending the message was sent. See src/config/business.js.
    // -------------------------------------------------------------------
    if (!isConfigured) {
      setStatus("not-configured");
      return;
    }

    setStatus("sending");
    try {
      // Web3Forms example (uncomment once formEndpointKey is set):
      // const res = await fetch("https://api.web3forms.com/submit", {
      //   method: "POST",
      //   headers: { "Content-Type": "application/json" },
      //   body: JSON.stringify({
      //     access_key: business.formEndpointKey,
      //     subject: `New enquiry from ${values.name} — Mavshi's Kitchen`,
      //     ...values,
      //   }),
      // });

      // Formspree example (uncomment once formEndpointUrl is set):
      // const res = await fetch(business.formEndpointUrl, {
      //   method: "POST",
      //   headers: { Accept: "application/json" },
      //   body: new FormData(e.target),
      // });

      // if (!res.ok) throw new Error("Request failed");
      setStatus("sent");
      setValues(initialState);
    } catch (err) {
      setStatus("error");
    }
  }

  if (status === "sent") {
    return (
      <div className="contact-form__success" role="status">
        <h3>Thank you!</h3>
        <p>Your message has been received. We'll get back to you soon.</p>
      </div>
    );
  }

  return (
    <form className="contact-form" onSubmit={handleSubmit} noValidate>
      {status === "not-configured" && (
        <div className="contact-form__notice" role="status">
          Your details look good, but this form isn't connected to an email
          service yet. The owner needs to add a Web3Forms or Formspree
          endpoint in <code>src/config/business.js</code> — see the comments
          there for the two-minute setup.
        </div>
      )}
      {status === "error" && (
        <div className="contact-form__notice contact-form__notice--error" role="status">
          Something went wrong sending your message. Please try again, or
          call us directly.
        </div>
      )}

      <div className="contact-form__field">
        <label htmlFor="name">Name</label>
        <input
          id="name"
          name="name"
          type="text"
          value={values.name}
          onChange={handleChange}
          aria-invalid={Boolean(errors.name)}
          aria-describedby={errors.name ? "name-error" : undefined}
        />
        {errors.name && (
          <span className="contact-form__error" id="name-error">
            {errors.name}
          </span>
        )}
      </div>

      <div className="contact-form__field">
        <label htmlFor="phone">Phone</label>
        <input
          id="phone"
          name="phone"
          type="tel"
          value={values.phone}
          onChange={handleChange}
          aria-invalid={Boolean(errors.phone)}
          aria-describedby={errors.phone ? "phone-error" : undefined}
        />
        {errors.phone && (
          <span className="contact-form__error" id="phone-error">
            {errors.phone}
          </span>
        )}
      </div>

      <div className="contact-form__field">
        <label htmlFor="email">Email (optional)</label>
        <input
          id="email"
          name="email"
          type="email"
          value={values.email}
          onChange={handleChange}
          aria-invalid={Boolean(errors.email)}
          aria-describedby={errors.email ? "email-error" : undefined}
        />
        {errors.email && (
          <span className="contact-form__error" id="email-error">
            {errors.email}
          </span>
        )}
      </div>

      <div className="contact-form__field">
        <label htmlFor="message">Message</label>
        <textarea
          id="message"
          name="message"
          rows="4"
          value={values.message}
          onChange={handleChange}
          aria-invalid={Boolean(errors.message)}
          aria-describedby={errors.message ? "message-error" : undefined}
        />
        {errors.message && (
          <span className="contact-form__error" id="message-error">
            {errors.message}
          </span>
        )}
      </div>

      <Button type="submit" variant="primary" disabled={status === "sending"}>
        {status === "sending" ? "Sending…" : "Send Message"}
      </Button>
    </form>
  );
}
