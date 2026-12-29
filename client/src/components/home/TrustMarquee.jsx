import {
  FaBoxOpen,
  FaTruck,
  FaCheckCircle,
  FaBolt,
  FaStar,
  FaShieldAlt,
  FaHeadset,
} from "react-icons/fa";
import "./TrustMarquee.css";

const ITEMS = [
  { icon: FaStar, title: "4.9/5 Rating", sub: "Trusted Since 2016", color: "#f5d77a" },
  { icon: FaBoxOpen, title: "500+ Products", sub: "Hookahs, Bowls & Flavours", color: "#f5d77a" },
  { icon: FaTruck, title: "Nationwide Delivery", sub: "All Across Pakistan", color: "#60a5fa" },
  { icon: FaCheckCircle, title: "100% Authentic", sub: "Verified Original Brands", color: "#22c55e" },
  { icon: FaBolt, title: "Fast Dispatch", sub: "Karachi · Lahore · Islamabad", color: "#f59e0b" },
  { icon: FaShieldAlt, title: "Secure Packaging", sub: "Safe Fragile Protection", color: "#d4af37" },
  { icon: FaHeadset, title: "Expert Support", sub: "WhatsApp Assistance", color: "#25d366" },
];

function TrustMarquee() {
  const track = [...ITEMS, ...ITEMS];
  return (
    <section className="trust-marquee" aria-label="Store highlights">
      <div className="trust-marquee-track">
        {track.map((item, idx) => {
          const Icon = item.icon;
          return (
            <div className="trust-pill" key={`${item.title}-${idx}`}>
              <Icon className="trust-pill-icon" style={{ color: item.color }} />
              <div className="trust-pill-text">
                <strong>{item.title}</strong>
                <span>{item.sub}</span>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}

export default TrustMarquee;
