// "use client"

// import type React from "react"

// import { useState, useEffect, createContext, useContext } from "react"
// import type { Product, CartItem } from "@/types"

// interface CartContextType {
//   cartItems: CartItem[]
//   addToCart: (product: Product, quantity?: number) => void
//   removeFromCart: (productId: string) => void
//   updateQuantity: (productId: string, quantity: number) => void
//   clearCart: () => void
//   totalItems: number
//   subtotal: number
// }

// const CartContext = createContext<CartContextType | undefined>(undefined)

// export function CartProvider({ children }: { children: React.ReactNode }) {
//   const [cartItems, setCartItems] = useState<CartItem[]>([])

//   useEffect(() => {
//     const storedCart = localStorage.getItem("cart")
//     if (storedCart) {
//       setCartItems(JSON.parse(storedCart))
//     }
//   }, [])

//   useEffect(() => {
//     localStorage.setItem("cart", JSON.stringify(cartItems))
//   }, [cartItems])

//   const addToCart = (product: Product, quantity = 1) => {
//     setCartItems((prevItems) => {
//       const existingItem = prevItems.find((item) => item.product._id === product._id)

//       if (existingItem) {
//         return prevItems.map((item) =>
//           item.product._id === product._id ? { ...item, quantity: item.quantity + quantity } : item,
//         )
//       }

//       return [...prevItems, { product, quantity }]
//     })
//   }

//   const removeFromCart = (productId: string) => {
//     setCartItems((prevItems) => prevItems.filter((item) => item.product._id !== productId))
//   }

//   const updateQuantity = (productId: string, quantity: number) => {
//     if (quantity <= 0) {
//       removeFromCart(productId)
//       return
//     }

//     setCartItems((prevItems) => prevItems.map((item) => (item.product._id === productId ? { ...item, quantity } : item)))
//   }

//   const clearCart = () => {
//     setCartItems([])
//   }

//   const totalItems = cartItems.reduce((total, item) => total + item.quantity, 0)

//   const subtotal = cartItems.reduce((total, item) => total + (item.product.variants[0]?.price || 0) * item.quantity, 0)

//   return (
//     <CartContext.Provider
//       value={{
//         cartItems,
//         addToCart,
//         removeFromCart,
//         updateQuantity,
//         clearCart,
//         totalItems,
//         subtotal,
//       }}
//     >
//       {children}
//     </CartContext.Provider>
//   )
// }

// export function useCart() {
//   const context = useContext(CartContext)

//   if (context === undefined) {
//     throw new Error("useCart must be used within a CartProvider")
//   }

//   return context
// }



"use client"

import React, { useState, useEffect, createContext, useContext } from "react"
import type { Product, CartItem } from "@/types"
import { apiClient } from "@/utils/FetchNodeServices"
import { useRouter } from "next/navigation"

interface CartContextType {
  cartItems: CartItem[]
  addToCart: (product: Product, quantity?: number) => void
  removeFromCart: (productId: string, variantId: string) => void
  updateQuantity: (productId: string, quantity: number) => void
  clearCart: () => void
  totalItems: number
  subtotal: number
}

const CartContext = createContext<CartContextType | undefined>(undefined)

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [cartItems, setCartItems] = useState<CartItem[]>([])
  const router = useRouter() // ⬅️ useRouter hook

  useEffect(() => {
    const storedCart = localStorage.getItem("cart")
    if (storedCart) {
      setCartItems(JSON.parse(storedCart))
    }

  }, [])




  useEffect(() => {
    localStorage.setItem("cart", JSON.stringify(cartItems))
  }, [cartItems])

  const addToCart = async (product: Product, quantity = 1) => {

    const userData = localStorage.getItem("userData")
    const parsedUser = JSON.parse(userData || "{}")

    if (!parsedUser?.isVerified) {
      router.push("/login")
      return
    }

    setCartItems((prevItems) => {
      const existingItem = prevItems.find((item) => item.product._id === product._id)
      if (existingItem) {
        return prevItems.map((item) =>
          item.product._id === product._id ? { ...item, quantity: item.quantity + quantity } : item
        )
      }
      return [...prevItems, { product, quantity }]
    })

    try {
      if (parsedUser?.isVerified) {
        const body = {
          productId: product._id,
          variantId: product.variants[0]._id,
          quantity,
        }
        await apiClient("POST", "/api/cart", body)
      }
    } catch (error) {
      console.error("Failed to sync cart with backend:", error)
    }
  }

  const updateQuantity = async (productId: string, quantity: number) => {
    if (quantity <= 0) {
      removeFromCart(productId)
      return
    }

    setCartItems((prevItems) =>
      prevItems.map((item) =>
        item.product._id === productId ? { ...item, quantity } : item
      )
    )

    try {
      const userData = localStorage.getItem("userData")
      const parsedUser = JSON.parse(userData || "{}")

      if (parsedUser?.isVerified) {
        const item = cartItems.find((item) => item.product._id === productId)
        if (item) {
          const body = {
            productId,
            variantId: item.product.variants[0]._id,
            quantity,
          }
          await apiClient("PUT", "/api/cart", body)
        }
      }
    } catch (error) {
      console.error("Failed to update quantity on backend:", error)
    }
  }

  const removeFromCart = async (productId: string, variantId: string) => {
    setCartItems((prevItems) =>
      prevItems.filter((item) => item.product._id !== productId)
    )

    try {
      const userData = localStorage.getItem("userData")
      const parsedUser = JSON.parse(userData || "{}")

      if (parsedUser?.isVerified) {
        await apiClient("DELETE", "/api/cart", { productId, variantId })
      }
    } catch (error) {
      console.error("Failed to remove item from backend:", error)
    }
  }

  const clearCart = async () => {
    setCartItems([])

    try {
      const userData = localStorage.getItem("userData")
      const parsedUser = JSON.parse(userData || "{}")

      if (parsedUser?.isVerified) {
        await apiClient("DELETE", "/api/cart/clear")
      }
    } catch (error) {
      console.error("Failed to clear backend cart:", error)
    }
  }

  const totalItems = cartItems.reduce((total, item) => total + item.quantity, 0)

  const subtotal = cartItems.reduce(
    (total, item) => total + (item.product.variants[0]?.price || 0) * item.quantity,
    0
  )

  return (
    <CartContext.Provider
      value={{
        cartItems,
        addToCart,
        removeFromCart,
        updateQuantity,
        clearCart,
        totalItems,
        subtotal,
      }}
    >
      {children}
    </CartContext.Provider>
  )
}

export function useCart() {
  const context = useContext(CartContext)
  if (context === undefined) {
    throw new Error("useCart must be used within a CartProvider")
  }
  return context
}
