import type { Ingredient } from "../types";
import api from "./axios";

/** Makes a new ingredient that only the user can see */
export async function createIngredient(name: string, unit: string): Promise<Ingredient> {
  const { data } = await api.post<Ingredient>("/ingredients", { name: name.trim(), unit });
  return data;
}
