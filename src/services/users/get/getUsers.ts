import { api } from "@/lib/axios-config";
import { User } from "@/types/user";

export async function getUsers(): Promise<User[] | undefined> {
  try {
    const response = await api.get("/users");
    return response.data;
  } catch (error) {
    console.error("Error fetching users:", error);
  }
}
