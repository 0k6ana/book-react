"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { supabase } from "@/lib/supabase";
import styles from "./LoginPage.module.css";

export default function AdminLoginPage() {
  const router = useRouter();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);


  async function handleLogin(e: React.FormEvent) {
    e.preventDefault();

    setError("");
    setLoading(true);

    try {

      console.log("Початок входу");


      const { data, error } =
        await supabase.auth.signInWithPassword({
          email,
          password,
        });


      console.log("Після signIn:", data, error);


      if(error){
        setError("Невірний email або пароль");
        return;
      }


      const user = data.user;


      if(!user){
        setError("Користувача не знайдено");
        return;
      }


      console.log("USER:", user);


      console.log("Переходимо в адмінку");


      router.replace("/admin/books");
      router.refresh();


    } catch(err){

      console.error(err);
      setError("Сталася помилка");

    } finally {

      setLoading(false);

    }

  }



  return (
    <main className={styles.container}>
      <form
        className={styles.form}
        onSubmit={handleLogin}
      >

        <h1>
          Вхід адміністратора
        </h1>


        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e)=>setEmail(e.target.value)}
          required
        />


        <input
          type="password"
          placeholder="Пароль"
          value={password}
          onChange={(e)=>setPassword(e.target.value)}
          required
        />


        {error &&
          <p className={styles.error}>
            {error}
          </p>
        }


        <button disabled={loading}>
          {loading ? "Вхід..." : "Увійти"}
        </button>


      </form>
    </main>
  );
}