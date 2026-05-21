import { Button } from "@/components";
import { type FC } from "react";
import styles from './Hero.module.scss';

type THeroProps = {
  buttonHandler: () => void;
};

const Hero: FC<THeroProps> = ({buttonHandler}) => {
  return (
    <section className={styles.hero}>
        <h1 className={styles.hero__title}>
            Unleash Culinary <br /> Excellence
        </h1>
        <p className={styles.hero__text}>
            Explore a world of flavors, discover handcrafted recipes,
            and let the aroma of our passion for cooking fill your kitchen
        </p>
        <Button onClick={buttonHandler} variant="filled">explore recipes</Button>
    </section>
  );
};

export { Hero };