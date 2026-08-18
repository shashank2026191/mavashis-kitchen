import OrderCard from "../components/OrderCard";
import Button from "../components/Button";
import business from "../config/business";
import usePageMeta from "../hooks/usePageMeta";
import "./OrderOnline.css";

export default function OrderOnline() {
  usePageMeta(
    "Order Online | Mavshi's Kitchen — Zomato & Swiggy, Panvel",
    "Order Mavshi's Kitchen's homemade Kokani thalis and seafood online via Zomato or Swiggy, or call ahead for pickup in Panvel, Navi Mumbai."
  );

  return (
    <div className="section order-page">
      <div className="container">
        <div className="section-head">
          <span className="eyebrow">Order Online</span>
          <h1>Order Your Favourite Food</h1>
          <p>Choose your platform, or call us directly to order ahead.</p>
        </div>

        <div className="grid grid-2 order-page__platforms">
          <OrderCard
            platform="Zomato"
            accent="primary"
            title="Order Mavshi's Kitchen on Zomato"
            description="Browse the full menu and pay online — delivered straight to your door."
            href={business.links.zomato}
          />
          <OrderCard
            platform="Swiggy"
            accent="accent"
            title="Order Mavshi's Kitchen on Swiggy"
            description="Quick ordering with live tracking, right from the Swiggy app."
            href={business.links.swiggy}
          />
        </div>

        <div className="order-page__row">
          <div className="order-page__panel">
            <h3>Call to Order</h3>
            <p>Prefer to order ahead by phone? We're happy to take your order directly.</p>
            <Button href={`tel:${business.phone}`} variant="primary">
              Call Now — {business.phoneDisplay}
            </Button>
          </div>

          <div className="order-page__panel">
            <h3>Pickup / Visit Us</h3>
            <p>Skip the wait — order ahead and pick up fresh from {business.address.short}.</p>
            <Button href={business.links.googleMaps} variant="secondary">
              Get Directions
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
