import React from "react";
import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import FarmManagement from "./pages/FarmManagement";
import AllChartsPage from "./pages/AllChartsPage";
import "./App.css";

function App() {
  return (
    <Router>
      <nav style={{ padding: "10px", background: "#eee" }}>
        <Link to="/" style={{ marginRight: "10px" }}>
          Farm Management
        </Link>
        <Link to="/charts">All Charts</Link>
      </nav>
      <Routes>
        <Route path="/" element={<FarmManagement />} />
        <Route path="/charts" element={<AllChartsPage />} />
      </Routes>
    </Router>
  );
}

export default App;
