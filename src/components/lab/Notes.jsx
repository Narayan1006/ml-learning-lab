import experiment01 from "../../data/experiment01";

function Notes() {
  return (
    <section>
      <h2>Research Notes</h2>

      <ul style={{ marginTop: "1rem", paddingLeft: "1.2rem" }}>
        {experiment01.notes.map((note, index) => (
          <li key={index} style={{ marginBottom: "0.6rem" }}>
            {note}
          </li>
        ))}
      </ul>
    </section>
  );
}

export default Notes;
