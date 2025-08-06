"use client"
import { useEffect, useState, use } from "react"
import Link from "next/link"
import { ArrowLeft } from "lucide-react"
import { ProductCard } from "@/components/product-card"
import { Skeleton } from "@/components/ui/skeleton"
import { apiClient } from "@/utils/FetchNodeServices"


export default function CategoryPage({ params }: { params: Promise<{ id: string }> }) {
  const resolvedParams = use(params)
  const [category, setCategory] = useState<{ name: string; description: string; products:[] } | null>(null)
  const [loading, setLoading] = useState<boolean>(true)

  const fetchCategory = async () => {
    setLoading(true)
    try {
      const response = await apiClient("GET", `/api/category/${resolvedParams.id}`)
      if (response.ok) {
        setCategory(response.data)
      } else {
        alert(response.message)
      }
    } catch (error: any) {
      console.error(error.message)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchCategory()
  }, [resolvedParams.id])

  return (
    <div className="container px-4 md:px-6 py-6">
      <Link
        href="/categories"
        className="inline-flex items-center text-sm font-medium text-muted-foreground hover:text-foreground mb-6"
      >
        <ArrowLeft className="mr-1 h-4 w-4" />
        Back to Categories
      </Link>

      <div className="flex flex-col gap-4 md:gap-8">
        {loading || !category ? (
          <>
            <Skeleton className="h-8 w-64" />
            <Skeleton className="h-6 w-96" />
          </>
        ) : (
          <div>
            <h1 className="text-3xl font-bold tracking-tight">{category.name}</h1>
            <p className="text-muted-foreground">{category.description}</p>
          </div>
        )}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
          {category?.products?.map((product: any) => (
            <ProductCard key={product._id} product={product} />
          ))}
        </div>
      </div>
    </div>
  )
}
