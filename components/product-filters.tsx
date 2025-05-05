"use client"

import { useState } from "react"
import { useRouter, useSearchParams } from "next/navigation"

import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"
import { Checkbox } from "@/components/ui/checkbox"
import { Label } from "@/components/ui/label"
import { Button } from "@/components/ui/button"

export function ProductFilters() {
  const router = useRouter()
  const searchParams = useSearchParams()

  const [priceRange, setPriceRange] = useState({
    min: searchParams.get("minPrice") || "",
    max: searchParams.get("maxPrice") || "",
  })

  const [selectedCategories, setSelectedCategories] = useState<string[]>(
    searchParams.get("categories")?.split(",") || [],
  )

  const [selectedColors, setSelectedColors] = useState<string[]>(searchParams.get("colors")?.split(",") || [])

  const [isGift, setIsGift] = useState<boolean>(searchParams.get("isGift") === "true")

  const handleCategoryChange = (category: string) => {
    setSelectedCategories((prev) => {
      if (prev.includes(category)) {
        return prev.filter((c) => c !== category)
      } else {
        return [...prev, category]
      }
    })
  }

  const handleColorChange = (color: string) => {
    setSelectedColors((prev) => {
      if (prev.includes(color)) {
        return prev.filter((c) => c !== color)
      } else {
        return [...prev, color]
      }
    })
  }

  const applyFilters = () => {
    const params = new URLSearchParams()

    if (selectedCategories.length > 0) {
      params.set("categories", selectedCategories.join(","))
    }

    if (selectedColors.length > 0) {
      params.set("colors", selectedColors.join(","))
    }

    if (priceRange.min) {
      params.set("minPrice", priceRange.min)
    }

    if (priceRange.max) {
      params.set("maxPrice", priceRange.max)
    }

    if (isGift) {
      params.set("isGift", "true")
    }

    router.push(`/products?${params.toString()}`)
  }

  const resetFilters = () => {
    setSelectedCategories([])
    setSelectedColors([])
    setPriceRange({ min: "", max: "" })
    setIsGift(false)
    router.push("/products")
  }

  return (
    <div className="space-y-6">
      <div className="space-y-4">
        <h3 className="font-medium">Filters</h3>
        <Accordion type="multiple" defaultValue={["categories", "price", "colors"]}>
          <AccordionItem value="categories">
            <AccordionTrigger>Categories</AccordionTrigger>
            <AccordionContent>
              <div className="space-y-2">
                <div className="flex items-center space-x-2">
                  <Checkbox
                    id="category-birthday"
                    checked={selectedCategories.includes("birthday")}
                    onCheckedChange={() => handleCategoryChange("birthday")}
                  />
                  <Label htmlFor="category-birthday">Birthday Gifts</Label>
                </div>
                <div className="flex items-center space-x-2">
                  <Checkbox
                    id="category-anniversary"
                    checked={selectedCategories.includes("anniversary")}
                    onCheckedChange={() => handleCategoryChange("anniversary")}
                  />
                  <Label htmlFor="category-anniversary">Anniversary Gifts</Label>
                </div>
                <div className="flex items-center space-x-2">
                  <Checkbox
                    id="category-wedding"
                    checked={selectedCategories.includes("wedding")}
                    onCheckedChange={() => handleCategoryChange("wedding")}
                  />
                  <Label htmlFor="category-wedding">Wedding Gifts</Label>
                </div>
                <div className="flex items-center space-x-2">
                  <Checkbox
                    id="category-housewarming"
                    checked={selectedCategories.includes("housewarming")}
                    onCheckedChange={() => handleCategoryChange("housewarming")}
                  />
                  <Label htmlFor="category-housewarming">Housewarming Gifts</Label>
                </div>
                <div className="flex items-center space-x-2">
                  <Checkbox
                    id="category-corporate"
                    checked={selectedCategories.includes("corporate")}
                    onCheckedChange={() => handleCategoryChange("corporate")}
                  />
                  <Label htmlFor="category-corporate">Corporate Gifts</Label>
                </div>
              </div>
            </AccordionContent>
          </AccordionItem>
          <AccordionItem value="price">
            <AccordionTrigger>Price Range</AccordionTrigger>
            <AccordionContent>
              <div className="space-y-2">
                <div className="grid grid-cols-2 gap-2">
                  <div className="space-y-1">
                    <Label htmlFor="min-price">Min Price</Label>
                    <input
                      id="min-price"
                      type="number"
                      className="w-full rounded-md border border-input bg-background px-3 py-2 text-sm"
                      placeholder="Min"
                      value={priceRange.min}
                      onChange={(e) => setPriceRange({ ...priceRange, min: e.target.value })}
                    />
                  </div>
                  <div className="space-y-1">
                    <Label htmlFor="max-price">Max Price</Label>
                    <input
                      id="max-price"
                      type="number"
                      className="w-full rounded-md border border-input bg-background px-3 py-2 text-sm"
                      placeholder="Max"
                      value={priceRange.max}
                      onChange={(e) => setPriceRange({ ...priceRange, max: e.target.value })}
                    />
                  </div>
                </div>
              </div>
            </AccordionContent>
          </AccordionItem>
          <AccordionItem value="colors">
            <AccordionTrigger>Colors</AccordionTrigger>
            <AccordionContent>
              <div className="space-y-2">
                <div className="flex items-center space-x-2">
                  <Checkbox
                    id="color-red"
                    checked={selectedColors.includes("red")}
                    onCheckedChange={() => handleColorChange("red")}
                  />
                  <Label htmlFor="color-red" className="flex items-center">
                    <div className="h-4 w-4 rounded-full bg-red-500 mr-2" />
                    Red
                  </Label>
                </div>
                <div className="flex items-center space-x-2">
                  <Checkbox
                    id="color-blue"
                    checked={selectedColors.includes("blue")}
                    onCheckedChange={() => handleColorChange("blue")}
                  />
                  <Label htmlFor="color-blue" className="flex items-center">
                    <div className="h-4 w-4 rounded-full bg-blue-500 mr-2" />
                    Blue
                  </Label>
                </div>
                <div className="flex items-center space-x-2">
                  <Checkbox
                    id="color-green"
                    checked={selectedColors.includes("green")}
                    onCheckedChange={() => handleColorChange("green")}
                  />
                  <Label htmlFor="color-green" className="flex items-center">
                    <div className="h-4 w-4 rounded-full bg-green-500 mr-2" />
                    Green
                  </Label>
                </div>
                <div className="flex items-center space-x-2">
                  <Checkbox
                    id="color-black"
                    checked={selectedColors.includes("black")}
                    onCheckedChange={() => handleColorChange("black")}
                  />
                  <Label htmlFor="color-black" className="flex items-center">
                    <div className="h-4 w-4 rounded-full bg-black mr-2" />
                    Black
                  </Label>
                </div>
                <div className="flex items-center space-x-2">
                  <Checkbox
                    id="color-white"
                    checked={selectedColors.includes("white")}
                    onCheckedChange={() => handleColorChange("white")}
                  />
                  <Label htmlFor="color-white" className="flex items-center">
                    <div className="h-4 w-4 rounded-full bg-white border mr-2" />
                    White
                  </Label>
                </div>
              </div>
            </AccordionContent>
          </AccordionItem>
          <AccordionItem value="gift">
            <AccordionTrigger>Gift Options</AccordionTrigger>
            <AccordionContent>
              <div className="space-y-2">
                <div className="flex items-center space-x-2">
                  <Checkbox
                    id="is-gift"
                    checked={isGift}
                    onCheckedChange={(checked) => setIsGift(checked as boolean)}
                  />
                  <Label htmlFor="is-gift">Gift Wrapped</Label>
                </div>
              </div>
            </AccordionContent>
          </AccordionItem>
        </Accordion>
      </div>
      <div className="flex flex-col gap-2">
        <Button onClick={applyFilters}>Apply Filters</Button>
        <Button variant="outline" onClick={resetFilters}>
          Reset Filters
        </Button>
      </div>
    </div>
  )
}
