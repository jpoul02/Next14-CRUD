"use client";

import { updateUserAction } from "@/services/users/update/updateUser";
import {
  formSchemaUserUpdate,
  formValuesUserUpdate,
} from "@/validations/validation-user-update";
import { zodResolver } from "@hookform/resolvers/zod";
import { useAction } from "next-safe-action/hooks";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";

export const useUserUpdateForm = (defaultValues: formValuesUserUpdate) => {
  const router = useRouter();

  const form = useForm<formValuesUserUpdate>({
    resolver: zodResolver(formSchemaUserUpdate),
    defaultValues,
  });

  const { execute } = useAction(updateUserAction, {
    onExecute({}) {
      alert("Cargando...");
    },
    onSuccess() {
      alert("Usuario actualizado correctamente");
      router.push("/users");
    },
    onError(error) {
      console.error("Error al actualizar el usuario:", error);
      alert("Error al actualizar el usuario");
    },
  });

  const onSubmit = (data: formValuesUserUpdate) => {
    execute({
      id: data.id,
      name: data.name,
      city: data.city,
      address: data.address,
      dateBirthday: data.dateBirthday,
    });
  };

  return {
    form,
    onSubmit,
  };
};
