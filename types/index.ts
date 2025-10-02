export interface User {
  id: string
  firstName: string
  lastName: string
  email: string
  phone?: string
  role: string
}

export interface Product {
  _id: string
  title: string
  description: string
  images: string[]
  reviews: Review[]
  price: number;
  slug: string;
  category: Category;
  subCategory: SubCategory;
  stock: number;
  pdf: string;
  faqs: Faq[];
}

export interface Faq {
  _id: string;
  question: string;
  answer: string;
}

export interface Review {
  id: string
  userId: string
  text: string
  rating: number
}

export interface Category {
  _id: string
  name: string
  description: string
  image: string
  subCategories: SubCategory[]
}

export interface SubCategory {
  id: string
  name: string
  description: string
  images: string
  products: Product[]
}

export interface CartItem {
  product: Product
  quantity: number
}

export interface Order {
  id: string
  userId: string
  products: CartItem[]
  deliveryAddress: Address
  totalAmount: number
  status: string
  paymentStatus: string
  razorpayOrderId?: string
}

export interface Address {
  id: string
  street: string
  pincode: number
  city: string
  state: string
  country: string
}
