import { Card, CardContent, CardFooter } from "@/components/ui/card";

import {
    Accordion,
    AccordionContent,
    AccordionItem,
    AccordionTrigger,
} from "@/components/ui/accordion"

import {
    FilterIcon,
} from "lucide-react"
import { ProgressControlled } from "@/components/progress-controlled";

import { CheckboxBasic } from "@/components/checkbox-group";
import { Button } from "@/components/ui/button";
export default async function PropertyFilter() {
    return (
        <Card className="max-h-112.5 max-w-72.5 min-w-72.5  mr-5">
            <CardContent className="flex flex-col">
                <div className="flex">
                    <FilterIcon className="mr-2" />
                    <h1 className="text-xl">Filter</h1>
                </div>
                <Accordion
                    type="single"
                    collapsible
                    defaultValue="price"
                    className="max-w-lg"
                >
                    <AccordionItem value="price">
                        <AccordionTrigger>Price Range</AccordionTrigger>
                        <AccordionContent>
                            <ProgressControlled />
                        </AccordionContent>
                    </AccordionItem>
                    <AccordionItem value="propType">
                        <AccordionTrigger>Property Type</AccordionTrigger>
                        <AccordionContent>
                            <div className="grid grid-cols-2 gap-2">
                                <CheckboxBasic label="Apartment" />
                                <CheckboxBasic label="House" />
                                <CheckboxBasic label="Condo" />
                            </div>
                        </AccordionContent>
                    </AccordionItem>
                    <AccordionItem value="status">
                        <AccordionTrigger>Status</AccordionTrigger>
                        <AccordionContent>
                            <div className="grid grid-cols-2 gap-2">
                                <CheckboxBasic label="Available" />
                                <CheckboxBasic label="Pending" />
                                <CheckboxBasic label="Verified" />
                            </div>
                        </AccordionContent>
                    </AccordionItem>
                </Accordion>
            </CardContent>
            <CardFooter className="flex justify-end">
                <Button className="w-full">Apply filter</Button>
            </CardFooter>
        </Card>
    )
}