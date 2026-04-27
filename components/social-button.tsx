import React from "react";
import { Button } from "@/components/ui/button";

interface SocialButtonProps {
    children: React.ReactNode;
    action: () => void;

}

export default function SocialAuthButton({ children, action }: SocialButtonProps) {
    return (
        <Button onClick={action} size="sm" variant={"outline"} className="w-full font-normal">
            {children}
        </Button>
    )
}
