function ResumeUpload() {
  return (
    <div style={{ padding: "50px", textAlign: "center" }}>
      <h1>AI Resume Analyzer</h1>

      <input type="file" accept=".pdf" />

      <br />
      <br />

      <textarea
        placeholder="Paste Job Description Here..."
        rows="10"
        cols="60"
      />

      <br />
      <br />

      <button>Analyze Resume</button>
    </div>
  );
}

export default ResumeUpload;
