import experiment01 from "../../data/experiment01";

function ExperimentCard() {
  return (
    <section>
      {/* Experiment ID */}
      <span
        style={{
          fontFamily: "monospace",
          fontSize: "0.85rem",
          color: "#9aa4ff",
          letterSpacing: "0.08em",
        }}
      >
        {experiment01.id}
      </span>

      {/* Title */}
      <h2 style={{ marginTop: "0.5rem" }}>
        {experiment01.title}
      </h2>

      {/* ML system-style metadata */}
      <p
        style={{
          fontFamily: "monospace",
          fontSize: "0.8rem",
          color: "#8a8a8a",
          marginTop: "0.25rem",
        }}
      >
        problem_type: classification | stage: baseline
      </p>

      {/* Goal */}
      <p style={{ maxWidth: "700px", marginTop: "1rem" }}>
        {experiment01.goal}
      </p>

      {/* Status + tools */}
      <div style={{ marginTop: "1.5rem" }}>
        <p>
          <strong>Status:</strong> {experiment01.status}
        </p>

        <p style={{ marginTop: "0.5rem" }}>
          <strong>Tools:</strong>{" "}
          {experiment01.tools.join(" · ")}
        </p>
      </div>
    </section>
  );
}

export default ExperimentCard;
