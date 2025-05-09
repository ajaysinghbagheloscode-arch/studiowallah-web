"use client"

import { useState, useRef, useEffect } from "react"
import Link from "next/link"
import { ChevronDown } from "lucide-react"
import { apiClient } from "@/utils/FetchNodeServices"

interface SubCategory {
  name: string
  href: string
}

interface Category {
  name: string
  href: string
  subCategories: SubCategory[]
}

const categories: Category[] = [
  {
    name: "Mother's Day",
    href: "/occasions/mothers-day",
    subCategories: [
      { name: "Flowers", href: "/occasions/mothers-day/flowers" },
      { name: "Chocolates", href: "/occasions/mothers-day/chocolates" },
      { name: "Personalized Gifts", href: "/occasions/mothers-day/personalized" },
      { name: "Gift Baskets", href: "/occasions/mothers-day/gift-baskets" },
    ],
  },
  {
    name: "Birthday",
    href: "/occasions/birthday",
    subCategories: [
      { name: "For Her", href: "/occasions/birthday/for-her" },
      { name: "For Him", href: "/occasions/birthday/for-him" },
      { name: "For Kids", href: "/occasions/birthday/for-kids" },
      { name: "Cakes", href: "/occasions/birthday/cakes" },
      { name: "Gift Sets", href: "/occasions/birthday/gift-sets" },
    ],
  },
  {
    name: "Occasions",
    href: "/occasions",
    subCategories: [
      { name: "Anniversary", href: "/occasions/anniversary" },
      { name: "Wedding", href: "/occasions/wedding" },
      { name: "Graduation", href: "/occasions/graduation" },
      { name: "Housewarming", href: "/occasions/housewarming" },
      { name: "Baby Shower", href: "/occasions/baby-shower" },
    ],
  },
  {
    name: "Anniversary",
    href: "/occasions/anniversary",
    subCategories: [
      { name: "First Anniversary", href: "/occasions/anniversary/first" },
      { name: "Silver Anniversary", href: "/occasions/anniversary/silver" },
      { name: "Golden Anniversary", href: "/occasions/anniversary/golden" },
      { name: "Romantic Gifts", href: "/occasions/anniversary/romantic" },
    ],
  },
  {
    name: "Cakes",
    href: "/categories/cakes",
    subCategories: [
      { name: "Birthday Cakes", href: "/categories/cakes/birthday" },
      { name: "Wedding Cakes", href: "/categories/cakes/wedding" },
      { name: "Cupcakes", href: "/categories/cakes/cupcakes" },
      { name: "Pastries", href: "/categories/cakes/pastries" },
    ],
  },
  {
    name: "Flowers",
    href: "/categories/flowers",
    subCategories: [
      { name: "Roses", href: "/categories/flowers/roses" },
      { name: "Bouquets", href: "/categories/flowers/bouquets" },
      { name: "Arrangements", href: "/categories/flowers/arrangements" },
      { name: "Plants", href: "/categories/flowers/plants" },
    ],
  },
  {
    name: "Personalised",
    href: "/categories/personalised",
    subCategories: [
      { name: "Photo Frames", href: "/categories/personalised/photo-frames" },
      { name: "Custom Jewelry", href: "/categories/personalised/jewelry" },
      { name: "Engraved Gifts", href: "/categories/personalised/engraved" },
      { name: "Custom Clothing", href: "/categories/personalised/clothing" },
    ],
  },
  {
    name: "Plants",
    href: "/categories/plants",
    subCategories: [
      { name: "Indoor Plants", href: "/categories/plants/indoor" },
      { name: "Outdoor Plants", href: "/categories/plants/outdoor" },
      { name: "Succulents", href: "/categories/plants/succulents" },
      { name: "Bonsai", href: "/categories/plants/bonsai" },
    ],
  },
  {
    name: "Chocolates",
    href: "/categories/chocolates",
    subCategories: [
      { name: "Assorted Boxes", href: "/categories/chocolates/assorted" },
      { name: "Truffles", href: "/categories/chocolates/truffles" },
      { name: "Chocolate Bars", href: "/categories/chocolates/bars" },
      { name: "Luxury Chocolates", href: "/categories/chocolates/luxury" },
    ],
  },
  {
    name: "Combos",
    href: "/categories/combos",
    subCategories: [
      { name: "Flowers & Chocolates", href: "/categories/combos/flowers-chocolates" },
      { name: "Cakes & Flowers", href: "/categories/combos/cakes-flowers" },
      { name: "Gift Baskets", href: "/categories/combos/gift-baskets" },
      { name: "Hampers", href: "/categories/combos/hampers" },
    ],
  },
  {
    name: "Lifestyle",
    href: "/categories/lifestyle",
    subCategories: [
      { name: "Home Decor", href: "/categories/lifestyle/home-decor" },
      { name: "Fashion", href: "/categories/lifestyle/fashion" },
      { name: "Beauty", href: "/categories/lifestyle/beauty" },
      { name: "Wellness", href: "/categories/lifestyle/wellness" },
    ],
  },
  {
    name: "Global",
    href: "/categories/global",
    subCategories: [
      { name: "USA", href: "/categories/global/usa" },
      { name: "UK", href: "/categories/global/uk" },
      { name: "Europe", href: "/categories/global/europe" },
      { name: "Asia", href: "/categories/global/asia" },
    ],
  },
  {
    name: "On Trend",
    href: "/categories/trending",
    subCategories: [
      { name: "New Arrivals", href: "/categories/trending/new-arrivals" },
      { name: "Best Sellers", href: "/categories/trending/best-sellers" },
      { name: "Seasonal", href: "/categories/trending/seasonal" },
      { name: "Limited Edition", href: "/categories/trending/limited-edition" },
    ],
  },
]

