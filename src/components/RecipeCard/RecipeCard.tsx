import { type FC } from "react";
import styles from './RecipeCard.module.scss';
import { Button } from "../Button";

type TRecipeCardProps = {
    img: string;
    title: string;
    prepTime: number;
    difficulty: string;
    servings: number;
};

const RecipeCard: FC<TRecipeCardProps> = ({img, title, prepTime, difficulty, servings}) => {
  return (
    <div className={styles.card}>
        <img src={img} alt="img" className={styles.card__img} />
        <div className={styles.card__info}>
            <p className={styles.info__title}>{title}</p>
            <div className={styles.info__content}>
                <p>{prepTime} min - {difficulty} prep - {servings} serves</p>
                <Button children={"View recipe"} variant="outlined"></Button>
            </div>
        </div>
    </div>
  );
};

export { RecipeCard };