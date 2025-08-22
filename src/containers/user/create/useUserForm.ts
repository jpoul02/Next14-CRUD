"use client";

import { formSchemaUser, formValuesUser } from "@/validations/validation-user";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useAction } from "next-safe-action/hooks";
import { CreateUserAction } from "@/services/users/create/createUser";
import { useRouter } from "next/navigation";

export const useUserForm = () => {
  const router = useRouter();

  const form = useForm<formValuesUser>({
    resolver: zodResolver(formSchemaUser),
    defaultValues: {
      name: "",
      city: "",
      address: "",
      dateBirthday: new Date(),
    },
  });

  const { execute } = useAction(CreateUserAction, {
    onExecute({}) {
      alert("Cargando...");
    },
    onSuccess() {
      alert("Usuario guardado exitosamente");
      router.push("/users");
    },
    onError(error) {
      console.error("Error al guardar el usuario:", error);
      alert("Error al guardar el usuario");
    },
  });

  const onSubmit = (data: formValuesUser) => {
    execute({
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
