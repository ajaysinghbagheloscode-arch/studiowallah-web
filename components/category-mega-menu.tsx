"use client"
import { useState, useEffect } from "react"
import Link from "next/link"
import { apiClient } from "@/utils/FetchNodeServices"

interface Category {
  _id?: string
  name: string
  href: string
}


export function CategoryMegaMenu() {
  const [categories, setCategories] = useState<Category[]>([])
  const fetchCategory = async () => {
    try {
      const response = await apiClient("GET", `/api/category`)
      console.log("this is categoyr response", response)
      if(response.ok)
      {
        setCategories(response.data)
      }else{
        alert(response.message)
      }
    } catch (error: any) {
      console.error(error);
    }
  }
  useEffect(function(){
    fetchCategory()
  },[])


  return (
    <div className="relative">
      <div className="container border-b">
        <div className="flex items-center justify-between overflow-x-auto scrollbar-hide">
          {categories.map((category) => (
            <Link
              key={category?.name}
              href={`/categories/${category?._id}`}
              className="relative py-2 px-3"
            >
              <button className="flex items-center text-sm font-medium whitespace-nowrap">
                {category?.name}
              </button>
            </Link>
          ))}
        </div>
      </div>
    </div>
  )
}
