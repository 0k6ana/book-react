"use client";

import styles from "./AdminHeader.module.css";

import {
  FaSearch,
  FaBell,
  FaUserCircle,
  FaSignOutAlt,
} from "react-icons/fa";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

import { supabase } from "@/lib/supabase";


export default function AdminHeader() {

  const router = useRouter();

  const [email, setEmail] = useState("");



  useEffect(() => {

    async function getAdmin() {

      const {
        data: {
          user,
        },
      } = await supabase.auth.getUser();


      if (user) {
        setEmail(user.email ?? "");
      }

    }


    getAdmin();

  }, []);




  async function handleLogout() {

    await supabase.auth.signOut();

    router.push("/");

    router.refresh();

  }



  return (

    <header className={styles.header}>


      <div className={styles.search}>

        <FaSearch />

        <input
          type="text"
          placeholder="Пошук..."
        />

      </div>




      <div className={styles.right}>


        <button className={styles.iconButton}>
          <FaBell />
        </button>



        <div className={styles.user}>

          <FaUserCircle size={34} />


          <div>

            <p>
              Адміністратор
            </p>


            <span>
              {email}
            </span>

          </div>


        </div>




        <button
          className={styles.logout}
          onClick={handleLogout}
        >

          <FaSignOutAlt />

          Вийти

        </button>


      </div>


    </header>

  );

}