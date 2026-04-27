'use client';
import {
    Pagination,
    PaginationContent,
    PaginationEllipsis,
    PaginationItem,
    PaginationLink,
    PaginationNext,
    PaginationPrevious,
} from "@/components/ui/pagination"

import { useRouter, useSearchParams } from "next/navigation";

interface PaginationControlProps {
    currentPage: number;
    totalPages: number;
    hasNextPage?: boolean;
    hasPrevPage?: boolean;
}

export function PaginationControl({
    currentPage,
    totalPages,
    hasPrevPage,
    hasNextPage
}: PaginationControlProps) {
    const router = useRouter();
    const searchParams = useSearchParams();
    const page = currentPage;
    const showCurrentPage = currentPage > 2 && currentPage < totalPages - 1; // Show current page if it's not the first two or last two pages
    const showMiddleEllipsis = currentPage > 3 && currentPage < totalPages - 2; // Show ellipsis if there are more than 3 pages before or after the current page


    const handlePageChange = (newPage: number) => {
        // This is a placeholder. In a real app, you'd likely use Next.js's router to navigate to the new page.
        console.log("Page changed to:", newPage);
        router.push(`?${new URLSearchParams({ ...Object.fromEntries(searchParams.entries()), page: newPage.toString() })}`);
    }

    return (
        <Pagination>
            <PaginationContent>

                {
                    hasPrevPage && (
                        <PaginationItem>
                            <PaginationPrevious href="#" onClick={() => handlePageChange(page - 1)} />
                        </PaginationItem>)
                }

                <PaginationItem>
                    <PaginationLink href="#" onClick={() => handlePageChange(1)} isActive={currentPage === 1}>
                        1
                    </PaginationLink>
                    <PaginationLink href="#" onClick={() => handlePageChange(2)} isActive={currentPage === 2}>
                        2
                    </PaginationLink>
                </PaginationItem>

                {
                    showCurrentPage && (
                        <>
                            {showMiddleEllipsis
                                && (
                                    <PaginationItem>
                                        <PaginationEllipsis />
                                    </PaginationItem>
                                )}
                            <PaginationItem>
                                <PaginationLink href="#" isActive>
                                    {currentPage}
                                </PaginationLink>
                            </PaginationItem>
                        </>
                    )
                }
                {hasNextPage
                    && (
                        <PaginationItem>
                            <PaginationEllipsis />
                        </PaginationItem>
                    )
                }

                <PaginationItem>
                    <PaginationLink href="#" onClick={() => handlePageChange(totalPages - 1)} isActive={currentPage === totalPages - 1}>
                        {totalPages - 1}
                    </PaginationLink>
                </PaginationItem>

                <PaginationItem>
                    <PaginationLink href="#" onClick={() => handlePageChange(totalPages)} isActive={currentPage === totalPages}>
                        {totalPages}
                    </PaginationLink>
                </PaginationItem>
                {hasNextPage
                    && (

                        <PaginationItem>
                            <PaginationNext href="#" onClick={() => handlePageChange(page + 1)} />
                        </PaginationItem>

                    )}
            </PaginationContent>
        </Pagination >
    )
}
