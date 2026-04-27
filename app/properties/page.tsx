import { PaginationControl } from "@/components/pagination-control";
import { createClient } from "@/lib/supabase/server";
import { Suspense } from "react"
import PropertyInfo from "@/modules/properties/templates/property-info";
import { Card } from "@/components/ui/card";
import PropertyFilter from "@/modules/properties/components/filter/Filter";

async function getProperties(currentPage: number) {
    const pageSize = 15;
    const from = (currentPage - 1) * pageSize;
    const to = from + pageSize - 1;

    try {
        const supabase = await createClient();
        console.log(`Fetching properties from ${from} to ${to} (page ${currentPage})`);
        const { error, data, count } = await supabase
            .from("properties")
            .select('*', { count: 'exact' })
            .order('created_at', { ascending: false }) // Always order when paginating!
            .range(from, to);


        if (error) {
            console.error("Error fetching properties:", error);
            throw error
        }

        const totalPages = Math.ceil((count ?? 0) / pageSize)
        return { data, count, totalPages, from, to };
    } catch (error) {
        console.error("Error in getProperties:", error);
        return { data: [], count: 0, totalPages: 0, from, to };
    }
}

export default async function Properties({ searchParams }: {
    searchParams: Promise<{ [key: string]: string | string[] | undefined }>
}) {
    const params = await searchParams;
    const page = params.page || 1
    const { data, count, totalPages, from, to } = await getProperties(Number(page));

    return (
        <div className="flex flex-col p-5">
            <Suspense fallback={<div>Loading properties...</div>}>
                <div className="flex">
                    <PropertyFilter />
                    <div className="flex items-center justify-between mb-5">
                        <div className="grid grid-cols-3 grid-rows-5 gap-4">
                            {data?.map((property) => (
                                <PropertyInfo key={property.id} {...property} />
                            ))}
                        </div>

                    </div>
                </div>
            </Suspense>
            <PaginationControl
                currentPage={Number(page)}
                totalPages={totalPages}
                hasNextPage={to < (count ?? 0) - 1}
                hasPrevPage={from > 0}
            />
        </div>
    );
} 