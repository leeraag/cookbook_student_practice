import { type FC } from "react";
import styles from "./Footer.module.scss";
import { Link } from "react-router-dom";
import { NAV_LINKS } from "@/constants";


const Footer: FC = () => {
    return (
        <footer className={styles.footer}>
            <nav className={styles.footer__nav}>
                {NAV_LINKS.map((link) => (
                    <Link 
                        to={link.href} 
                        key={link.id}
                        className={styles.nav__link}
                    >
                        {link.label}
                    </Link>
                ))}
            </nav>
            <p className={styles.footer__copyright}>Copyright: © 2026 Cooks Delight.</p>
        </footer>
    );
};

export { Footer };