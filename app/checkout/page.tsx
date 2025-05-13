"use client"

import { useEffect, useState } from "react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { ArrowLeft, ArrowRight, CreditCard } from "lucide-react"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import * as z from "zod"
import axios from "axios"

import { Button } from "@/components/ui/button"
import { Form } from "@/components/ui/form"
import { Separator } from "@/components/ui/separator"
import { useToast } from "@/hooks/use-toast"
import { useCart } from "@/hooks/use-cart"
import { useAuth } from "@/hooks/use-auth"
import { useRazorpay } from "react-razorpay"
import { apiClient } from "@/utils/FetchNodeServices"
import clsx from "clsx"

const formSchema = z.object({
  firstName: z.string().min(2),
  lastName: z.string().min(2),
  email: z.string().email(),
  phone: z.string().min(10),
  address: z.string().min(5),
  city: z.string().min(2),
  state: z.string().min(2),
  zipCode: z.string().min(5),
  country: z.string().min(2),
  sameAsBilling: z.boolean().default(true),
  paymentMethod: z.enum(["credit", "paypal"]),
  saveInfo: z.boolean().default(false),
})

export default function CheckoutPage() {
  const [isLoading, setIsLoading] = useState(false)
  const [addresses, setAddresses] = useState([])
  const [selectedAddressId, setSelectedAddressId] = useState<string | null>(null)
  const { toast } = useToast()
  const { cartItems, subtotal, clearCart } = useCart()
  const { user } = useAuth()
  const router = useRouter()
  const { Razorpay } = useRazorpay()

  const shipping = 5.99
  const tax = subtotal * 0.08
  const total = subtotal + shipping + tax

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      firstName: user?.firstName || "",
      lastName: user?.lastName || "",
      email: user?.email || "",
      phone: user?.phone || "",
      address: "",
      city: "",
      state: "",
      zipCode: "",
      country: "India",
      sameAsBilling: true,
      paymentMethod: "credit",
      saveInfo: false,
    },
  })

  useEffect(() => {
    const fetchAddresses = async () => {
      try {
        const res = await axios.get("http://localhost:5000/api/address", { withCredentials: true });
        setAddresses(res.data.addresses || [])
        if (res.data.addresses?.length > 0) {
          const defaultAddress = res.data.addresses.find((a: any) => a.isDefault)
          setSelectedAddressId(defaultAddress?._id || res.data.addresses[0]._id)
        }
      } catch (err) {
        console.error("Failed to fetch addresses", err)
        toast({ title: "Error", description: "Unable to load addresses", variant: "destructive" })
      }
    }

    fetchAddresses()
  }, [])

  async function onSubmit(values: z.infer<typeof formSchema>) {
    if (cartItems.length === 0 || !selectedAddressId) {
      toast({
        title: "Missing Info",
        description: "Cart or address information is missing.",
        variant: "destructive",
      })
      return
    }

    setIsLoading(true)
    try {
      const { order } = await apiClient("POST", "/api/order", { addressId: selectedAddressId })

      const options = {
        key: process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID,
        amount: order.priceToPay,
        currency: "INR",
        name: "Gift Ginnie",
        order_id: order.razorpayOrderId,
        handler: async (res: any) => {
          await apiClient("POST", "/api/order/verify", res)
          router.push("/account/orders")
        },
        prefill: {
          name: user?.firstName,
          email: user?.email,
          contact: user?.phone,
        },
        theme: { color: "#F37254" },
      }

      const rzp = new Razorpay(options)
      rzp.open()
    } catch (err) {
      console.error("Order creation error:", err)
      toast({ title: "Error", description: "Checkout failed.", variant: "destructive" })
    } finally {
      setIsLoading(false)
    }
  }

  if (cartItems.length === 0) {
    return (
      <div className="container py-10 text-center">
        <h1 className="text-2xl font-bold">Your Cart is Empty</h1>
        <p className="mt-2 text-muted-foreground">Add items before checking out.</p>
        <Button asChild className="mt-4">
          <Link href="/products">
            <ArrowLeft className="mr-2 h-4 w-4" />
            Continue Shopping
          </Link>
        </Button>
      </div>
    )
  }

  return (
    <div className="container py-6">
      <h1 className="text-3xl font-bold">Checkout</h1>
      <div className="mt-8 grid lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2">
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
              <div className="space-y-4">
                <h2 className="text-xl font-semibold">Select a Shipping Address</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {addresses.length>0?addresses.map((addr: any) => (
                    <div
                      key={addr._id}
                      onClick={() => setSelectedAddressId(addr._id)}
                      className={clsx(
                        "cursor-pointer border rounded-lg p-4 transition",
                        selectedAddressId === addr._id
                          ? "border-blue-500 bg-blue-50"
                          : "border-gray-200"
                      )}
                    >
                      <p className="font-medium">{addr.fullName}</p>
                      <p className="text-sm text-gray-700">{addr.addressLine1}, {addr.addressLine2}</p>
                      <p className="text-sm text-gray-700">{addr.city}, {addr.state}, {addr.zipCode}</p>
                      <p className="text-sm text-gray-700">{addr.country}</p>
                      <p className="text-sm text-gray-700">Phone: {addr.phone}</p>
                    </div>
                  )):<Button variant="outline" asChild>
                  <Link href="/account/addresses">
                    <ArrowRight className="mr-2 h-4 w-4" />
                    Add Address
                  </Link>
                </Button>}
                </div>
              </div>

              <div className="flex justify-between">
                <Button variant="outline" asChild>
                  <Link href="/cart">
                    <ArrowLeft className="mr-2 h-4 w-4" />
                    Back to Cart
                  </Link>
                </Button>
                <Button type="submit" disabled={isLoading || !selectedAddressId}>
                  {isLoading ? "Processing..." : (
                    <>
                      <CreditCard className="mr-2 h-4 w-4" />
                      Place Order
                    </>
                  )}
                </Button>
              </div>
            </form>
          </Form>
        </div>

        <div>
          <div className="border rounded-lg p-6 space-y-6">
            <h2 className="text-lg font-medium">Order Summary</h2>
            <div className="space-y-4">
              {cartItems.map((item) => (
                <div key={item.product.id} className="flex justify-between">
                  <div className="flex items-center gap-2">
                    <div className="w-10 h-10 bg-muted rounded-md overflow-hidden">
                      <img
                        src={item.product.images[0] || "/placeholder.svg"}
                        alt={item.product.title}
                        className="h-full w-full object-cover"
                      />
                    </div>
                    <span className="text-sm">{item.product.title} x {item.quantity}</span>
                  </div>
                  <span className="font-medium">
                    ₹{(item.product.variants[0]?.price * item.quantity).toFixed(2)}
                  </span>
                </div>
              ))}
              <Separator />
              <div className="flex justify-between">
                <span className="text-muted-foreground">Subtotal</span>
                <span>₹{subtotal.toFixed(2)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Shipping</span>
                <span>₹{shipping.toFixed(2)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Tax</span>
                <span>₹{tax.toFixed(2)}</span>
              </div>
              <Separator />
              <div className="flex justify-between font-medium text-lg">
                <span>Total</span>
                <span>₹{total.toFixed(2)}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
