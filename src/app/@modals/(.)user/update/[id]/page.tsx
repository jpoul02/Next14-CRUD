import { SlotDialog } from "@/components/ui/slot-dialog";
import { UserUpdateForm } from "@/containers/user/update/UserUpdateForm";
import { getUserById } from "@/services/users/get/getUserById";

export default async function UpdateUserPage({ params }: { params: { id: string } }) {
    const user = await getUserById(Number(params.id));
    return (
        <SlotDialog>
            <>
                <h2>ACTUALIZAR USUARIO</h2>
                <div>
                    <UserUpdateForm
                        id={params.id}
                        user={user ? user : undefined}
                    />
                </div>
            </>
        </SlotDialog>
    )
}