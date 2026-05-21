import { useEffect, useRef, useState, type FC } from "react";
import { Explore, Hero, Recipes } from "./components";
import { getRecipes } from "@/api";
import type { TRecipe } from "@/types";

const HomePage: FC = () => {
  const [data, setData] = useState<TRecipe[] | undefined>();
  const [loading, setLoading] = useState(true);
  const targetRef = useRef<HTMLElement>(null);

  const scrollToTarget = () => {
    if (targetRef.current) {
      targetRef.current.scrollIntoView({ behavior: "smooth" });
    }
  };

  useEffect(() => {
    const fetchRecipes = async () => {
      const res = await getRecipes();
      setData(res);
      setLoading(false);
    };

    fetchRecipes();
  }, []);

  return (
    <>
        <Hero buttonHandler={scrollToTarget} />
        <Explore />
        {
          loading ? <p>loading</p> : <Recipes recipes={data} scrollRef={targetRef} />
        }
    </>
  );
};

export { HomePage };