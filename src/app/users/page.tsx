import { Button } from "@/components/ui/button";
import UserCard from "@/components/UserCard";
import Link from "next/link";
import { getUsers } from "../../services/userServices";

export default async function UsersPage() {
    const users = await getUsers();

    return (
        <div className="p-6">
            <div className="flex justify-between items-center mb-6">
                <h1 className="text-2xl font-semibold">Panel de Usuarios</h1>
                <Link href="/user/create">
                    <Button variant="default">+ Agregar usuario</Button>
                </Link>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-3 gap-6 justify-items-center">
                {users?.map((user) => (
                    <div key={user.id}>
                        <UserCard user={{ ...user, id: Number(user.id) }} />
                    </div>
                ))}
            </div>
        </div>
    )
}