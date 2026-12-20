import { useReports } from "../context/ReportContext";
import { useAuth } from "../context/AuthContext";
import ItemImage from "../components/ItemImage";
import { Link } from "react-router-dom";
import { useState } from "react";

function MyReports() {
  const { reports, claims } = useReports();
  const { user } = useAuth();
  const [activeTab, setActiveTab] = useState("reports");

  const myReports = reports.filter(
    (report) => report.ownerUsername === user.username
  );

  const myClaims = claims.filter((claim) => claim.username === user.username);

  const openReports = myReports.filter((report) => !report.resolved);
  const resolvedReports = myReports.filter((report) => report.resolved);
  const pendingClaims = myClaims;

  return (
    <main className="my-reports-page">
      <div className="my-reports-header">
        <h1>My Reports</h1>
        <Link className="new-report-button" to="/report"><span>+</span> New report</Link>
      </div>

      <div className="summary-grid">
        <div className="summary-card"><strong>{myReports.length}</strong><span>Reports</span></div>
        <div className="summary-card"><strong>{openReports.length}</strong><span>Open</span></div>
        <div className="summary-card"><strong>{resolvedReports.length}</strong><span>Resolved</span></div>
        <div className="summary-card"><strong>{pendingClaims.length}</strong><span>Pending claims</span></div>
      </div>

      <div className="reports-tabs" role="tablist">
        <button
          className={activeTab === "reports" ? "active" : ""}
          onClick={() => setActiveTab("reports")}
          type="button"
        >
          My reports ({myReports.length})
        </button>
        <button
          className={activeTab === "claims" ? "active" : ""}
          onClick={() => setActiveTab("claims")}
          type="button"
        >
          My claims ({myClaims.length})
        </button>
      </div>

      {activeTab === "reports" && (
        myReports.length > 0 ? (
          <div className="my-report-grid">
            {myReports.map((report) => (
              <Link className="item-card" key={report.id} to={`/items/${report.id}`} state={{ item: report }}>
                <ItemImage src={report.image} alt={report.title} />
                <div className="item-card-body">
                  <div className="item-card-badges">
                    <span className={report.type === "Lost" ? "lost-badge" : "found-badge"}>{report.type.toUpperCase()}</span>
                    <span className="category-badge">{report.category}</span>
                  </div>
                  <h3>{report.title}</h3>
                  <p className="item-meta"><span>{report.location}</span></p>
                </div>
              </Link>
            ))}
          </div>
        ) : (
          <section className="empty-state">
            <div className="empty-icon" aria-hidden="true">
              <span>▧</span><span className="empty-pencil">✎</span>
            </div>
            <h2>You haven't reported anything yet</h2>
            <p>Lost or found something? Create your first report.</p>
            <Link className="empty-action" to="/report">Report an item</Link>
          </section>
        )
      )}

      {activeTab === "claims" && (
        myClaims.length > 0 ? (
          <div className="my-report-grid">
            {myClaims.map((claim) => (
              <Link
                className="item-card"
                key={`${claim.itemId}-${claim.username}`}
                to={`/items/${claim.itemId}`}
                state={{ item: claim.item }}
              >
                <ItemImage src={claim.item?.image} alt={claim.itemTitle} />
                <div className="item-card-body">
                  <h3>{claim.itemTitle}</h3>
                  <p className="claim-success">Claim submitted successfully</p>
                </div>
              </Link>
            ))}
          </div>
        ) : (
          <section className="empty-state">
            <h2>No claim requests yet</h2>
            <p>Claims you submit on found items will appear here.</p>
          </section>
        )
      )}

      <footer className="page-footer">TraceIt · The Lost & Found Network</footer>
    </main>
  );
}

export default MyReports;