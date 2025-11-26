import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { answerQuestion, countdown } from "../features/quizSlice";
import { useNavigate } from "react-router-dom";

export default function Quiz() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { questions, index, timer } = useSelector((s) => s.quiz);

  useEffect(() => {
    const timerInterval = setInterval(() => {
      dispatch(countdown());
    }, 1000);

    return () => clearInterval(timerInterval);
  }, []);

  useEffect(() => {
    if (timer === 0) {
      dispatch(answerQuestion(-1)); 
    }
  }, [timer]);

  if (index >= questions.length) {
    navigate("/result");
    return null;
  }

  const q = questions[index];

  return (
    <div style={{ padding: 20 }}>
      <h2>Question {index + 1} / {questions.length}</h2>
      <p>{q.question}</p>

      <h3>Timer: {timer}s</h3>

      {q.options.map((opt, i) => (
        <button
          key={i}
          style={{ display: "block", margin: "10px 0" }}
          onClick={() => dispatch(answerQuestion(i))}
        >
          {opt}
        </button>
      ))}
    </div>
  );
}
