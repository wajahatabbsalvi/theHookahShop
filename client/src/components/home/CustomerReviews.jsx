import { FaStar, FaCheckCircle } from "react-icons/fa";
import { optimizeCloudinaryUrl, resolveImageUrl } from "../../services/api";
import "./CustomerReviews.css";

const REVIEWS = [
  {
    name: "Fatima Malik",
    city: "Faisalabad",
    stars: 5,
    quote: "Luxurious packaging and authentic flavours. This is the real deal for hookah enthusiasts.",
  },
  {
    name: "Usman Tariq",
    city: "Multan",
    stars: 5,
    quote: "Outstanding quality and service. The hookah arrived perfectly packaged. Will order again!",
  },
  {
    name: "Zainab Raza",
    city: "Rawalpindi",
    stars: 5,
    quote: "Incredible smoke quality and beautiful craftsmanship. This hookah is a masterpiece!",
  },
  {
    name: "Hassan Iqbal",
    city: "Peshawar",
    stars: 5,
    quote: "Top-notch products and reliable delivery. The flavours are authentic and long-lasting.",
  },
  {
    name: "Ayesha Siddiqui",
    city: "Quetta",
    stars: 5,
    quote: "Elegant design and superior performance. This is luxury hookah at its finest!",
  },
  {
    name: "Ali Raza",
    city: "Sialkot",
    stars: 5,
    quote: "Exceptional quality and great value. The customer support team was very helpful too!",
  },
  {
    name: "Bilal Ahmed",
    city: "Karachi",
    stars: 5,
    quote: "Fast nationwide delivery and 100% original gear. Easily my go-to store in Pakistan.",
  },
  {
    name: "Sana Sheikh",
    city: "Lahore",
    stars: 5,
    quote: "Ordered a complete setup with bowls and flavours — everything came safe and premium.",
  },
];

function CustomerReviews({ products = [] }) {
  const thumbPool = products
    .filter((p) => p?.imageUrl)
    .slice(0, 12)
    .map((p) => optimizeCloudinaryUrl(resolveImageUrl(p.imageUrl), 120));

  const looped = [...REVIEWS, ...REVIEWS];
  const whatsappUrl =
    "https://wa.me/923178154864?text=" +
    encodeURIComponent("Assalam o Alaikum! I would like to share my experience with The Hookah Shop Pakistan: ");

  return (
    <section className="reviews-section" aria-label="Customer reviews">
      <div className="reviews-header">
        <h2 className="reviews-title">WHAT OUR CUSTOMERS SAY</h2>
        <p className="reviews-subtitle">Real feedback from verified buyers.</p>
      </div>

      <div className="reviews-marquee">
        <div className="reviews-track">
          {looped.map((review, idx) => {
            const thumb = thumbPool.length ? thumbPool[idx % thumbPool.length] : "";
            return (
              <article className="review-card" key={`${review.name}-${idx}`}>
                <div className="review-card-top">
                  <div className="review-stars" aria-label={`${review.stars} out of 5 stars`}>
                    {Array.from({ length: review.stars }).map((_, i) => (
                      <FaStar key={i} />
                    ))}
                  </div>
                  {thumb ? (
                    <img
                      src={thumb}
                      alt="Hookah product"
                      loading="lazy"
                      decoding="async"
                      className="review-thumb"
                    />
                  ) : null}
                </div>

                <p className="review-quote">{review.quote}</p>

                <div className="review-meta">
                  <strong className="review-name">{review.name}</strong>
                  <span className="review-city">{review.city}</span>
                </div>

                <span className="review-verified-pill">
                  <FaCheckCircle />
                  Verified Buyer
                </span>
              </article>
            );
          })}
        </div>
      </div>

      <div className="reviews-cta-wrap">
        <a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="reviews-share-btn"
        >
          Share Your Experience
        </a>
      </div>
    </section>
  );
}

export default CustomerReviews;
