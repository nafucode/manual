import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Home from "@/pages/Home";
import DocExtractor from "@/pages/DocExtractor";
import FactoryVisit from "@/pages/FactoryVisit";

export default function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/extractor" element={<DocExtractor />} />
        <Route path="/visits" element={<FactoryVisit />} />
      </Routes>
    </Router>
  );
}
