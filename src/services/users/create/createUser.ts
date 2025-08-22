"use server";

import { api } from "@/lib/axios-config";
import { actionClient } from "@/lib/safe-actions";
import { formSchemaUser } from "@/validations/validation-user";
import { revalidatePath } from "next/cache";

export const CreateUserAction = actionClient
  .inputSchema(formSchemaUser)
  .action(async ({ parsedInput: { name, address, city, dateBirthday } }) => {
    const response = await api.post("/users", {
      name,
      address,
      city,
      dateBirthday,
    });

    revalidatePath("/users");
    return response.data;
  });
