import { motion } from "framer-motion";
import "./ResumeUpload.css";

function ResumeUpload() {
  return (
    <div className="container">
      <motion.div
        className="card"
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <h1 className="title">AI Resume Analyzer</h1>

        <p className="subtitle">
          Upload your resume and compare it with any job description.
        </p>

        <input
          className="fileInput"
          type="file"
          accept=".pdf"
        />

        <textarea
          className="textarea"
          placeholder="Paste Job Description Here..."
        />

        <button className="button">
          Analyze Resume
        </button>
      </motion.div>
    </div>
  );
}

export default ResumeUpload;