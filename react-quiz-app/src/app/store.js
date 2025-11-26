import { configureStore } from "@reduxjs/toolkit";
import themeReducer from "../features/themeSlice";
import quizReducer from "../features/quizSlice";

export const store = configureStore({
  reducer: {
    theme: themeReducer,
    quiz: quizReducer,
  },
});
