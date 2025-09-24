// export default function ProductList() {
//     return <h1>프로덕트 디테일 페이지</h1>
// }

export default async function ProductList({
    params,
}: {
    params: Promise<{productId: string}>;
}) {
    const { productId } = await params;
    return <h1>프로덕트 디테일 페이지 {productId}</h1>
}