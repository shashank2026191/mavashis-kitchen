import Button from "./Button";
import "./OrderCard.css";

export default function OrderCard({ platform, title, description, href, accent }) {
  return (
    <div className={`order-card order-card--${accent}`}>
      <div className="order-card__badge">{platform}</div>
      <h3>{title}</h3>
      <p>{description}</p>
      <Button href={href} variant={accent === "accent" ? "accent" : "primary"}>
        Order on {platform}
      </Button>
    </div>
  );
}
