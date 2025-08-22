import { z } from "zod";

export const formSchemaUserUpdate = z.object({
  name: z.string().min(1, "El nombre es obligatorio").optional(),
  address: z.string().min(1, "La dirección es obligatoria").optional(),
  city: z.string().min(1, "La ciudad es obligatoria").optional(),
  dateBirthday: z.date().optional(),
  id: z.string().uuid("El ID debe ser un UUID válido"),
});

export type formValuesUserUpdate = z.infer<typeof formSchemaUserUpdate>;
