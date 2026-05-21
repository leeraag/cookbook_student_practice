import { type FC, type ReactNode } from "react";
import styles from './Button.module.scss';
import clsx from "clsx";

type TButtonProps = {
    children: string | ReactNode;
    variant: 'filled' | 'outlined';
    onClick?: () => void;
};

const Button: FC<TButtonProps> = ({children, variant, onClick}) => {
  return (
    <button
        onClick={onClick}
        className={clsx(
            styles.button, 
            variant === 'filled' && styles.button_filled,
            variant === 'outlined' && styles.button_outlined
        )}
    >
        {children}
    </button>
  );
};

export { Button };