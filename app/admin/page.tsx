import DashboardCard from "@/app/components/DashboardCard/DashboardCard";

import {
  FaBook,
  FaShoppingCart,
  FaUsers,
  FaMoneyBillWave,
} from "react-icons/fa";

export default function AdminPage() {
  return (
    <div
      style={{
        display: "grid",
        gridTemplateColumns: "repeat(auto-fit, minmax(260px,1fr))",
        gap: "20px",
      }}
    >
      <DashboardCard
        title="Книги"
        value={120}
        icon={<FaBook />}
        color="#2563eb"
      />

      <DashboardCard
        title="Замовлення"
        value={34}
        icon={<FaShoppingCart />}
        color="#10b981"
      />

      <DashboardCard
        title="Користувачі"
        value={58}
        icon={<FaUsers />}
        color="#f59e0b"
      />

      <DashboardCard
        title="Дохід"
        value="₴ 34 500"
        icon={<FaMoneyBillWave />}
        color="#ef4444"
      />
    </div>
  );
}