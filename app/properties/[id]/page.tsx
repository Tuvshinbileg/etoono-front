export default async function PropertyPage({ params }: {
    params: Promise<{ id: string }>
}) {
    const { id } = await params;
    return <div className="border border-red-500 p-5">Property ID: {id}</div>;
}