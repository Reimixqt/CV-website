import { Layout } from "../../ui/Layout";
import { AnimatedHeart } from "../AnimatedHeart/AnimatedHeart";

export const App = () => {
  return (
    <Layout>
      <div className="flex flex-col items-center mt-12">
        <h2 className="text-xl mb-6">Click the heart to like!</h2>
        <AnimatedHeart />
      </div>
    </Layout>
  );
};
