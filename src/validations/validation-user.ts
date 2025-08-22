import { z } from "zod";

export const formSchemaUser = z.object({
  name: z.string().min(1, "El nombre es obligatorio"),
  address: z.string().min(1, "La dirección es obligatoria"),
  city: z.string().min(1, "La ciudad es obligatoria"),
  dateBirthday: z.date(),
});

export type formValuesUser = z.infer<typeof formSchemaUser>;
