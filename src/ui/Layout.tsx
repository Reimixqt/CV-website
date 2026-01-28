import { useSelector } from "react-redux";
import { RootState } from "../store/store";
import { Button } from "./Button";
import { toggleTheme } from "../store/theme/themeSlice";
import { useDispatch } from "react-redux";

export const Layout = ({ children }: { children: React.ReactNode }) => {
  const { mode } = useSelector((state: RootState) => state.theme);
  const dispatch = useDispatch();

  return (
    <div
      className={`min-h-screen transition-colors duration-300 ${mode === "dark" ? "bg-gray-900 text-white" : "bg-gray-50 text-gray-900"}`}
    >
      <header className="p-4 border-b border-gray-200 dark:border-gray-700 flex justify-between items-center">
        <h1 className="text-2xl font-bold">Heart App</h1>
        <Button onClick={() => dispatch(toggleTheme())}>
          {mode === "light" ? "🌙 Dark" : "☀️ Light"}
        </Button>
      </header>
      <main className="p-6">{children}</main>
    </div>
  );
};