export function CategoryMegaMenu() {
  const [activeCategory, setActiveCategory] = useState<string | null>(null)
  const menuRef = useRef<HTMLDivElement>(null)
  const [categories ,setCategories] = useState([])
  const [subCategories,setSubCategories] = useState([])
  const fetchCategory = async () => {
    try {
      const response = await apiClient("GET", `/api/category`)
      if(response.ok)
      {
        console.log("CCCCCCCCCCCCCCCCCCCCC:",response.data)
        setCategories(response.data)
      }else{
        alert(response.message)
      }
    } catch (error: any) {
      console.error(error.message);
    }
  }
  useEffect(function(){
    fetchCategory()
  },[])
  const handleCategoryHover = async(id: string) => {
    setActiveCategory(id)
    try {
      const response = await apiClient("GET", `/api/subCategory/${id}`)
      if(response.ok)
      {
        console.log("CCCCCCCCCCCCCCCCCCCCC:",response.data)
        setSubCategories(response.data)
      }else{
        alert(response.message)
      }
    } catch (error: any) {
      console.error(error.message);
    }
  }

  const handleMouseLeave = () => {
    setActiveCategory(null)
  }

  // Close menu when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
        setActiveCategory(null)
      }
    }

    document.addEventListener("mousedown", handleClickOutside)
    return () => {
      document.removeEventListener("mousedown", handleClickOutside)
    }
  }, [])

  return (
    <div className="relative" ref={menuRef}>
      <div className="container border-b">
        <div className="flex items-center justify-between overflow-x-auto scrollbar-hide">
          {categories.map((category) => (
            <div
              key={category.name}
              className="relative py-2 px-3"
              onMouseEnter={() => handleCategoryHover(category._id)}
            >
              <button className="flex items-center text-sm font-medium whitespace-nowrap">
                {category.name}
                <ChevronDown className="ml-1 h-4 w-4" />
              </button>
            </div>
          ))}
        </div>
      </div>

      {activeCategory && (
        <div className="absolute left-0 right-0 z-50 bg-background border-b shadow-lg" onMouseLeave={handleMouseLeave}>
          <div className="container py-6">
            <div className="grid grid-cols-4 gap-6">
              {subCategories.map((subCategory) => (
                  <Link
                    key={subCategory.name}
                    // href={subCategory.href}
                    href={`/categories/${subCategory._id}`}
                    className="text-sm hover:text-primary hover:underline"
                    onClick={() => setActiveCategory(null)}
                  >
                    {subCategory.name}
                  </Link>
                ))}
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
