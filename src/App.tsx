import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Home from "@/pages/Home";
import DocExtractor from "@/pages/DocExtractor";

export default function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/extractor" element={<DocExtractor />} />
      </Routes>
    </Router>
  );
}
