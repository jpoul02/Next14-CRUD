"use client";

import { createUser, updateUser, User } from "@/services/userServices";
import { useRouter } from "next/navigation";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { DialogFooter } from "@/components/ui/dialog";
import React, { useEffect, useState } from "react";

interface UserFormProps {
    onSave: (userData: User) => Promise<void>;
    initialData?: User;
    onClose: () => void;
}

export const UserForm = ({ initialData, onClose }: UserFormProps) => {
    const [loading, setLoading] = useState(false);
    const router = useRouter();

    const [formData, setFormData] = useState({
        id: "",
        name: "",
        city: "",
        address: "",
        dateBirthday: "",
    });

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    }

    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        setLoading(true);

        try {
            if (formData.id) {
                await updateUser(formData.id, formData);
            } else {
                await createUser(formData);
            }
            router.refresh();
            onClose();
        } catch (error) {
            console.error("Error al guardar el usuario", error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        if (initialData) {
            setFormData(initialData);
        }
    }, [initialData]);

    return (
        <form onSubmit={handleSubmit} >
            <div className="space-y-4 mt-4">
                <div>
                    <label className="block text-sm font-medium text-gray-700">Nombre</label>
                    <Input type="text" name="name" value={formData.name} onChange={handleChange} required />
                </div>
                <div>
                    <label className="block text-sm font-medium text-gray-700">Ciudad</label>
                    <Input type="text" name="city" value={formData.city} onChange={handleChange} required />
                </div>
                <div>
                    <label className="block text-sm font-medium text-gray-700">Dirección</label>
                    <Input type="text" name="address" value={formData.address} onChange={handleChange} required />
                </div>
                <div>
                    <label className="block text-sm font-medium text-gray-700">Fecha de Nacimiento</label>
                    <Input type="date" className="w-full mt-1 p-2 border rounded-lg pr-10" name="dateBirthday" value={formData.dateBirthday} onChange={handleChange} required />

                </div>
            </div>
            <DialogFooter className="mt-4">
                <Button variant="secondary" type="button" onClick={onClose}>
                    Cancelar
                </Button>
                <Button variant="default" type="submit" disabled={loading}>
                    {loading ? "Guardando..." : "Guardar"}
                </Button>
            </DialogFooter>
        </form>
    )
}