import styles from "./MenuLink.module.css";

type MenuLinkProps = {
    label: string;
    to: string;
};

export default function MenuLink({label, to}:  MenuLinkProps){

    return(<a
            className={styles["menu-link"]} href={to}>
        {label}
    </a>);
}