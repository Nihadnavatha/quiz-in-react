import { useDispatch, useSelector } from "react-redux";
import { Link } from "react-router-dom";
import { toggleTheme } from "../features/themeSlice";

export default function Navbar() {
  const dispatch = useDispatch();
  const dark = useSelector((state) => state.theme.dark);

  return (
    <nav style={{
      padding: "15px",
      display: "flex",
      justifyContent: "space-between",
      background: dark ? "#222" : "#eee",
      color: dark ? "#fff" : "#000"
    }}>
      <div>
        <Link to="/" style={{ marginRight: "20px" }}>Home</Link>
        <Link to="/quiz">Quiz</Link>
      </div>
      <button onClick={() => dispatch(toggleTheme())}>
        {dark ? "Light Mode" : "Dark Mode"}
      </button>
    </nav>
  );
}
