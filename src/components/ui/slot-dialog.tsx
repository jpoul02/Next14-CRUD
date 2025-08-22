"use client";
import { Dialog, DialogContent } from "@/components/ui/dialog";
import { cn } from "@/lib/utils";
import { useRouter } from "next/navigation";

interface SlotDialogProps {
    children: React.ReactNode;
    className?: string;
    hideCloseButton?: boolean;
}

export function SlotDialog({ children, className, hideCloseButton }: SlotDialogProps) {
    const router = useRouter();

    return (

        <Dialog onOpenChange={() => router.back()} defaultOpen>
            <DialogContent aria-describedby={undefined} className={cn(className)} hideCloseButton={hideCloseButton}>
                {children}
            </DialogContent>
        </Dialog>
    );
}
