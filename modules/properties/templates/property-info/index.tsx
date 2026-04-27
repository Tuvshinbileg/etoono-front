"use"
import { Badge } from "@/components/ui/badge"
import {
    Card,
    CardAction,
    CardDescription,
    CardHeader,
    CardTitle,
} from "@/components/ui/card"
import { Label } from "@/components/ui/label"
import { BadgeCheck } from "lucide-react"
import Image from "next/image"
import Link from "next/link"


interface PropertyInfoProps {
    title: string
    price: number,
    location: string,
    description?: string
    id: string
};
export default function PropertyInfo({ price, title, location, id }: PropertyInfoProps) {
    return (
        <Link href={`/properties/${id}`} className="w-full">
            <Card className="relative mx-auto w-full max-w-sm pt-0 transition-all duration-300 hover:-translate-y-1 hover:hard-shadow-y-md">
                <div className="flex">
                    <Image
                        src="/placeholder.svg"
                        alt="Event cover"
                        width={400}
                        height={225}
                        className="relative z-20 aspect-video w-full object-cover brightness-60 grayscale dark:brightness-40 rounded-t-xl"
                    />
                    <Badge variant="secondary" className="focus:ring-2 focus:ring-ring focus:ring-offset-2 absolute right-2 top-2 bg-green-100 text-green-800 hover:bg-green-100/80 z-30">
                        <BadgeCheck data-icon="inline-start" />
                        Verified
                    </Badge>
                </div>

                <CardHeader>
                    <CardAction>
                        <Badge variant="secondary">{price}</Badge>
                    </CardAction>
                    <CardTitle className="font-semibold text-sm">{title}</CardTitle>
                    <CardDescription>
                        <Label className="text-muted-foreground font-normal">{location}</Label>
                    </CardDescription>
                </CardHeader>
            </Card>
        </Link>
    )

}