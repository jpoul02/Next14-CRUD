"use client";

import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { getUserById, updateUser, User } from "@/services/userServices";
import { useParams } from "next/navigation";
import { UserForm } from "@/components/UserForm";

export default function EditUserPage() {
    const router = useRouter();
    const params = useParams();
    const userId = params.id as string;
    const [user, setUser] = useState<User | null>(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        if (!userId) return;

        const fetchUser = async () => {
            try {
                const data = await getUserById(userId);
                setUser(data);
            } catch (error) {
                console.error("Error al obtener usuario:", error);
            } finally {
                setLoading(false);
            }
        };

        fetchUser();
    }, [userId]);

    const handleSave = async (updatedUser: User) => {
        await updateUser(userId, updatedUser);
        router.push("/users");
    };

    console.log(user);

    return (
        <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50">
            <div className="bg-white p-6 rounded-lg shadow-lg w-full max-w-md">
                <div className="flex justify-between items-center border-b pb-3">
                    <h2 className="text-xl font-semibold">Editar Usuario</h2>
                </div>

                {loading ? (
                    <p className="text-gray-500 mt-4">Cargando datos del usuario...</p>
                ) : (
                    user && (
                        <UserForm
                            initialData={user}
                            onSave={handleSave}
                            onClose={() => router.push("/users")}
                        />
                    )
                )}
            </div>
        </div>
    );
}
