import { Link } from "react-router-dom";
import ItemImage from "./ItemImage";

function ItemCard({ item }) {
  return (
    <Link
      className="item-card"
      to={`/items/${encodeURIComponent(item.id)}`}
      state={{ item }}
    >
      <ItemImage src={item.image} alt={item.title} />

      <div className="item-card-body">
        <div className="item-card-badges">
          <span className={item.type === "Lost" ? "lost-badge" : "found-badge"}>
            {item.type.toUpperCase()}
          </span>
          <span className="category-badge">{item.category || "Other"}</span>
        </div>

        <h3 title={item.title}>{item.title}</h3>

        <p className="item-meta">
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 21s7-6.1 7-12A7 7 0 1 0 5 9c0 5.9 7 12 7 12Z" /><circle cx="12" cy="9" r="2.5" /></svg>
          <span>{item.location}</span>
        </p>
        <p className="item-meta">
          <svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="5" width="18" height="16" rx="2" /><path d="M16 3v4M8 3v4M3 10h18" /></svg>
          <span>{item.date || "20 Dec 2026"}</span>
        </p>
      </div>
    </Link>
  );
}

export default ItemCard;