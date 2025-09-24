
import { notFound } from "next/navigation";

export default async function ProductReview({
    params,
}: {
    params: Promise<{productId: string; reviewId: string}>;
}) {
    const { productId, reviewId } = await params;
    if (parseInt(reviewId) > 1000) {
        notFound();
    }
    return <h1>프로덕트 디테일 페이지 {productId}의 리뷰 디테일 페이지 {reviewId}</h1>
}



