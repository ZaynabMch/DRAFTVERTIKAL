import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";


export default function CreateChangeForm() {
  const navigate = useNavigate();

  const [search, setSearch] = useState("");
  const [filteredPatients, setFilteredPatients] = useState([]);

  const [patients, setPatients] = useState([]);
  const [effekter, setEffekter] = useState([]);

  const [selectedPatients, setSelectedPatients] = useState([]);
  const [selectedEffekter, setSelectedEffekter] = useState([]);

  const [navn, setNavn] = useState("");
  const [beskrivelse, setBeskrivelse] = useState("");

  useEffect(() => {
    fetch("http://localhost:3000/patients")
      .then(res => res.json())
      .then(data => setPatients(data));
  }, []);

  useEffect(() => {
    if (search.trim() === "") {
      setFilteredPatients([]);
      return;
    }

    const delay = setTimeout(() => {
      fetch(`http://localhost:3000/patients?search=${encodeURIComponent(search)}`)
        .then(res => res.json())
        .then(data => setFilteredPatients(data));
    }, 300);

    return () => clearTimeout(delay);
  }, [search]);

  useEffect(() => {
    fetch("http://localhost:3000/effekter")
      .then(res => res.json())
      .then(data => setEffekter(data));
  }, []);

  const handleSubmit = async () => {
    if (!navn || !beskrivelse) {
      alert("Udfyld navn og beskrivelse");
      return;
    }

    if (selectedPatients.length === 0) {
      alert("Vælg mindst én patient");
      return;
    }

    if (selectedEffekter.length === 0) {
      alert("Vælg mindst én KPI");
      return;
    }

    await fetch("http://localhost:3000/aendringer", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        navn,
        beskrivelse,
        status: "aktiv",
        patientIds: selectedPatients,
        kpi: selectedEffekter
      })
    });

    navigate("/changes", { state: { showSuccess: true } });
  };

  return (
    <div className="vertikal-page">
      
      {/* 🔥 SAMME HEADER SOM ÆNDRINGER */}
      <h1 style={{ marginBottom: 24 }}>Opret ændring</h1>

      {/* CARD */}
      <div className="card" style={{ maxWidth: "700px" }}>

        {/* NAVN */}
        <div style={{ marginBottom: 20 }}>
          <label>Navngiv ændringen</label>
          <input
            value={navn}
            onChange={(e) => setNavn(e.target.value)}
            style={{
              width: "100%",
              padding: "10px",
              borderRadius: "8px",
              border: "1px solid #ccc",
              marginTop: 11
            }}
          />
        </div>

        {/* BESKRIVELSE */}
        <div style={{ marginBottom: 20 }}>
          <label>Beskrivelse</label>
          <textarea
            value={beskrivelse}
            placeholder="Beskriv kort hvad ændringen går ud på..."
            onChange={(e) => setBeskrivelse(e.target.value)}
            style={{
              width: "100%",
              padding: "10px",
              borderRadius: "8px",
              border: "1px solid #ccc",
              marginTop: 11
            }}
          />
        </div>

        {/* PATIENT */}
        <div style={{ marginBottom: 20 }}>
          <label>Vælg patient</label>

          <input
            placeholder="Søg via CPR eller navn..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            style={{
              width: "100%",
              padding: "10px",
              borderRadius: "8px",
              border: "1px solid #ccc",
              marginTop: 11
            }}
          />

          {filteredPatients.length > 0 && (
            <div
              style={{
                border: "1px solid #e5e7eb",
                borderRadius: "8px",
                marginTop: 6,
                maxHeight: "140px",
                overflowY: "auto",
                background: "white"
              }}
            >
              {filteredPatients.map((p) => (
                <div
                  key={p.patientID}
                  className="change-row"
                  style={{ padding: "10px", cursor: "pointer" }}
                  onClick={() => {
                    if (!selectedPatients.includes(p.patientID)) {
                      setSelectedPatients([...selectedPatients, p.patientID]);
                    }
                  }}
                >
                  {p.navn} ({p.CPR})
                </div>
              ))}
            </div>
          )}

          <div style={{ marginTop: 10 }}>
            {selectedPatients.map((id) => {
              const p = patients.find((p) => p.patientID === id);
              if (!p) return null;

              return (
                <span
                  key={id}
                  style={{
                    display: "inline-flex",
                    alignItems: "center",
                    padding: "6px 12px",
                    margin: "5px",
                    background: "#e5edff",
                    borderRadius: "999px",
                    fontSize: "14px"
                  }}
                >
                  {p.navn}
                  <button
                    onClick={() =>
                      setSelectedPatients(
                        selectedPatients.filter((x) => x !== id)
                      )
                    }
                    style={{
                      marginLeft: 6,
                      border: "none",
                      background: "transparent",
                      cursor: "pointer"
                    }}
                  >
                    ✕
                  </button>
                </span>
              );
            })}
          </div>
        </div>

        {/* KPI */}
        <div style={{ marginBottom: 24 }}>
          <label>Vælg de KPI’er der skal overvåges</label>

          <div style={{ display: "flex", flexWrap: "wrap", gap: "15px", marginTop: 13 }}>
            {effekter.map((e) => {
              const isSelected = selectedEffekter.includes(e.effektID);

              return (
                <div
                  key={e.effektID}
                  onClick={() => {
                    if (isSelected) {
                      setSelectedEffekter(
                        selectedEffekter.filter(id => id !== e.effektID)
                      );
                    } else {
                      setSelectedEffekter([...selectedEffekter, e.effektID]);
                    }
                  }}
                  className="kpi-bubble"
                  style={{
                    border: isSelected
                      ? "2px solid #2563eb"
                      : "1px solid #d1d5db",
                    background: isSelected ? "#e5edff" : "white"
                  }}
                >
                  {e.type}
                </div>
              );
            })}
          </div>

          <div style={{ marginTop: 10 }}>
            {selectedEffekter.map((id) => {
              const e = effekter.find((e) => e.effektID === id);
              if (!e) return null;

              return (
                <span
                  key={id}
                  style={{
                    display: "inline-flex",
                    alignItems: "center",
                    padding: "6px 12px",
                    margin: "5px",
                    background: "#e5edff",
                    borderRadius: "999px",
                    fontSize: "14px"
                  }}
                >
                  {e.type}
                  <button
                    onClick={() =>
                      setSelectedEffekter(
                        selectedEffekter.filter(x => x !== id)
                      )
                    }
                    style={{
                      marginLeft: 6,
                      border: "none",
                      background: "transparent",
                      cursor: "pointer"
                    }}
                  >
                    ✕
                  </button>
                </span>
              );
            })}
          </div>
        </div>

        {/* BUTTON */}
        <button
          onClick={handleSubmit}
          className="primary-btn"
          style={{
            width: "100%",
            padding: "12px",
            borderRadius: "8px",
            fontWeight: "600"
          }}
        >
          Opret ændring
        </button>
      </div>
    </div>
  );
}