'use client';

import { Button } from "@/components/ui/button";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { User } from "@/types/user";
import { useUserUpdateForm } from "./useUserUpdateForm";

interface UserUpdateFormProps {
    id: string;
    user?: User;
}

export const UserUpdateForm = ({ id, user }: UserUpdateFormProps) => {
    const {
        form,
        onSubmit,
    } = useUserUpdateForm({
        id,
        name: user?.name,
        city: user?.city,
        address: user?.address,
        dateBirthday: user?.dateBirthday,
    });

    return (
        <Form {...form}>
            <form onSubmit={form.handleSubmit(value => onSubmit({ ...value, id }))}>
                <div className="space-y-4 mt-4">
                    <FormField
                        control={form.control}
                        name="name"
                        render={({ field }) => (
                            <FormItem>
                                <FormLabel>Nombre</FormLabel>
                                <FormControl>
                                    <Input
                                        type="text"
                                        defaultValue={field.value}
                                    />
                                </FormControl>
                                <FormMessage />
                            </FormItem>
                        )}
                    />
                    <FormField
                        name="city"
                        render={({ field }) => (
                            <FormItem>
                                <FormLabel>Ciudad</FormLabel>
                                <FormControl>
                                    <Input type="text" defaultValue={field.value} />
                                </FormControl>
                                <FormMessage />
                            </FormItem>
                        )}
                    />
                    <FormField
                        name="address"
                        render={({ field }) => (
                            <FormItem>
                                <FormLabel>Dirección</FormLabel>
                                <FormControl>
                                    <Input type="text" defaultValue={field.value} />
                                </FormControl>
                                <FormMessage />
                            </FormItem>
                        )}
                    />
                    <FormField
                        name="dateOfBirthday"
                        render={({ field }) => {
                            console.log(field);
                            return (
                                <FormItem>
                                    <FormLabel>Fecha de Nacimiento</FormLabel>
                                    <FormControl>
                                        <Input
                                            type="date"
                                            {...field}
                                            defaultValue={field.value ? field.value.toISOString().split('T')[0] : ''}
                                            onChange={(e) => {
                                                const date = new Date(e.target.value);
                                                field.onChange(date);
                                            }}
                                        />
                                    </FormControl>
                                    <FormMessage />
                                </FormItem>
                            )
                        }}
                    />
                </div>
                <Button type="submit">Guardar Usuario</Button>
            </form>
        </Form>
    )
}