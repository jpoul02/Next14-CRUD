"use client";

import { createUser } from "@/services/userServices";
import { UserForm } from "@/components/UserForm";
import { useRouter } from "next/navigation";

export default function CreateUserPage() {
  const router = useRouter();

  const handleSave = async (userData: { name: string; city: string; address: string; dateBirthday: string; }) => {
    await createUser(userData);
    router.push("/users");
  };

  return (
    <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50">
      <div className="bg-white p-6 rounded-lg shadow-lg w-full max-w-md">
        <div className="flex justify-between items-center border-b pb-3">
          <h2 className="text-xl font-semibold">Agregar Nuevo Usuario</h2>
        </div>
        <UserForm
          onSave={handleSave}
          onClose={() => router.push("/users")}
          initialData={{ id: "", name: "", city: "", address: "", dateBirthday: "" }}
        />
      </div>
    </div>
  );
}
