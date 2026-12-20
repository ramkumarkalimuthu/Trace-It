import { useEffect, useState } from "react";
import { Link, useLocation, useNavigate, useParams } from "react-router-dom";
import { useReports } from "../context/ReportContext";
import { useAuth } from "../context/AuthContext";
import ItemImage from "../components/ItemImage";

export default function ItemDetails() {
  const { id } = useParams();
  const location = useLocation();
  const navigate = useNavigate();
  const { user } = useAuth();
  const { reports, claims, submitClaim } = useReports();
  const [apiItem, setApiItem] = useState(null);
  const [proof, setProof] = useState("");
  const [contact, setContact] = useState("");

  useEffect(() => {
    if (!id?.startsWith("api-")) return;

    const productId = id.replace("api-", "");
    fetch(`https://dummyjson.com/products/${productId}`)
      .then((response) => response.json())
      .then((product) => {
        setApiItem({
          id,
          title: product.title,
          type: Number(product.id) % 2 === 0 ? "Lost" : "Found",
          category: product.category || "Other",
          location: "Metro Mall Food Court",
          description: product.description,
          image: product.thumbnail,
          date: "20 Dec 2026",
          reportedBy: "Priya S.",
          reportedOn: "20 Dec 2026",
          resolved: false,
          isApiItem: true
        });
      })
      .catch(() => setApiItem(null));
  }, [id]);

  const item =
    location.state?.item ||
    reports.find((report) => report.id === id) ||
    apiItem;

  const submitted = Boolean(
    item &&
    user &&
    claims.some(
      (claim) => claim.itemId === item.id && claim.username === user.username
    )
  );

  function handleClaimSubmit(event) {
    event.preventDefault();

    if (!user) {
      navigate("/login", {
        replace: true,
        state: { from: location.pathname }
      });
      return;
    }

    if (!proof.trim()) return;

    submitClaim({
      itemId: item.id,
      itemTitle: item.title,
      item,
      username: user.username,
      proof: proof.trim(),
      contact: contact.trim()
    });
  }

  if (!item) {
    if (id?.startsWith("api-")) {
      return (
        <main className="detail-container">
          <Link className="back-link" to="/">&larr; Back</Link>
          <p>Loading item...</p>
        </main>
      );
    }

    return (
      <main className="detail-container">
        <Link className="back-link" to="/">&larr; Back</Link>
        <p>Item not found.</p>
      </main>
    );
  }

  return (
    <main className="detail-container">
      <Link className="back-link" to="/">&larr; Back</Link>
      <section className="detail-card">
        <div className="detail-image-panel">
          <ItemImage src={item.image} alt={item.title} />
        </div>
        <div className="detail-content">
          <div className="detail-badges">
            <span className={item.type === "Lost" ? "lost-badge" : "found-badge"}>
              {item.type.toUpperCase()}
            </span>
            <span className="status-badge">OPEN</span>
            <span className="category-badge">{item.category || "Other"}</span>
          </div>

          <h1>{item.title}</h1>

          <dl className="detail-info">
            <dt>Location</dt>
            <dd><span className="pin-icon"></span>{item.location}</dd>
            <dt>Date found</dt>
            <dd><span className="calendar-icon"></span>{item.date || "20 Dec 2026"}</dd>
            <dt>Reported by</dt>
            <dd><span className="person-icon"></span>{item.reportedBy || "Meena L."}</dd>
            <dt>Reported on</dt>
            <dd>{item.date || "20 Dec 2026"}</dd>
          </dl>

          <h2>Description</h2>
          <p className="detail-description">{item.description}</p>
        </div>
      </section>

      {item.type === "Found" && (
        <section className="claim-card">
          <h2>Is this yours?</h2>
          <p>Prove it's yours</p>

          {submitted ? (
            <div className="claim-submitted-message">
              Claim submitted successfully.
            </div>
          ) : (
            <form onSubmit={handleClaimSubmit}>
              <label className="claim-field">
                <textarea
                  value={proof}
                  onChange={(event) => setProof(event.target.value)}
                  placeholder="Describe details only the owner would know (contents, marks, where you lost it)..."
                  required
                />
              </label>

              <label className="claim-field">
                <span>Contact phone / email</span>
                <input
                  value={contact}
                  onChange={(event) => setContact(event.target.value)}
                  placeholder="How can the finder reach you?"
                />
              </label>

              <button className="claim-submit-button" type="submit">
                Submit claim request
              </button>
            </form>
          )}
        </section>
      )}
    </main>
  );
}
