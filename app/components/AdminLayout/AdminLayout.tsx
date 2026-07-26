import styles from "./AdminLayout.module.css";
import AdminSidebar from "../AdminSidebar/AdminSidebar";
import AdminHeader from "../AdminHeader/AdminHeader";

type Props = {
  children: React.ReactNode;
};

export default function AdminLayout({ children }: Props) {
  return (
    <div className={styles.wrapper}>
      <AdminSidebar />

      <div className={styles.content}>
        <AdminHeader />

        <main className={styles.main}>
          {children}
        </main>
      </div>
    </div>
  );
}