"use server";

import { api } from "@/lib/axios-config";
import { actionClient } from "@/lib/safe-actions";
import { formSchemaUserUpdate } from "@/validations/validation-user-update";
import { revalidatePath } from "next/cache";

export const updateUserAction = actionClient
  .inputSchema(formSchemaUserUpdate)
  .action(async ({ parsedInput, clientInput }) => {
    const { id } = clientInput;
    const { name, address, city, dateBirthday } = parsedInput;

    const response = await api.put(`/users/${id}`, {
      name,
      address,
      city,
      dateBirthday,
    });

    revalidatePath(`/users`);

    return response.data;
  });
