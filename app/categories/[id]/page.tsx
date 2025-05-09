// import { Suspense } from "react"
// import Link from "next/link"
// import { ArrowLeft } from "lucide-react"

// import { Button } from "@/components/ui/button"
// import { Skeleton } from "@/components/ui/skeleton"
// import { ProductCard } from "@/components/product-card"
// import { getCategoryById, getProducts } from "@/lib/api"

// export default async function CategoryPage({ params }: { params: { id: string } }) {
//   const category = await getCategoryById(params.id)
//   const products = await getProducts({ category: params.id })

//   if (!category) {
//     return (
//       <div className="container px-4 md:px-6 py-10 text-center">
//         <h1 className="text-2xl font-bold">Category not found</h1>
//         <p className="mt-2 text-muted-foreground">
//           The category you are looking for does not exist or has been removed.
//         </p>
//         <Button asChild className="mt-4">
//           <Link href="/categories">
//             <ArrowLeft className="mr-2 h-4 w-4" />
//             Back to Categories
//           </Link>
//         </Button>
//       </div>
//     )
//   }

//   return (
//     <div className="container px-4 md:px-6 py-6">
//       <Link
//         href="/categories"
//         className="inline-flex items-center text-sm font-medium text-muted-foreground hover:text-foreground mb-6"
//       >
//         <ArrowLeft className="mr-1 h-4 w-4" />
//         Back to Categories
//       </Link>
//       <div className="flex flex-col gap-4 md:gap-8">
//         <div>
//           <h1 className="text-3xl font-bold tracking-tight">{category.name}</h1>
//           <p className="text-muted-foreground">{category.description}</p>
//         </div>
//         <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
//           <Suspense fallback={<ProductSkeletons count={8} />}>
//             {products.length > 0 ? (
//               products.map((product) => <ProductCard key={product.id} product={product} />)
//             ) : (
//               <div className="col-span-full text-center py-12">
//                 <h2 className="text-xl font-semibold">No products found</h2>
//                 <p className="text-muted-foreground mt-2">
//                   We couldn't find any products in this category. Check back later!
//                 </p>
//               </div>
//             )}
//           </Suspense>
//         </div>
//       </div>
//     </div>
//   )
// }

// function ProductSkeletons({ count }: { count: number }) {
//   return (
//     <>
//       {Array(count)
//         .fill(0)
//         .map((_, i) => (
//           <div key={i} className="space-y-2">
//             <Skeleton className="h-[200px] w-full rounded-lg" />
//             <Skeleton className="h-4 w-full" />
//             <Skeleton className="h-4 w-24" />
//             <Skeleton className="h-4 w-16" />
//           </div>
//         ))}
//     </>
//   )
// }




"use client"

import { Suspense, useEffect, useState } from "react"
import Link from "next/link"
import { ArrowLeft } from "lucide-react"

import { Skeleton } from "@/components/ui/skeleton"
import { ProductCard } from "@/components/product-card"
import { apiClient } from "@/utils/FetchNodeServices"

export default function CategoryPage({ params }: { params: { id: string } }) {
  const [products, setProducts] = useState([])
  const [category, setCategory] = useState<{ name: string; description: string } | null>(null)
  const [loading, setLoading] = useState<boolean>(true)

  const fetchProduct = async () => {
    setLoading(true)
    try {
      const response = await apiClient("GET", `/api/subCategory/single/${params.id}`)
      console.log("API Response:", response)
      if (response.ok) {
        setProducts(response.data.products || [])
        setCategory({ name: response.data.name, description: response.data.description })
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
    fetchProduct()
  }, [params.id])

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

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {loading ? (
            <ProductSkeletons count={8} />
          ) : products.length > 0 ? (
            products.map((product) => <ProductCard key={product._id} product={product} />)
          ) : (
            <div className="col-span-full text-center py-12">
              <h2 className="text-xl font-semibold">No products found</h2>
              <p className="text-muted-foreground mt-2">
                We couldn't find any products in this category. Check back later!
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

function ProductSkeletons({ count }: { count: number }) {
  return (
    <>
      {Array.from({ length: count }).map((_, i) => (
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
