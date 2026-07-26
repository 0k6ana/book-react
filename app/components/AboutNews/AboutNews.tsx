import { supabase } from "@/lib/supabase";
import AboutNewsClient from "../AboutNewsClient/AboutNewsClient";

export default async function AboutNews() {
  const { data: news } = await supabase
    .from("news")
    .select("*")
    .order("created_at", { ascending: false });

  return <AboutNewsClient news={news || []} />;
}