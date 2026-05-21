import { type FC } from "react";
import styles from './Explore.module.scss';
import { FeatureItem, Tag } from "@/components";
import { FEATURES } from "@/constants";

const Explore: FC = () => {
  return (
    <section className={styles.explore}>
        <div className={styles.explore__description}>
            <Tag content="explore"/>
            <h2 className={styles.description__title}>Our diverse palette</h2>
            <p className={styles.description__text}>
                If you are a breakfast enthusiast, a connoisseur of savory delights,
                or on the lookout for irresistible desserts, our curated selection
                has somethingto satisfy every palate.
            </p>
        </div>
        <div className={styles.explore__features}>
            {FEATURES.map((feature) => (
                <FeatureItem key={feature.id} title={feature.title} icon={feature.icon} />
            ))}
        </div>
    </section>
  );
};

export { Explore };