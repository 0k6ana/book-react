import { supabase } from "./supabase";

export async function getBooks() {
  const { data, error } = await supabase
    .from("books")
    .select("*");

  console.log("DATA:", data);

  if (error) {
    console.log("MESSAGE:", error.message);
    console.log("DETAILS:", error.details);
    console.log("HINT:", error.hint);
    console.log("CODE:", error.code);

    return [];
  }

  return data;
}