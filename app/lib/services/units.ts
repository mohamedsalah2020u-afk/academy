import { supabase } from "../supabase";

export type Unit = {
  id?: number;
  title: string;
  grade: string;
  order: number;
};

export async function getUnits() {
  const { data, error } = await supabase
    .from("units")
    .select("*")
    .order("order", { ascending: true });

  if (error) throw error;

  return data as Unit[];
}

export async function addUnit(unit: Unit) {
  const { error } = await supabase
    .from("units")
    .insert(unit);

  if (error) throw error;
}

export async function updateUnit(id: number, unit: Unit) {
  const { error } = await supabase
    .from("units")
    .update(unit)
    .eq("id", id);

  if (error) throw error;
}

export async function deleteUnit(id: number) {
  const { error } = await supabase
    .from("units")
    .delete()
    .eq("id", id);

  if (error) throw error;
}