import experiment01 from "../../data/experiment01";
import LogSection from "./LogSection";

function ExperimentLog() {
  return (
    <section>
      <h2>Modeling & Evaluation Log</h2>

      <div style={{ marginTop: "2rem" }}>
        {experiment01.logs.map((log, index) => (
          <LogSection
            key={index}
            step={`${index + 1}. ${log.step}`}
            description={log.description}
            bullets={log.bullets}
            observation={log.observation}
          />
        ))}
      </div>
    </section>
  );
}

export default ExperimentLog;
