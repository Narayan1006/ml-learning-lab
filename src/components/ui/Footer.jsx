function Footer() {
  return (
    <footer>
      <p>
        Built by <strong>Narayan Singh</strong>
      </p>

      <p>
        <a
          href="https://github.com/Narayan1006"
          target="_blank"
          rel="noreferrer"
        >
          GitHub
        </a>
        {" · "}
        <a
          href="https://www.linkedin.com/in/singhnarayan"
          target="_blank"
          rel="noreferrer"
        >
          LinkedIn
        </a>
      </p>

      <p style={{ fontStyle: "italic", marginTop: "0.5rem" }}>
        Personal ML learning lab — documenting fundamentals, not production systems.
        v1.0 · learning phase

      </p>
    </footer>
  );
}

export default Footer;
