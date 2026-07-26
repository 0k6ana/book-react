import { supabase } from "./supabase";

/**
 * Вхід адміністратора
 */
export async function signIn(
  email: string,
  password: string
) {
  const { data, error } =
    await supabase.auth.signInWithPassword({
      email,
      password,
    });

  return { data, error };
}

/**
 * Вихід адміністратора
 */
export async function signOut() {
  const { error } =
    await supabase.auth.signOut();

  return { error };
}

/**
 * Отримати поточного користувача
 */
export async function getCurrentUser() {
  const {
    data: { user },
    error,
  } = await supabase.auth.getUser();

  return { user, error };
}

/**
 * Перевірити, чи адміністратор авторизований
 */
export async function isAuthenticated() {
  const {
    data: { session },
  } = await supabase.auth.getSession();

  return !!session;
}