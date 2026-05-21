import { type FC } from "react";
import styles from './Recipes.module.scss';
import { RecipeCard, Tag } from "@/components";
import type { TRecipe } from "@/types";

type TRecipesProps = {
  recipes?: TRecipe[];
};

const Recipes: FC<TRecipesProps> = ({recipes}) => {
  return (
    <section className={styles.recipes}>
        <div className={styles.recipes__heading}>
          <Tag content="recipes" />
          <h2 className={styles.heading__title}>Embark on a journey</h2>
          <p className={styles.heading__description}>
            With our diverse collection of recipes we have something to satisfy every palate.
          </p>
        </div>
        {/* <RecipeCard img={hero} title="Recipe 1" prepTime={30} difficulty={"easy"} servings={5} /> */}
        <div className={styles.recipes__content}>
          {recipes?.map((recipe) => (
            <RecipeCard
              key={recipe.id}
              img={recipe.image}
              title={recipe.name}
              prepTime={recipe.prepTimeMinutes + recipe.cookTimeMinutes}
              difficulty={recipe.difficulty}
              servings={recipe.servings}
            />
          ))}
        </div>
    </section>
  );
};

export { Recipes };