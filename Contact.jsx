import Button from "../components/Button";
import ContactForm from "../components/ContactForm";
import business from "../config/business";
import usePageMeta from "../hooks/usePageMeta";
import "./Contact.css";

export default function Contact() {
  usePageMeta(
    "Contact | Mavshi's Kitchen — Panvel, Navi Mumbai",
    "Get in touch with Mavshi's Kitchen in Panvel, Navi Mumbai — phone, location, opening hours, and a contact form."
  );

  return (
    <div className="section contact-page">
      <div className="container">
        <div className="section-head">
          <span className="eyebrow">Contact</span>
          <h1>Get In Touch</h1>
          <p>We'd love to hear from you — for orders, feedback, or anything else.</p>
        </div>

        <div className="contact-page__grid">
          <div className="contact-page__details">
            <h2>{business.name}</h2>
            <dl>
              <div>
                <dt>Location</dt>
                <dd>{business.address.line2}</dd>
              </div>
              <div>
                <dt>Phone</dt>
                <dd>
                  <a href={`tel:${business.phone}`}>{business.phoneDisplay}</a>
                </dd>
              </div>
              <div>
                <dt>Opening Hours</dt>
                {business.hours.map((h) => (
                  <dd key={h.day}>
                    {h.day}: {h.time}
                  </dd>
                ))}
              </div>
              <div>
                <dt>Email</dt>
                <dd>
                  <a href={`mailto:${business.email}`}>{business.email}</a>
                  {business.email === "hello@example.com" && (
                    <span className="contact-page__placeholder-tag"> (placeholder — update in config)</span>
                  )}
                </dd>
              </div>
            </dl>

            <div className="contact-page__actions">
              <Button href={business.links.googleMaps} variant="primary">
                Google Maps
              </Button>
              <Button href={business.links.zomato} variant="secondary">
                Zomato
              </Button>
              <Button href={business.links.swiggy} variant="secondary">
                Swiggy
              </Button>
            </div>
          </div>

          <div>
            <h2 className="contact-page__form-heading">Send Us a Message</h2>
            <ContactForm />
          </div>
        </div>
      </div>
    </div>
  );
}
