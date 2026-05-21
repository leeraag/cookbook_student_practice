import { type FC, type ReactNode } from "react";
import { Footer, Header } from "./components";
import styles from "./Layout.module.scss";

type TLayoutProps = {
    children: ReactNode;
};

const Layout: FC<TLayoutProps> = ({ children }) => {
    return (
        <div className={styles.layout}>
            <Header />
            <main className={styles.content}>{children}</main>
            <Footer />
        </div>
    );
};

export { Layout };