import { Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import Quiz from "./pages/Quiz";
import Result from "./pages/Result";
import { useSelector } from "react-redux";

export default function App() {
  const dark = useSelector((s) => s.theme.dark);

  return (
    <div style={{
      minHeight: "100vh",
      background: dark ? "#111" : "#fafafa",
      color: dark ? "#fff" : "#000"
    }}>
      <Navbar />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/quiz" element={<Quiz />} />
        <Route path="/result" element={<Result />} />
      </Routes>
    </div>
  );
}
