"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

import {
  FaBook,
  FaShoppingCart,
  FaChartBar,
  FaStar,
  FaCog,
} from "react-icons/fa";

import styles from "./AdminSidebar.module.css";

const menu = [
  {
    title: "Dashboard",
    href: "/admin",
    icon: <FaChartBar />,
  },
  {
    title: "Книги",
    href: "/admin/books",
    icon: <FaBook />,
  },
  {
    title: "Замовлення",
    href: "/admin/orders",
    icon: <FaShoppingCart />,
  },
  {
    title: "Відгуки",
    href: "/admin/reviews",
    icon: <FaStar />,
  },
  {
    title: "Налаштування",
    href: "/admin/settings",
    icon: <FaCog />,
  },
];

export default function AdminSidebar() {
  const pathname = usePathname();

  return (
    <aside className={styles.sidebar}>
      <div className={styles.logo}>
        📚 Book Admin
      </div>

      <nav className={styles.menu}>
        {menu.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            className={`${styles.link} ${
              pathname === item.href ? styles.active : ""
            }`}
          >
            <span>{item.icon}</span>
            <span>{item.title}</span>
          </Link>
        ))}
      </nav>
    </aside>
  );
}