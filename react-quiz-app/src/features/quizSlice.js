import { createSlice } from "@reduxjs/toolkit";

const questions = [
  {
    id: 1,
    question: "What is React?",
    options: ["Library", "Framework", "Language", "Tool"],
    answer: 0,
  },
  {
    id: 2,
    question: "What is JSX?",
    options: ["Function", "HTML in JS", "Server tool", "Style sheet"],
    answer: 1,
  },
  {
    id: 3,
    question: "Which hook is used for state?",
    options: ["useEffect", "useState", "useRef", "useMemo"],
    answer: 1,
  },
  {
    id: 4,
    question: "React Router is used for?",
    options: ["Styling", "API", "Routing", "Database"],
    answer: 2,
  },
  {
    id: 5,
    question: "Redux is used for?",
    options: ["CSS", "State management", "Routing", "Images"],
    answer: 1,
  }
];

const quizSlice = createSlice({
  name: "quiz",
  initialState: {
    questions,
    index: 0,
    score: 0,
    timer: 20,
  },
  reducers: {
    answerQuestion: (state, action) => {
      const current = state.questions[state.index];
      if (action.payload === current.answer) {
        state.score += 1;
      }
      state.index += 1;
      state.timer = 20;
    },
    resetQuiz: (state) => {
      state.index = 0;
      state.score = 0;
      state.timer = 20;
    },
    countdown: (state) => {
      if (state.timer > 0) state.timer -= 1;
    },
  },
});

export const { answerQuestion, resetQuiz, countdown } = quizSlice.actions;
export default quizSlice.reducer;
