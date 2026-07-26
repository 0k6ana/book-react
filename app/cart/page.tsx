"use client";

import { useState } from "react";
import toast from "react-hot-toast";
import Image from "next/image";

import { supabase } from "@/lib/supabase";
import { useCart } from "../context/CartContext";
import styles from "./Cart.module.css";

type DeliveryType = "courier" | "pickup";

export default function CartPage() {
  const { cart, removeFromCart, clearCart } = useCart();

  const [name, setName] = useState("");
  const [surname, setSurname] = useState("");
  const [phone, setPhone] = useState("");

  const [deliveryType, setDeliveryType] =
    useState<DeliveryType>("courier");


  const [city, setCity] = useState("");
  const [address, setAddress] = useState("");


  const [pickupPoint, setPickupPoint] = useState("");

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const totalPrice = cart.reduce((sum, item) => {
    return sum + Number(item.price) * item.quantity;
  }, 0);

  const openModal = () => setIsModalOpen(true);
  const closeModal = () => setIsModalOpen(false);

  const resetForm = () => {
    setName("");
    setSurname("");
    setPhone("");
    setCity("");
    setAddress("");
    setPickupPoint("");
    setDeliveryType("courier");
  };

  const handleOrder = async () => {
    if (!name || !surname || !phone) {
      toast.error("Заповніть всі обов'язкові поля");
      return;
    }

    if (deliveryType === "courier" && (!city || !address)) {
      toast.error("Вкажіть місто та адресу");
      return;
    }

    if (deliveryType === "pickup" && !pickupPoint) {
      toast.error("Оберіть пункт самовивозу");
      return;
    }

    if (cart.length === 0) {
      toast.error("Корзина порожня");
      return;
    }

    setIsLoading(true);

    const orderData = {
      name,
      surname,
      phone,
      deliveryType,
      city: deliveryType === "courier" ? city : null,
      address: deliveryType === "courier" ? address : null,
      pickupPoint: deliveryType === "pickup" ? pickupPoint : null,
      items: cart,
      totalPrice,
      created_at: new Date().toISOString(),
    };

    const { error } = await supabase.from("orders").insert(orderData);

    if (error) {
      toast.error("Помилка при оформленні замовлення");
      setIsLoading(false);
      return;
    }

    toast.success("Замовлення успішно оформлено!");

    clearCart();
    resetForm();
    setIsModalOpen(false);
    setIsLoading(false);
  };
    return (
    <div className={styles.container}>
      <h1 className={styles.title}>Корзина</h1>

      {cart.length === 0 ? (
        <p className={styles.empty}>Корзина порожня</p>
      ) : (
        <>
          <div className={styles.items}>
            {cart.map((item) => (
              <div key={item.id} className={styles.item}>
                <Image
                  src={item.image}
                  alt={item.title}
                  width={80}
                  height={80}
                  className={styles.image}
                />

                <div className={styles.info}>
                  <h3>{item.title}</h3>
                  <p>{item.price} грн × {item.quantity}</p>
                </div>

                <button
                  className={styles.remove}
                  onClick={() => removeFromCart(item.id)}
                >
                  Видалити
                </button>
              </div>
            ))}
          </div>

          <div className={styles.footer}>
            <h2>Разом: {totalPrice} грн</h2>

            <button className={styles.orderBtn} onClick={openModal}>
              Оформити замовлення
            </button>
          </div>
        </>
      )}

      {/* MODAL */}
      {isModalOpen && (
        <div className={styles.modalOverlay} onClick={closeModal}>
          <div
            className={styles.modal}
            onClick={(e) => e.stopPropagation()}
          >
            <h2>Оформлення замовлення</h2>

            {/* FORM */}
            <div className={styles.form}>
              <input
                type="text"
                placeholder="Ім'я"
                value={name}
                onChange={(e) => setName(e.target.value)}
              />

              <input
                type="text"
                placeholder="Прізвище"
                value={surname}
                onChange={(e) => setSurname(e.target.value)}
              />

              <input
                type="text"
                placeholder="Телефон"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
              />

              {/* DELIVERY TYPE */}
              <div className={styles.deliverySwitch}>
                <button
                  className={
                    deliveryType === "courier"
                      ? styles.active
                      : ""
                  }
                  onClick={() => setDeliveryType("courier")}
                >
                  Кур'єр
                </button>

                <button
                  className={
                    deliveryType === "pickup"
                      ? styles.active
                      : ""
                  }
                  onClick={() => setDeliveryType("pickup")}
                >
                  Самовивіз
                </button>
              </div>

              {/* COURIER */}
              {deliveryType === "courier" && (
                <>
                  <input
                    type="text"
                    placeholder="Місто"
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                  />

                  <input
                    type="text"
                    placeholder="Адреса"
                    value={address}
                    onChange={(e) => setAddress(e.target.value)}
                  />
                </>
              )}

              {/* PICKUP */}
              {deliveryType === "pickup" && (
                <select
                  value={pickupPoint}
                  onChange={(e) =>
                    setPickupPoint(e.target.value)
                  }
                >
                  <option value="">Оберіть пункт</option>
                  <option value="kyiv-1">Київ — Центр</option>
                  <option value="kyiv-2">Київ — ТРЦ</option>
                </select>
              )}

              <div className={styles.modalFooter}>
                <p>Сума: {totalPrice} грн</p>

                <button
                  onClick={handleOrder}
                  disabled={isLoading}
                  className={styles.submitBtn}
                >
                  {isLoading ? "Оформлення..." : "Підтвердити"}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}