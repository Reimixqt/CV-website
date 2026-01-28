import { createSlice, PayloadAction } from "@reduxjs/toolkit";

interface LikesState {
  count: number;
  liked: boolean;
}

const initialState: LikesState = {
  count: 0,
  liked: false,
};

const likesSlice = createSlice({
  name: "likes",
  initialState,
  reducers: {
    setLiked: (state, action: PayloadAction<boolean>) => {
      const newLiked = action.payload;
      state.liked = newLiked;
      state.count = newLiked ? state.count + 1 : state.count - 1;
    },

    toggleLike: (state) => {
      state.liked = !state.liked;
      state.count += state.liked ? 1 : -1;
    },

    resetLikes: (state) => {
      state.liked = false;
      state.count = 0;
    },
  },
});

export const { setLiked, toggleLike, resetLikes } = likesSlice.actions;
export default likesSlice.reducer;
