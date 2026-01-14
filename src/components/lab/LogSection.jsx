import { useState } from "react";

function LogSection({ step, description, bullets, observation }) {
  const [open, setOpen] = useState(false);

  return (
    <div style={{ marginBottom: "2.5rem" }}>
      <button
        onClick={() => setOpen(!open)}
        style={{
          background: "none",
          border: "none",
          color: "#e6e6e6",
          cursor: "pointer",
          padding: 0,
          textAlign: "left",
        }}
      >
        <h3>
          {step} {open ? "−" : "+"}
        </h3>
      </button>

      {open && (
        <>
          <p style={{ marginTop: "0.5rem", maxWidth: "650px" }}>
            {description}
          </p>

          <ul style={{ marginTop: "0.75rem", paddingLeft: "1.2rem" }}>
            {bullets.map((item, index) => (
              <li key={index} style={{ marginBottom: "0.4rem" }}>
                {item}
              </li>
            ))}
          </ul>

          <p
            style={{
              marginTop: "0.75rem",
              fontStyle: "italic",
              color: "#b0b0b0",
              maxWidth: "650px",
            }}
          >
            Observation: {observation}
          </p>
        </>
      )}
    </div>
  );
}

export default LogSection;
