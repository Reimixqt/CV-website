import { configureStore } from "@reduxjs/toolkit";
import themeReducer from "./theme/themeSlice";
import likesReducer from "./likes/likesSlice";

export const store = configureStore({
  reducer: {
    theme: themeReducer,
    likes: likesReducer,
  },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
