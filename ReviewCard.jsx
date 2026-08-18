import "./ReviewCard.css";

export default function ReviewCard({ review }) {
  return (
    <figure className="review-card">
      <div className="review-card__stars" aria-label={`${review.rating} out of 5 stars`}>
        {"★".repeat(review.rating)}
        <span className="review-card__stars-empty">{"★".repeat(5 - review.rating)}</span>
      </div>
      <blockquote>“{review.text}”</blockquote>
      <figcaption>— {review.name}</figcaption>
    </figure>
  );
}
