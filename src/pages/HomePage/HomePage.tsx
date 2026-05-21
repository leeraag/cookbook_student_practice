import { type FC } from "react";
import { Explore, Hero } from "./components";

const HomePage: FC = () => {
  return (
    <>
        <Hero />
        <Explore />
    </>
  );
};

export { HomePage };