"use client"

import { useEffect, useState } from "react"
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
import { ProductCard } from "@/components/product-card"

import { useParams } from "next/navigation"
import { apiClient } from "@/utils/FetchNodeServices"

export default function ProductPageClient() {
  const { id } = useParams()
  const [product, setProduct] = useState()
  const [relatedProducts, setRelatedProducts] = useState()
  const fetchSpecificProductByProductid = async()=>{
    try{
      const res = await apiClient("GET", `/api/product/${id}`, null);
      const resRelatedProducts = await apiClient("GET", `/api/product?pagination=true&page=${1}&limit=${4}}`, null);
      if(resRelatedProducts.ok)
      {
        setRelatedProducts(resRelatedProducts.data)
      }else{
        console.log(resRelatedProducts.message)
      }
      console.log("XXXXXXXXXXXXXX:",res.data)
      if(res.ok)
      {
        setProduct(res.data)
      }else{
        console.log(res.message)
      }
    }catch(e)
    {
      console.log(e)
    }finally{

    }
  }

  useEffect(() => {
    fetchSpecificProductByProductid()
  }, [id])

  if (!product) {
    return (
      <div className="container px-4 md:px-6 py-10">
        <div className="grid md:grid-cols-2 gap-8 lg:gap-12">
          <div className="space-y-2">
            <Skeleton className="h-[400px] w-full rounded-lg" />
          </div>
          <div className="space-y-6">
            <Skeleton className="h-10 w-3/4" />
            <div className="flex items-center gap-4 mt-2">
              <Skeleton className="h-5 w-32" />
            </div>
            <Skeleton className="h-8 w-24" />
            <Skeleton className="h-4 w-full" />
            <Separator />
            <Skeleton className="h-10 w-full" />
            <Skeleton className="h-10 w-full" />
            <div className="flex gap-2">
              <Skeleton className="h-10 w-full" />
              <Skeleton className="h-10 w-full" />
            </div>
            <Separator />
            <Skeleton className="h-4 w-40" />
            <Skeleton className="h-4 w-64" />
            <Skeleton className="h-4 w-52" />
            <Skeleton className="h-4 w-48" />
          </div>
        </div>
        <Separator className="my-10" />
        <Skeleton className="h-8 w-40 mb-4" />
        <ProductSkeletons count={4} />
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
        <ProductGallery images={product.image} />
        <div className="space-y-6">
          <h1 className="text-3xl font-bold">{product.title}</h1>
          <div className="flex items-center gap-4 mt-2">
            <div className="flex items-center">
              {Array(5)
                .fill(0)
                .map((_, i) => (
                  <Star
                    key={i}
                    className={`h-5 w-5 ${
                      i < 4 ? "fill-primary text-primary" : "fill-muted text-muted-foreground"
                    }`}
                  />
                ))}
              <span className="ml-2 text-sm text-muted-foreground">(24 reviews)</span>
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
      <ProductReviews productId={id as string} />
      <Separator className="my-10" />
      <div className="space-y-4">
        <h2 className="text-2xl font-bold">You May Also Like</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {relatedProducts?.length > 0 ? (
            relatedProducts?.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))
          ) : (
            <ProductSkeletons count={4} />
          )}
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
