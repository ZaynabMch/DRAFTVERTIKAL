import { useEffect, useState } from "react";
import { Link, useLocation, useOutletContext } from "react-router-dom";

export default function ChangesList() {
  const { search } = useOutletContext();
  const [changes, setChanges] = useState([]);

  const location = useLocation();
  const [showToast, setShowToast] = useState(false);
  const [highlightNew, setHighlightNew] = useState(false);

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString("da-DK", {
      day: "2-digit",
      month: "short",
      year: "numeric"
    });
  };

  useEffect(() => {
    fetch("http://localhost:3000/changes")
      .then(res => res.json())
      .then(data => setChanges(data))
      .catch(err => console.error(err));
  }, []);

  const filteredChanges = changes.filter((change) => {
    const searchLower = search.toLowerCase();
  
    const idMatch = change.aendringsID
      ?.toString()
      .includes(search);
  
    const navnMatch = change.navn
      ?.toLowerCase()
      .includes(searchLower);
  
    return idMatch || navnMatch;
  });

  // TOAST + HIGHLIGHT
  useEffect(() => {
    if (location.state?.showSuccess) {
      setShowToast(true);
      setHighlightNew(true);

      setTimeout(() => {
        setShowToast(false);
        setHighlightNew(false);
      }, 15000);

      window.history.replaceState({}, document.title);
    }
  }, [location.state]);

  return (
    <div>

      {/* TOAST */}
      <div className={`toast-success ${showToast ? "show" : ""}`}>
        ✔ Ændring oprettet
      </div>

      {/* HEADER */}
      <div style={{ marginBottom: "24px" }}>
        <h1 style={{ marginBottom: "4px", fontSize: "28px" }}>Ændringer</h1>
        <p style={{ color: "#6b7280", fontSize: "15px" }}>
          Se alle ændringer på tværs af hospitaler og afdelinger
        </p>
      </div>

      {/* ACTION BAR */}
      <div style={{
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        marginBottom: "16px"
      }}>
        <Link to="/create">
          <button
            className="primary-btn"
            style={{
              background: "#2563eb",
              color: "white",
              border: "none",
              padding: "16px 26px",
              borderRadius: "10px",
              fontSize: "16px",
              fontWeight: "600",
              cursor: "pointer"
            }}
          >
            Opret ændring
          </button>
        </Link>
      </div>

      {/* CARD */}
      <div style={{
        background: "white",
        borderRadius: "12px",
        border: "1px solid #e5e7eb",
        overflow: "hidden"
      }}>

        {/* HEADER ROW */}
        <div
          className="table-header"
          style={{
            display: "grid",
            gridTemplateColumns: "2fr 1fr 1fr 1fr 1fr",
            padding: "14px 20px",
            color: "#6b7280",
            borderBottom: "1px solid #e5e7eb"
          }}
        >
          <div>Ændring</div>
          <div>ID</div>
          <div>Sidst opdateret</div>
          <div>Status</div>
          <div></div>
        </div>

        {/* DATA */}
        {filteredChanges.map((change, index) => {
          const status = change.status?.toLowerCase().trim();

          let bg = "#d1fae5";
          let color = "#065f46";

          if (status === "kræver opmærksomhed") {
            bg = "#fee2e2";
            color = "#991b1b";
          }

          if (status === "under evaluering") {
            bg = "#fef3c7";
            color = "#92400e";
          }

          return (
            <div
              key={change.aendringsID}
              className={`change-row table-row ${
                index === 0 && highlightNew ? "new-change-highlight" : ""
              }`}
              style={{
                display: "grid",
                gridTemplateColumns: "2fr 1fr 1fr 1fr 1fr",
                padding: "20px",
                alignItems: "center",
                borderBottom: "1px solid #f3f4f6"
              }}
            >
              <div className="change-title">
                {change.navn}
              </div>

              <div style={{ color: "#6b7280" }}>
                ÆN-{String(change.aendringsID).padStart(4, "0")}
              </div>

              <div style={{ color: "#6b7280" }}>
                {formatDate(change.sidst_opdateret)}
              </div>

              <div>
                <span
                  className="status-badge"
                  style={{
                    background: bg,
                    color: color
                  }}
                >
                  {change.status}
                </span>
              </div>

              <div style={{
                color: "#2563eb",
                fontWeight: "500",
                cursor: "pointer"
              }}>
                <Link 
  to={`/changes/${change.aendringsID}`}
  style={{ 
    textDecoration: "none",
    color: "#2563eb",
    fontWeight: "500",
    cursor: "pointer"
  }}
>
  Se detaljer →
</Link>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}