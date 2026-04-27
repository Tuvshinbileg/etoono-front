
import { Label } from "@/components/ui/label";
import { createClient } from "@/lib/supabase/server";
import ProfileInfo from "@/modules/account/templates/profile";

export default async function ProfilePage() {
    const supabase = await createClient();

    // You can also use getUser() which will be slower.
    const { data } = await supabase.auth.getClaims();

    const user = data?.claims;

    return (
        <div className="mx-auto w-full @container px-6 xl:px-10 max-w-3xl">
            <div data-slot="page-header-summary" className="flex flex-col gap-1 mb-5">
                <h1 data-slot="page-header-title" className="heading-title">Preferences</h1>
                <div data-slot="page-header-description" className="text-muted-foreground">
                    <Label className="text-muted-foreground font-normal">Manage your account profile, connections, and dashboard experience. </Label>
                </div>
            </div>
            {user ? (
                <ProfileInfo
                    {...user}
                    username={user.username ?? ""}
                    firstName={user.firstName ?? ""}
                    lastName={user.lastName ?? ""}
                    email={user.email ?? ""}
                    phone={user.phone ?? ""}
                />
            ) : (
                <div>You need to be signed in to view your profile.</div>
            )}
        </div>
    );
}