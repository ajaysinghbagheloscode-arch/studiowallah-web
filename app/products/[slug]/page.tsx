"use client"

import { useEffect, useState } from "react"
import Link from "next/link"
import { ArrowLeft, Star, Download } from "lucide-react"
import { Separator } from "@/components/ui/separator"
import { Skeleton } from "@/components/ui/skeleton"
import { ProductGallery } from "@/components/product-gallery"
import { ProductReviews } from "@/components/product-reviews"
import { ProductAddToCart } from "@/components/product-add-to-cart"
import { ProductAddToWishlist } from "@/components/product-add-to-wishlist"
import { ProductCard } from "@/components/product-card"
import { useParams } from "next/navigation"
import { apiClient } from "@/utils/FetchNodeServices"
import ReactMarkdown from "react-markdown"
import remarkGfm from "remark-gfm"
import { Product } from "@/types"
import {
  Accordion,
  AccordionItem,
  AccordionTrigger,
  AccordionContent,
} from "@/components/ui/accordion"
import { Button } from "@/components/ui/button"

export default function ProductPageClient() {
  const { slug } = useParams()
  const [product, setProduct] = useState<Product | null>(null)
  const [relatedProducts, setRelatedProducts] = useState<Product[]>([])

  const fetchSpecificProductByProductSlug = async () => {
    try {
      const res = await apiClient("GET", `/api/product/slug/${slug}`, null)
      const resRelatedProducts = await apiClient("GET", `/api/product?pagination=true&page=1&limit=4`, null)

      if (res.ok) {
        setProduct(res.data)
      } else {
        console.error(res.message)
      }

      if (resRelatedProducts.ok) {
        setRelatedProducts(resRelatedProducts.data)
      } else {
        console.error(resRelatedProducts.message)
      }
    } catch (e) {
      console.error(e)
    }
  }

  useEffect(() => {
    fetchSpecificProductByProductSlug()
  }, [slug])

  if (!product) {
    return (
      <div className="container px-4 md:px-6 py-10">
        <ProductSkeletons count={4} />
      </div>
    )
  }

  return (
    <div className="container px-4 md:px-6 py-6">
      <Link
        href="/products"
        className="inline-flex items-center text-sm font-medium  hover:text-foreground mb-6"
      >
        <ArrowLeft className="mr-1 h-4 w-4" />
        Back to Products
      </Link>

      <div className="grid md:grid-cols-2 gap-8 lg:gap-12">
        <ProductGallery images={product.images} />
        <div className="space-y-6">
          <h1 className="text-3xl font-bold">{product.title}</h1>
          <div className="flex items-center gap-4 mt-2">
            <div className="flex items-center">
              {Array(5).fill(0).map((_, i) => (
                <Star key={i} className={`h-5 w-5 ${i < 4 ? "fill-primary text-primary" : "fill-muted "}`} />
              ))}
              <span className="ml-2 text-sm ">(24 reviews)</span>
            </div>
          </div>

          <p className="text-sm ">In Stock: {product.stock}</p>
          <p className="text-sm ">Category: {product.category.name}</p>
          <p className="text-md font-bold">₹ {product.price.toFixed(2)}</p>

          <Separator />

          <div className="space-y-2">
            <h3 className="font-medium">Product Details</h3>
            <div className="bg-white text-black rounded-lg markdown-content ">
              <ReactMarkdown remarkPlugins={[remarkGfm]}>
                {product?.description}
              </ReactMarkdown>
            </div>
          </div>

          {product.pdf && (
            <div className="pt-4">
              <Button asChild className="flex items-center gap-2">
                <a href={product.pdf} target="_blank" rel="noopener noreferrer">
                  <Download className="h-4 w-4" />
                  Download Brochure (PDF)
                </a>
              </Button>
            </div>
          )}

          <div className="flex flex-col sm:flex-row gap-2">
            <ProductAddToCart product={product} />
            <ProductAddToWishlist product={product} />
          </div>
        </div>
      </div>

      <Separator className="my-10" />

      {product.faqs && product.faqs.length > 0 && (
        <div className="space-y-4">
          <h2 className="text-2xl font-bold">Frequently Asked Questions ({product.faqs.length})</h2>
          <Accordion type="single" collapsible className="w-full">
            {product.faqs.map((faq, index) => (
              <AccordionItem key={faq._id || index} value={`faq-${index}`}>
                <AccordionTrigger>{faq.question}</AccordionTrigger>
                <AccordionContent>{faq.answer}</AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      )}

      <Separator className="my-10" />

      <ProductReviews slug={slug as string} />
      <Separator className="my-10" />

      <div className="space-y-4">
        <h2 className="text-2xl font-bold">You May Also Like</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {relatedProducts.length > 0 ? (
            relatedProducts.map((product) => <ProductCard key={product._id} product={product} />)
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
      {Array(count).fill(0).map((_, i) => (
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
