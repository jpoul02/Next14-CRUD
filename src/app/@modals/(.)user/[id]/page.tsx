import { SlotDialog } from "@/components/ui/slot-dialog";
import { getUserById } from "@/services/users/get/getUserById";
import { calcularEdad } from "@/utils/calularEdad";
import { Calendar, MapPin } from "lucide-react";

export default async function UserDetails({ params }: { params: { id: number } }) {
    console.log("Fetching user with ID:", params.id);
    const user = await getUserById(params.id);
    console.log(user);
    return (
        <SlotDialog>
            <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50">
                <div className="bg-white p-6 rounded-lg shadow-lg w-full max-w-md">
                    <div className="flex justify-between items-center border-b pb-3">
                        <h2 className="text-xl font-semibold">Detalles del Usuario</h2>
                    </div>

                    <div className="flex flex-col items-center mt-4">
                        <div className="w-16 h-16 flex items-center justify-center bg-gray-200 rounded-full text-xl font-bold text-black-600">
                            {user?.name.charAt(0).toUpperCase()}
                        </div>
                        <h3 className="mt-2 text-lg font-semibold">{user?.name}</h3>
                        <p className="text-gray-500">Usuario #{user?.id}</p>
                    </div>

                    <div className="mt-6 space-y-4">
                        <div className="p-4 bg-gray-100 rounded-lg flex items-start gap-3">
                            <MapPin size={18} className="text-black-600 mt-1" />
                            <div>
                                <p className="text-gray-700">{user?.address}</p>
                                <p className="text-gray-500">{user?.city}</p>
                            </div>
                        </div>

                        <div className="p-4 bg-gray-100 rounded-lg flex items-start gap-3">
                            <Calendar size={18} className="text-black-600 mt-1" />
                            <div>
                                <p className="text-gray-700">
                                    {user?.dateBirthday
                                        ? new Date(user.dateBirthday).toLocaleDateString("es-ES", { day: "numeric", month: "long", year: "numeric" })
                                        : "Fecha de nacimiento no disponible"}
                                </p>
                                <p className="text-gray-500">{calcularEdad(user?.dateBirthday ? user.dateBirthday.toString() : "")} años</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </SlotDialog>
    )
}