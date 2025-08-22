"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Calendar, MapPin } from "lucide-react";
import Link from "next/link";
import { User } from "@/types/user";

interface UserCardProps {
    user: User;
}

const UserCard = ({ user }: UserCardProps) => {
    return (
        <Card className=" shadow-md">
            <CardHeader>
                <CardTitle className="text-xl">{user.name}</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
                <div className="flex items-center gap-2">
                    <MapPin size={16} />
                    <div>
                        <p className="flex items-center text-sm gap-2 text-gray-500"> {user.city} </p>
                        <p className="text-gray-500 text-sm">{user.address}</p>
                    </div>
                </div>
                <p className="flex items-center gap-2 text-gray-600">
                    <Calendar size={16} /> {new Date(user.dateBirthday).toLocaleDateString()}
                </p>
                <div className="flex space-x-2 mt-4">
                    <Link href={`/user/${user.id}`}>
                        <Button variant="outline">Ver detalles</Button>
                    </Link>
                    <Link href={`/user/update/${user.id}`}>
                        <Button variant="outline">Editar</Button>
                    </Link>
                    <Link href={`/users/${user.id}/eliminar`}>
                        <Button variant="destructive">Eliminar</Button>
                    </Link>
                </div>
            </CardContent>
        </Card>
    );
};

export default UserCard;
