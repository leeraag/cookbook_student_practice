import { type FC } from "react";
// import { useLocation, useNavigate } from "react-router-dom";
import logo from "@/assets/logo.svg";
import styles from "./Header.module.scss";
import { NavLink } from "react-router-dom";
import { NAV_LINKS } from "@/constants";
import { RouteBasePath } from "@/router";

const Header: FC = () => {

    return (
        <header className={styles.header}>
            <a href={RouteBasePath.home} className={styles.header__logo}>
                <img src={logo} alt="logo" />
                <div className={styles.header__logoText}>
                    <p>Cooks</p>
                    <p>Delight</p>
                </div>
            </a>
            <nav className={styles.header__nav}>
                {NAV_LINKS.map((link) => (
                    <NavLink 
                        to={link.href} 
                        key={link.id}
                        className={({ isActive }) => 
                            isActive ? `${styles.nav__link} ${styles.active}` : styles.nav__link
                        }
                    >
                        {link.label}
                    </NavLink>
                ))}
            </nav>
        </header>
    );
};

export { Header };