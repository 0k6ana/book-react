import styles from "./DashboardCard.module.css";

type Props = {
  title: string;
  value: string | number;
  icon: React.ReactNode;
  color?: string;
};

export default function DashboardCard({
  title,
  value,
  icon,
  color = "#2563eb",
}: Props) {
  return (
    <div className={styles.card}>
      <div
        className={styles.icon}
        style={{ backgroundColor: color }}
      >
        {icon}
      </div>

      <div className={styles.info}>
        <h3>{title}</h3>
        <p>{value}</p>
      </div>
    </div>
  );
}