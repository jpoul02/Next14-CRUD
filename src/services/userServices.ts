/* eslint-disable @typescript-eslint/no-unused-vars */
import { api } from "@/lib/axios-config";
import axios from "axios";

const API_URL = "https://67467cc2512ddbd807fbf8bc.mockapi.io/api/v1/users";

export interface User {
  id: string;
  name: string;
  city: string;
  address: string;
  dateBirthday: string;
}

export async function getUsers(): Promise<User[] | undefined> {
  try {
    const response = await axios.get(API_URL);
    console.log(response.data);
    return response.data;
  } catch (error) {
    throw new Error("Error al obtener los usuarios");
  }
}

export async function getUserById(id: string) {
  try {
    const response = await api.get(`${API_URL}/${id}`);
    return response.data;
  } catch (error) {
    throw new Error(`Error al obtener el usuario: ${error}`);
  }
}

export async function createUser(userData: {
  name: string;
  city: string;
  address: string;
  dateBirthday: string;
}) {
  try {
    const response = await axios.post(API_URL, userData);
    return response.data;
  } catch (error) {
    throw new Error("Error al crear el usuario");
  }
}

export async function updateUser(
  id: string,
  userData: {
    name: string;
    city: string;
    address: string;
    dateBirthday: string;
  }
) {
  try {
    const response = await axios.put(`${API_URL}/${id}`, userData);
    return response.data;
  } catch (error) {
    throw new Error("Error al actualizar el usuario");
  }
}

export async function deleteUser(id: string) {
  try {
    const response = await axios.delete(`${API_URL}/${id}`);
    return response.data;
  } catch (error) {
    throw new Error("Error al eliminar el usuario");
  }
}
