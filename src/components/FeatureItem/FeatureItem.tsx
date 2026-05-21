import { type FC } from "react";
import styles from './FeatureItem.module.scss';

type TFeatureItemProps = {
    title: string;
    icon?: string;
}
const FeatureItem: FC<TFeatureItemProps> = ({title, icon}) => {
  return (
    <div className={styles.item}>
        <img src={icon} alt="icon" />
        <p>{title}</p>
    </div>
  );
};

export { FeatureItem };