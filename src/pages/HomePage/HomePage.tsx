import { useEffect, useState, type FC } from "react";
import { Explore, Hero, Recipes } from "./components";
import { getRecipes } from "@/api";
import type { TRecipe } from "@/types";

const HomePage: FC = () => {
  const [data, setData] = useState<TRecipe[] | undefined>();
  const [loading, setLoading] = useState(true);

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
        <Hero />
        <Explore />
        {
          loading ? <p>loading</p> : <Recipes recipes={data}/>
        }
    </>
  );
};

export { HomePage };