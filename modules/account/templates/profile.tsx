import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
interface ProfileProps {
    email: string
    username: string
    firstName: string
    lastName: string
    phone: string
}
export default function ProfileInfo({ email, firstName, lastName, phone, username }: ProfileProps) {
    return (
        <div className="flex flex-col gap-5">
            <h2 data-slot="page-section-title" className="heading-section">Profile information</h2>
            <Card className="w-full border-radius-0 rounded-lg shadow-none gap-0 p-0">
                <div className="flex flex-col">

                    <div className="flex py-4 justify-between px-4 border-b last:border-none">
                        <div className="flex flex-col">
                            <Label htmlFor="username">Username</Label>
                        </div>
                        <div className="flex">
                            <Input
                                id="username"
                                type="text"
                                placeholder="Username"
                                className="text-muted-foreground"
                                required
                                value={username}
                            />
                        </div>
                    </div>
                    <div className="flex py-4 justify-between px-4 border-b last:border-none">
                        <div className="flex flex-col">
                            <Label htmlFor="firstname">First name</Label>
                        </div>
                        <div className="flex">
                            <Input
                                id="firstname"
                                type="text"
                                placeholder="First name"
                                className="text-muted-foreground"
                                required
                                value={firstName}
                            />
                        </div>
                    </div>
                    <div className="flex py-4 justify-between px-4 border-b last:border-none">
                        <div className="flex flex-col">
                            <Label htmlFor="lastname">Last name</Label>
                        </div>
                        <div className="flex">
                            <Input
                                id="lastname"
                                type="text"
                                placeholder="Last name"
                                className="text-muted-foreground"
                                required
                                value={lastName}
                            />
                        </div>
                    </div>
                    <div className="flex py-4 justify-between px-4 border-b last:border-none">
                        <div className="flex flex-col">
                            <Label htmlFor="email">Email</Label>
                            <Label className="text-sm font-normal text-muted-foreground mt-1">Primary email is used</Label>
                        </div>
                        <div className="flex">
                            <Input
                                id="email"
                                type="email"
                                placeholder="m@example.com"
                                required
                                value={email}
                            />
                        </div>
                    </div>
                    <div className="flex py-4 justify-end px-4 border-b last:border-none">
                        <div className="flex">
                            <Button className="text-sm" variant="outline">save</Button>
                        </div>
                    </div>
                </div>
            </Card>

        </div>
    )

}