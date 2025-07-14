import type { Product, Category } from "@/types"

// Mock data for products
const mockProducts: Product[] = [
  {
    _id: "1",
    title: "Personalized Photo Frame",
    description: "A beautiful frame to showcase your favorite memories. Customizable with names and dates.",
    images: ["/placeholder.svg?height=400&width=400"],
    reviews: [],
  },
  {
    _id: "2",
    title: "Aromatherapy Gift Set",
    description: "A relaxing set of essential oils and a diffuser for the perfect home spa experience.",
    images: ["/placeholder.svg?height=400&width=400"],
    reviews: [],
  },
  {
    _id: "3",
    title: "Gourmet Chocolate Box",
    description: "A luxurious assortment of handcrafted chocolates from around the world.",
    images: ["/placeholder.svg?height=400&width=400"],
    reviews: [],
  },
  {
    _id: "4",
    title: "Handcrafted Leather Wallet",
    description: "A premium leather wallet with personalized initials. Perfect for a special gift.",
    images: ["/placeholder.svg?height=400&width=400"],
    reviews: [],
  },
  {
    _id: "5",
    title: "Customized Star Map",
    description:
      "A beautiful star map showing the night sky from a specific date and location. Perfect for commemorating special moments.",
    images: ["/placeholder.svg?height=400&width=400"],
    reviews: [],
  },
  {
    _id: "6",
    title: "Luxury Scented Candle Set",
    description: "A set of premium scented candles made with natural soy wax and essential oils.",
    images: ["/placeholder.svg?height=400&width=400"],
    reviews: [],
  },
  {
    _id: "7",
    title: "Personalized Jewelry Box",
    description: "A beautiful wooden jewelry box with custom engraving. Perfect for storing precious items.",
    images: ["/placeholder.svg?height=400&width=400"],
    reviews: [],
  },
  {
    _id: "8",
    title: "Customized Recipe Cutting Board",
    description:
      "A wooden cutting board engraved with a special family recipe. A meaningful gift for cooking enthusiasts.",
    images: ["/placeholder.svg?height=400&width=400"],
    reviews: [],
  },
]

// Mock data for categories
const mockCategories: Category[] = [
  {
    id: "birthday",
    name: "Birthday Gifts",
    description: "Find the perfect birthday gift for your loved ones",
    images: "/placeholder.svg?height=200&width=200",
    subCategories: [],
  },
  {
    id: "anniversary",
    name: "Anniversary Gifts",
    description: "Celebrate special milestones with our anniversary gift collection",
    images: "/placeholder.svg?height=200&width=200",
    subCategories: [],
  },
  {
    id: "wedding",
    name: "Wedding Gifts",
    description: "Unique and thoughtful wedding gifts for the happy couple",
    images: "/placeholder.svg?height=200&width=200",
    subCategories: [],
  },
  {
    id: "housewarming",
    name: "Housewarming Gifts",
    description: "Welcome friends to their new home with these special gifts",
    images: "/placeholder.svg?height=200&width=200",
    subCategories: [],
  },
  {
    id: "corporate",
    name: "Corporate Gifts",
    description: "Professional gifts for colleagues and clients",
    images: "/placeholder.svg?height=200&width=200",
    subCategories: [],
  },
]

// API functions
export async function getFeaturedProducts(): Promise<Product[]> {
  // In a real app, this would be an API call
  return mockProducts.slice(0, 4)
}

export async function getProducts(params?: any): Promise<Product[]> {
  // In a real app, this would filter based on params
  return mockProducts
}

export async function getProductById(id: string): Promise<Product | null> {
  // In a real app, this would be an API call
  const product = mockProducts.find((p) => p._id === id)
  return product || null
}

export async function getRelatedProducts(id: string): Promise<Product[]> {
  // In a real app, this would find related products
  return mockProducts.filter((p) => p._id !== id).slice(0, 4)
}

export async function getCategories(): Promise<Category[]> {
  // In a real app, this would be an API call
  return mockCategories
}

export async function getCategoryById(id: string): Promise<Category | null> {
  // In a real app, this would be an API call
  const category = mockCategories.find((c) => c.id === id)
  return category || null
}

export async function searchProducts(query: string): Promise<Product[]> {
  // In a real app, this would search products based on query
  return mockProducts.filter(
    (p) =>
      p.title.toLowerCase().includes(query.toLowerCase()) || p.description.toLowerCase().includes(query.toLowerCase()),
  )
}
