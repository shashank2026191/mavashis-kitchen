import "./FoodCard.css";

export default function FoodCard({ dish }) {
  return (
    <article className="food-card">
      <div className="food-card__image-wrap">
        <img src={dish.image} alt={dish.name} loading="lazy" width="800" height="600" />
      </div>
      <div className="food-card__body">
        {dish.badge && <span className="food-card__badge">{dish.badge}</span>}
        <div className="food-card__top">
          <h3>{dish.name}</h3>
          <span className="food-card__price">₹{dish.price}</span>
        </div>
        <p>{dish.description}</p>
      </div>
    </article>
  );
}
