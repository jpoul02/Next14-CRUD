import { api } from "@/lib/axios-config";
import { User } from "@/types/user";

export async function getUserById(id: number): Promise<User | undefined> {
  console.log("Fetching user by ID:", id);
  try {
    const response = await api.get(`/users/${id}`);
    return response.data;
  } catch (error) {
    console.error("Error fetching user by ID:", error);
  }
}
