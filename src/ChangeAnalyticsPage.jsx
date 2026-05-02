import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";

export default function ChangeAnalyticsPage() {
  const { id } = useParams();
  const [change, setChange] = useState(null);
  console.log("ID FRA URL:", id);
  console.log(id);
  console.log("PARAM ID:", id);
  // hent rigtig data
  useEffect(() => {
    fetch(`http://localhost:3000/changes/${id}`)
      .then(res => res.json())
      .then(data => setChange(data));
  }, [id]);

  // mock data generator (gør det lidt dynamisk)
  const generateMock = (seed) => {
    const base = parseInt(seed) || 1;

    return {
      survival: 85 + (base % 10),
      readmission: 10 + (base % 5),
      infection: 5 + (base % 4)
    };
  };

  if (!change) return <div>Loader...</div>;

  const mock = generateMock(id);

  return (
    <div className="vertikal-page">

      {/* HEADER */}
      <h1 style={{ fontSize: "28px", marginBottom: "8px" }}>
        {change.navn}
      </h1>

      <p style={{ color: "#6b7280" }}>
        ID: ÆN-{String(change.aendringsID).padStart(4, "0")}
      </p>

      <p style={{ marginTop: "8px", color: "#374151" }}>
        Hospital: {change.hospital} &nbsp;&nbsp;
        Afdeling: {change.afdeling}
      </p>

      {/* KPI CARDS */}
      <div style={{
        display: "flex",
        gap: "16px",
        marginTop: "24px"
      }}>
        <div className="card">
          <p>Overlevelsesrate</p>
          <h2>{mock.survival}%</h2>
        </div>

        <div className="card">
          <p>Genindlæggelsesrate</p>
          <h2>{mock.readmission}%</h2>
        </div>

        <div className="card">
          <p>Infektionstal</p>
          <h2>{mock.infection}%</h2>
        </div>
      </div>

      {/* SIMPEL “GRAF” (placeholder) */}
      <div className="card" style={{ marginTop: "24px" }}>
        <h3>KPI udvikling</h3>

        <div style={{ marginTop: "12px" }}>
          <div>Overlevelse</div>
          <div style={{
            height: "8px",
            background: "#e5e7eb",
            borderRadius: "999px"
          }}>
            <div style={{
              width: `${mock.survival}%`,
              height: "100%",
              background: "#2563eb",
              borderRadius: "999px"
            }} />
          </div>
        </div>

        <div style={{ marginTop: "12px" }}>
          <div>Genindlæggelse</div>
          <div style={{
            height: "8px",
            background: "#e5e7eb",
            borderRadius: "999px"
          }}>
            <div style={{
              width: `${mock.readmission}%`,
              height: "100%",
              background: "#f59e0b"
            }} />
          </div>
        </div>

        <div style={{ marginTop: "12px" }}>
          <div>Infektion</div>
          <div style={{
            height: "8px",
            background: "#e5e7eb",
            borderRadius: "999px"
          }}>
            <div style={{
              width: `${mock.infection}%`,
              height: "100%",
              background: "#ef4444"
            }} />
          </div>
        </div>
      </div>
    </div>
  );
}