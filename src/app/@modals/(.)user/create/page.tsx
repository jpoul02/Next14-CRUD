import { SlotDialog } from "@/components/ui/slot-dialog";
import { UserForm } from "@/containers/user/create/UserForm";

export default async function CreateUserPage() {
    return (
        <SlotDialog>
            <>
                <h2>CREAR USUARIOS</h2>
                <div>
                    <UserForm />
                </div>
            </>
        </SlotDialog>
    );
}