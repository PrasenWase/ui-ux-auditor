import { useState } from "react";
import Alert from "./Alert";
import axios from "axios";
import Report from "./Report";
import { apiUrl } from "../config/api";

function UrlInput() {
  const [url, setUrl] = useState("");
  const [message, setMessage] = useState("");
  const [type, setType] = useState("");
  const [report, setReport] = useState(null);

  const handleAnalyze = async () => {
    const cleanUrl = url.trim();

    if (!cleanUrl) {
      setMessage("Please enter a website URL.");
      setType("error");
      return;
    }

    try {
      new URL(cleanUrl);

      const response = await axios.post(apiUrl("/api/analyze"), {
        url: cleanUrl,
      });

      setReport(response.data);

      // setMessage(response.data.message);
      // setMessage(response.data.title);
      // setType("success");
      setMessage("Analysis completed successfully.");
      setType("success");

      console.log(response.data);
    } catch (error) {
      console.error(error);

      setMessage(
        error.response?.data?.message || error.message || "Something went wrong"
      );

      setType("error");
    }
  };
  return (
    <div className="url-box">
      <input
        type="text"
        placeholder="https://example.com"
        value={url}
        onChange={(e) => setUrl(e.target.value)}
      />

      <button onClick={handleAnalyze}>
        Analyze
      </button>

      <Alert message={message} type={type} />
      <Report report={report} />
    </div>
  );
}

export default UrlInput;
