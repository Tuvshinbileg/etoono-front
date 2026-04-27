import SocialAuthButton from "./social-button";
import Image from 'next/image'
import { createClient } from "@/lib/supabase/client";

type provider = "google" | "facebook" | "github" | "twitter"
type providerType = {
    name: provider;
    label: string;
    icon: string;
    size: number;
}

const providers: providerType[] = [
    {
        name: "google",
        label: "Continue with Google",
        icon: "/google.svg",
        size: 20,
    }
]

export default function SocialAuthButtons() {
    function handleOAuthLogin(provider: provider) {
        // Implement your social login logic here
        console.log(`Logging in with ${provider}`);
        createClient().auth.signInWithOAuth({ provider })
    }

    return (
        <div className="flex flex-col gap-2">
            {providers.map((provider) => (
                <SocialAuthButton key={provider.name} action={() => handleOAuthLogin}>
                    <Image
                        src={provider.icon}
                        width={provider.size}
                        height={provider.size}
                        alt={provider.name}
                    />

                    {provider.label}
                </SocialAuthButton>
            ))}
        </div>
    )
}