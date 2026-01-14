import experiment01 from "../../data/experiment01";

function Metrics() {
  const { problemType, modelType, evaluation, stage } =
    experiment01.metrics;

  return (
    <section>
      <h2>Baseline Metrics</h2>

      <ul style={{ marginTop: "1rem", paddingLeft: "1.2rem" }}>
        <li>
          <strong>Problem Type:</strong> {problemType}
        </li>
        <li>
          <strong>Model Type:</strong> {modelType}
        </li>
        <li>
          <strong>Evaluation:</strong> {evaluation}
        </li>
        <li>
          <strong>Stage:</strong> {stage}
        </li>
      </ul>
    </section>
  );
}

export default Metrics;

