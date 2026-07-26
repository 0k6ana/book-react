import { supabase } from "@/lib/supabase";

export default async function OrdersPage() {
  const { data: orders, error } = await supabase
    .from("orders")
    .select("*");

  if (error) {
    return <p>Не вдалося завантажити замовлення.</p>;
  }

  return (
    <div>
      <h1>Замовлення</h1>

      {orders?.map((order) => (
        <div key={order.id}>
          <p>Ім'я: {order.name}</p>
          <p>Телефон: {order.phone}</p>
          <p>Сума: {order.total} грн</p>
        </div>
      ))}
    </div>
  );
}