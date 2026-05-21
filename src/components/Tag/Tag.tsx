import { type FC } from "react";
import styles from './Tag.module.scss';

type TTagProps = {
    content: string;
};

const Tag: FC<TTagProps> = ({content}) => {
  return (
    <div className={styles.tag}>
        <p className={styles.tag__content}>{content}</p>
    </div>
  );
};

export { Tag };