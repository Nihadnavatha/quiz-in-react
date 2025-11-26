import { Link } from "react-router-dom";

export default function Home() {
  return (
    <div style={{ padding: "20px" }}>
      <h1>Welcome to React Quiz App</h1>
      <Link to="/quiz"><button>Start Quiz</button></Link>
    </div>
  );
}
