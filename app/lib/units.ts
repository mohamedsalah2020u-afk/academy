import { supabase } from "./supabase";

export type Unit = {
  id: number;
  title: string;
  stage: string;
  grade: string;
  term: string | null;
  order: number;
};

export type UnitInput = {
  title: string;
  stage: string;
  grade: string;
  term: string;
  order: number;
};

export async function getUnits() {
  const { data, error } = await supabase
    .from("units")
    .select("*")
    .order("stage")
    .order("grade")
    .order("term")
    .order("order");

  if (error) throw error;

  return data as Unit[];
}

export async function getUnitById(id: number) {
  const { data, error } = await supabase
    .from("units")
    .select("*")
    .eq("id", id)
    .single();

  if (error) throw error;

  return data as Unit;
}

export async function createUnit(unit: UnitInput) {
  const { error } = await supabase
    .from("units")
    .insert(unit);

  if (error) throw error;
}

export async function updateUnit(
  id: number,
  unit: UnitInput
) {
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