import { useState } from "react";
import business from "../config/business";
import "./FloatingActions.css";

export default function FloatingActions() {
  const [open, setOpen] = useState(false);

  return (
    <div className={`floating-actions${open ? " floating-actions--open" : ""}`}>
      <div className="floating-actions__menu" role="menu">
        <a
          role="menuitem"
          className="floating-actions__item floating-actions__item--call"
          href={`tel:${business.phone}`}
          aria-label="Call Mavshi's Kitchen"
        >
          <PhoneIcon />
          <span>Call</span>
        </a>
        <a
          role="menuitem"
          className="floating-actions__item floating-actions__item--whatsapp"
          href={`https://wa.me/${business.whatsapp}?text=${encodeURIComponent(
            "Hi Mavshi's Kitchen, I'd like to place an order."
          )}`}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Message on WhatsApp"
        >
          <WhatsAppIcon />
          <span>WhatsApp</span>
        </a>
        <a
          role="menuitem"
          className="floating-actions__item floating-actions__item--order"
          href={business.links.zomato}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Order online"
        >
          <BagIcon />
          <span>Order</span>
        </a>
      </div>

      <button
        type="button"
        className="floating-actions__toggle"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        aria-label={open ? "Close quick actions" : "Open quick actions"}
      >
        {open ? "×" : <BagIcon />}
      </button>
    </div>
  );
}

function PhoneIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M6.6 10.8c1.4 2.8 3.8 5.1 6.6 6.6l2.2-2.2c.3-.3.7-.4 1-.2 1.1.4 2.3.6 3.6.6.6 0 1 .4 1 1V20c0 .6-.4 1-1 1C10.6 21 3 13.4 3 4c0-.6.4-1 1-1h3.4c.6 0 1 .4 1 1 0 1.3.2 2.5.6 3.6.1.4 0 .8-.2 1L6.6 10.8z"
        fill="currentColor"
      />
    </svg>
  );
}

function WhatsAppIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M12 2a10 10 0 00-8.6 15L2 22l5.2-1.4A10 10 0 1012 2zm0 18a8 8 0 01-4.1-1.1l-.3-.2-3 .8.8-2.9-.2-.3A8 8 0 1112 20z"
        fill="currentColor"
      />
      <path
        d="M9 7.5c-.2-.5-.4-.5-.6-.5h-.5c-.2 0-.5.1-.7.3-.2.3-.9.9-.9 2.1s1 2.5 1.1 2.6c.1.2 1.9 3 4.7 4.1 2.3.9 2.8.7 3.3.7.5-.1 1.6-.7 1.9-1.3.2-.6.2-1.1.2-1.3-.1-.1-.3-.2-.5-.3l-1.9-.9c-.3-.1-.5-.1-.6.1l-.7.9c-.1.2-.3.2-.5.1-.7-.3-1.5-.8-2.2-1.5-.6-.6-1.1-1.3-1.4-1.9-.1-.2 0-.4.1-.5l.4-.5c.2-.2.2-.4.1-.6L9 7.5z"
        fill="var(--cream-soft)"
      />
    </svg>
  );
}

function BagIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M6 8h12l1 12H5L6 8z"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinejoin="round"
        fill="none"
      />
      <path d="M9 8V6a3 3 0 016 0v2" stroke="currentColor" strokeWidth="1.8" fill="none" />
    </svg>
  );
}
