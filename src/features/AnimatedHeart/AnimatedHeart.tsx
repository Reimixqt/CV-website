import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { toggleLike } from "../../store/likes/likesSlice";
import { RootState } from "../../store/store";

export const AnimatedHeart = () => {
  const dispatch = useDispatch();
  const { liked, count } = useSelector((state: RootState) => state.likes);
  const [isAnimating, setIsAnimating] = useState(false);

  const handleToggle = () => {
    dispatch(toggleLike());
    setIsAnimating(true);
    setTimeout(() => setIsAnimating(false), 600);
  };

  return (
    <div className="flex flex-col items-center gap-4 text-center">
      <h2 className="text-lg font-medium text-gray-800 dark:text-gray-200">
        Click the heart to like!
      </h2>

      <button
        onClick={handleToggle}
        className="p-0 m-0 bg-transparent border-none cursor-pointer 
          focus:outline-none focus:ring-0 focus:shadow-none 
          active:scale-95 transition-transform duration-100"
        aria-label={liked ? "Unlike" : "Like"}
      >
        <img
          src="/src/assets/heart-icon.png"
          alt="Heart"
          className={`w-5 h-5 transition-all duration-300 ${
            liked
              ? "brightness-110 drop-shadow-[0_0_8px_rgba(239,68,68,0.8)]"
              : "grayscale opacity-70"
          } ${isAnimating ? "animate-pulse" : ""}`}
          style={{ width: "20px", height: "20px" }}
        />
      </button>

      <span className="text-2xl font-bold text-gray-800 dark:text-white">
        {count}
      </span>
    </div>
  );
};
