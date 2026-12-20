import { useState } from "react";
import { useAuth } from "../context/AuthContext";
import { useReports } from "../context/ReportContext";

export default function Profile() {
  const { user, updateProfile } = useAuth();
  const { reports, claims } = useReports();
  const [editing, setEditing] = useState(false);
  const [form, setForm] = useState({
    name: user?.name || user?.username || "",
    email: user?.email || "",
    phone: user?.phone || "",
    location: user?.location || "",
    about: user?.about || ""
  });

  const myReports = reports.filter((report) => report.ownerUsername === user?.username);
  const resolved = myReports.filter((report) => report.resolved).length;
  const claimCount =
    claims.filter((claim) => claim.username === user?.username).length +
    reports.filter((report) =>
      report.claims?.some((claim) => claim.username === user?.username)
    ).length;
  const initial = (form.name || "U").charAt(0).toUpperCase();

  function saveProfile(event) {
    event.preventDefault();
    updateProfile(form);
    setEditing(false);
  }

  return (
    <main className="profile-page">
      <h1>Profile</h1>

      <section className="profile-header-card">
        <div className="profile-avatar">{initial}</div>
        <div>
          <h2>{form.name || "User"}</h2>
          <p>Member since {user?.memberSince || "20 Dec 2026"}</p>
        </div>
      </section>

      <div className="profile-summary">
        <div><strong>{myReports.length}</strong><span>Reports</span></div>
        <div><strong>{resolved}</strong><span>Resolved</span></div>
        <div><strong>{claimCount}</strong><span>Claims made</span></div>
      </div>

      <section className="profile-details-card">
        {editing ? (
          <form className="profile-edit-form" onSubmit={saveProfile}>
            <label>Name<input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} required /></label>
            <label>Email<input type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} /></label>
            <label>Phone<input value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} /></label>
            <label>Location<input value={form.location} onChange={(e) => setForm({ ...form, location: e.target.value })} /></label>
            <label>About<textarea value={form.about} onChange={(e) => setForm({ ...form, about: e.target.value })} /></label>
            <div className="profile-actions">
              <button type="submit">Save profile</button>
              <button type="button" className="cancel-button" onClick={() => setEditing(false)}>Cancel</button>
            </div>
          </form>
        ) : (
          <>
            <dl className="profile-fields">
              <dt>Name</dt><dd>{form.name || "—"}</dd>
              <dt>Email</dt><dd>{form.email || "—"}</dd>
              <dt>Phone</dt><dd>{form.phone || "—"}</dd>
              <dt>Location</dt><dd>{form.location || "—"}</dd>
              <dt>About</dt><dd>{form.about || "—"}</dd>
            </dl>
            <button className="edit-profile-button" type="button" onClick={() => setEditing(true)}>Edit profile</button>
          </>
        )}
      </section>
    </main>
  );
}
