import { useDispatch, useSelector } from "react-redux";
import { resetQuiz } from "../features/quizSlice";
import { Link } from "react-router-dom";

export default function Result() {
  const dispatch = useDispatch();
  const score = useSelector((s) => s.quiz.score);
  const total = useSelector((s) => s.quiz.questions.length);

  return (
    <div style={{ padding: 20 }}>
      <h1>Your Score: {score} / {total}</h1>

      <button onClick={() => dispatch(resetQuiz())}>Restart</button>
      <Link to="/"><button>Home</button></Link>
    </div>
  );
}
