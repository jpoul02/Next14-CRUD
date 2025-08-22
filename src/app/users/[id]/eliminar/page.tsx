"use client";

import { deleteUser } from "@/services/userServices";
import { Button } from "@/components/ui/button";
import { AlertTriangle } from "lucide-react";
import { useParams, useRouter } from "next/navigation";

export default function DeleteUserPage() {
  const router = useRouter();
  const params = useParams();

  const handleDelete = async () => {
    if (!params.id) return;
    await deleteUser(params.id as string);
    router.push("/users");
  };

  return (
    <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50">
      <div className="bg-white p-6 rounded-lg shadow-lg w-full max-w-md text-center">
        <div className="flex justify-between items-center border-b pb-3">
          <h2 className="text-xl font-semibold">Eliminar Usuario</h2>
        </div>

        <div className="flex flex-col items-center mt-4">
          <AlertTriangle size={48} className="text-red-600" />
          <p className="mt-2 text-gray-700">¿Estás seguro de que quieres eliminar este usuario?</p>
        </div>

        <div className="mt-6 flex justify-center space-x-4">
          <Button variant="secondary" onClick={() => router.push("/users")}>Cancelar</Button>
          <Button variant="destructive" onClick={handleDelete}>Eliminar</Button>
        </div>
      </div>
    </div>
  );
}
