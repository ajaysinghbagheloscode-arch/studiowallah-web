import { Suspense } from "react"
import Link from "next/link"
import { ArrowLeft, Star } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Separator } from "@/components/ui/separator"
import { Skeleton } from "@/components/ui/skeleton"
import { ProductGallery } from "@/components/product-gallery"
import { ProductVariantSelector } from "@/components/product-variant-selector"
import { ProductQuantitySelector } from "@/components/product-quantity-selector"
import { ProductReviews } from "@/components/product-reviews"
import { ProductAddToCart } from "@/components/product-add-to-cart"
import { ProductAddToWishlist } from "@/components/product-add-to-wishlist"
import { getProductById, getRelatedProducts } from "@/lib/api"
import { ProductCard } from "@/components/product-card"

export default async function ProductPage({ params }: { params: { id: string } }) {
  const product = await getProductById(params.id)
  const relatedProducts = await getRelatedProducts(params.id)

  if (!product) {
    return (
      <div className="container px-4 md:px-6 py-10 text-center">
        <h1 className="text-2xl font-bold">Product not found</h1>
        <p className="mt-2 text-muted-foreground">
          The product you are looking for does not exist or has been removed.
        </p>
        <Button asChild className="mt-4">
          <Link href="/products">
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back to Products
          </Link>
        </Button>
      </div>
    )
  }

  return (
    <div className="container px-4 md:px-6 py-6">
      <Link
        href="/products"
        className="inline-flex items-center text-sm font-medium text-muted-foreground hover:text-foreground mb-6"
      >
        <ArrowLeft className="mr-1 h-4 w-4" />
        Back to Products
      </Link>
      <div className="grid md:grid-cols-2 gap-8 lg:gap-12">
        <ProductGallery images={product.images} />
        <div className="space-y-6">
          <div>
            <h1 className="text-3xl font-bold">{product.title}</h1>
            <div className="flex items-center gap-4 mt-2">
              <div className="flex items-center">
                {Array(5)
                  .fill(0)
                  .map((_, i) => (
                    <Star
                      key={i}
                      className={`h-5 w-5 ${i < 4 ? "fill-primary text-primary" : "fill-muted text-muted-foreground"}`}
                    />
                  ))}
                <span className="ml-2 text-sm text-muted-foreground">(24 reviews)</span>
              </div>
            </div>
          </div>
          <div className="text-3xl font-bold">${product.variants[0]?.price.toFixed(2)}</div>
          <p className="text-muted-foreground">{product.description}</p>
          <Separator />
          <ProductVariantSelector variants={product.variants} />
          <ProductQuantitySelector />
          <div className="flex flex-col sm:flex-row gap-2">
            <ProductAddToCart product={product} />
            <ProductAddToWishlist product={product} />
          </div>
          <Separator />
          <div className="space-y-2">
            <h3 className="font-medium">Product Details</h3>
            <ul className="list-disc list-inside text-sm text-muted-foreground space-y-1">
              <li>High-quality materials</li>
              <li>Thoughtfully designed</li>
              <li>Perfect for gifting</li>
              <li>Satisfaction guaranteed</li>
            </ul>
          </div>
        </div>
      </div>
      <Separator className="my-10" />
      <ProductReviews productId={params.id} />
      <Separator className="my-10" />
      <div className="space-y-4">
        <h2 className="text-2xl font-bold">You May Also Like</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          <Suspense fallback={<ProductSkeletons count={4} />}>
            {relatedProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </Suspense>
        </div>
      </div>
    </div>
  )
}

function ProductSkeletons({ count }: { count: number }) {
  return (
    <>
      {Array(count)
        .fill(0)
        .map((_, i) => (
          <div key={i} className="space-y-2">
            <Skeleton className="h-[200px] w-full rounded-lg" />
            <Skeleton className="h-4 w-full" />
            <Skeleton className="h-4 w-24" />
            <Skeleton className="h-4 w-16" />
          </div>
        ))}
    </>
  )
}
