"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { ArrowLeft, Download, Truck, RotateCcw, User, Package, Heart, MapPin } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Separator } from "@/components/ui/separator"
import { Badge } from "@/components/ui/badge"
import { useAuth } from "@/hooks/use-auth"
import { useToast } from "@/hooks/use-toast"

export default function OrderDetailsPage({ params }: { params: { id: string } }) {
  const { user } = useAuth()
  const router = useRouter()
  const { toast } = useToast()
  const [isGeneratingInvoice, setIsGeneratingInvoice] = useState(false)

  useEffect(() => {
    // if (!user) {
    //   router.push("/login")
    // }
  }, [user, router])

  if (!user) {
    return null
  }

  // Mock order data - in a real app, this would be fetched from an API
  const order = {
    id: params.id,
    date: "2023-06-15",
    status: params.id === "ORD-1234" ? "Delivered" : params.id === "ORD-5678" ? "Processing" : "Cancelled",
    total: params.id === "ORD-1234" ? 129.99 : params.id === "ORD-5678" ? 79.5 : 45.0,
    items: [
      {
        id: "1",
        name: "Personalized Photo Frame",
        variant: "Wooden Frame",
        price: 39.99,
        quantity: 1,
        image: "/placeholder.svg?height=100&width=100",
      },
      {
        id: "2",
        name: "Aromatherapy Gift Set",
        variant: "Lavender Set",
        price: 59.99,
        quantity: 1,
        image: "/placeholder.svg?height=100&width=100",
      },
      {
        id: "3",
        name: "Gourmet Chocolate Box",
        variant: "Dark Chocolate",
        price: 29.99,
        quantity: 1,
        image: "/placeholder.svg?height=100&width=100",
      },
    ].slice(0, params.id === "ORD-1234" ? 3 : params.id === "ORD-5678" ? 2 : 1),
    shipping: {
      address: "123 Main St, Apt 4B",
      city: "New York",
      state: "NY",
      zipCode: "10001",
      country: "United States",
    },
    payment: {
      method: "Credit Card",
      cardLast4: "4242",
    },
    timeline: [
      {
        status: "Order Placed",
        date: "2023-06-15",
        time: "10:30 AM",
        completed: true,
      },
      {
        status: "Payment Confirmed",
        date: "2023-06-15",
        time: "10:35 AM",
        completed: true,
      },
      {
        status: "Processing",
        date: "2023-06-16",
        time: "09:15 AM",
        completed: params.id !== "ORD-9012",
      },
      {
        status: "Shipped",
        date: "2023-06-17",
        time: "02:45 PM",
        completed: params.id === "ORD-1234",
      },
      {
        status: "Delivered",
        date: "2023-06-20",
        time: "11:20 AM",
        completed: params.id === "ORD-1234",
      },
    ],
    subtotal: params.id === "ORD-1234" ? 129.99 - 10.99 : params.id === "ORD-5678" ? 79.5 - 5.99 : 45.0 - 5.99,
    shipping: 5.99,
    tax: params.id === "ORD-1234" ? 5.0 : params.id === "ORD-5678" ? 3.0 : 2.0,
  }

  const handleDownloadInvoice = () => {
    setIsGeneratingInvoice(true)

    // Simulate API call to generate invoice
    setTimeout(() => {
      setIsGeneratingInvoice(false)
      toast({
        title: "Invoice downloaded",
        description: "Your invoice has been downloaded successfully.",
      })

      // In a real app, this would trigger a file download
      // For demo purposes, we'll just show a toast notification
    }, 2000)
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case "Delivered":
        return "default"
      case "Processing":
        return "outline"
      case "Cancelled":
        return "destructive"
      default:
        return "secondary"
    }
  }

  // Check if order is eligible for return
  // For this demo, we'll say delivered orders within 30 days are eligible
  const isEligibleForReturn = order.status === "Delivered"

  // Add this after the useEffect hook and before the return statement
  // Create a sidebar component for consistency
  const AccountSidebar = () => (
    <div className="md:w-1/4">
      <div className="space-y-4">
        <div className="flex items-center gap-4">
          <div className="h-16 w-16 rounded-full bg-muted flex items-center justify-center text-2xl font-semibold">
            {user.firstName.charAt(0)}
          </div>
          <div>
            <h2 className="text-xl font-bold">
              {user.firstName} {user.lastName}
            </h2>
            <p className="text-sm text-muted-foreground">{user.email}</p>
          </div>
        </div>
        <Separator />
        <nav className="space-y-2">
          <Link
            href="/account"
            className="flex items-center gap-2 rounded-lg px-3 py-2 text-muted-foreground transition-all hover:text-primary"
          >
            <User className="h-4 w-4" />
            My Account
          </Link>
          <Link
            href="/account/orders"
            className="flex items-center gap-2 rounded-lg bg-muted px-3 py-2 text-primary transition-all"
          >
            <Package className="h-4 w-4" />
            My Orders
          </Link>
          <Link
            href="/account/addresses"
            className="flex items-center gap-2 rounded-lg px-3 py-2 text-muted-foreground transition-all hover:text-primary"
          >
            <MapPin className="h-4 w-4" />
            My Addresses
          </Link>
          <Link
            href="/account/wishlist"
            className="flex items-center gap-2 rounded-lg px-3 py-2 text-muted-foreground transition-all hover:text-primary"
          >
            <Heart className="h-4 w-4" />
            My Wishlist
          </Link>
        </nav>
      </div>
    </div>
  )

  return (
    <div className="container px-4 md:px-6 py-6">
      <div className="flex flex-col md:flex-row gap-8">
        <AccountSidebar />
        <div className="flex-1">
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-2">
              <Link
                href="/account/orders"
                className="inline-flex items-center text-sm font-medium text-muted-foreground hover:text-foreground"
              >
                <ArrowLeft className="mr-1 h-4 w-4" />
                Back to Orders
              </Link>
            </div>
            <div className="flex gap-2">
              {isEligibleForReturn && (
                <Button variant="outline" asChild>
                  <Link href={`/account/orders/${params.id}/return`}>
                    <RotateCcw className="mr-2 h-4 w-4" />
                    Return Items
                  </Link>
                </Button>
              )}
              <Button onClick={handleDownloadInvoice} disabled={isGeneratingInvoice || order.status === "Cancelled"}>
                <Download className="mr-2 h-4 w-4" />
                {isGeneratingInvoice ? "Generating..." : "Download Invoice"}
              </Button>
            </div>
          </div>

          <div className="grid gap-6 md:grid-cols-3">
            <div className="md:col-span-2 space-y-6">
              <div className="border rounded-lg p-6">
                <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                  <div>
                    <h1 className="text-2xl font-bold">Order {order.id}</h1>
                    <p className="text-muted-foreground">Placed on {new Date(order.date).toLocaleDateString()}</p>
                  </div>
                  <Badge variant={getStatusColor(order.status) as any}>{order.status}</Badge>
                </div>

                <Separator className="my-6" />

                <div className="space-y-6">
                  <h2 className="text-lg font-semibold">Order Items</h2>
                  <div className="space-y-4">
                    {order.items.map((item) => (
                      <div key={item.id} className="flex gap-4 items-center">
                        <div className="h-16 w-16 rounded-md overflow-hidden bg-muted">
                          <img
                            src={item.image || "/placeholder.svg"}
                            alt={item.name}
                            className="h-full w-full object-cover"
                          />
                        </div>
                        <div className="flex-1">
                          <h3 className="font-medium">{item.name}</h3>
                          <p className="text-sm text-muted-foreground">{item.variant}</p>
                        </div>
                        <div className="text-right">
                          <p className="font-medium">${item.price.toFixed(2)}</p>
                          <p className="text-sm text-muted-foreground">Qty: {item.quantity}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <Separator className="my-6" />

                <div className="space-y-4">
                  <h2 className="text-lg font-semibold">Order Timeline</h2>
                  <div className="relative pl-6 border-l">
                    {order.timeline.map((event, index) => (
                      <div key={index} className="mb-6 last:mb-0">
                        <div
                          className={`absolute w-4 h-4 rounded-full -left-2 border-2 ${
                            event.completed ? "bg-primary border-primary" : "bg-background border-muted-foreground"
                          }`}
                        />
                        <div className="flex flex-col md:flex-row md:items-center md:justify-between">
                          <div>
                            <p className="font-medium">{event.status}</p>
                            <p className="text-sm text-muted-foreground">
                              {event.date} at {event.time}
                            </p>
                          </div>
                          {event.status === "Shipped" && event.completed && (
                            <div className="mt-2 md:mt-0">
                              <Button variant="outline" size="sm" className="h-8">
                                <Truck className="mr-2 h-4 w-4" />
                                Track Package
                              </Button>
                            </div>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            <div className="space-y-6">
              <div className="border rounded-lg p-6">
                <h2 className="text-lg font-semibold mb-4">Order Summary</h2>
                <div className="space-y-2">
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Subtotal</span>
                    <span>${order.subtotal.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Shipping</span>
                    <span>${order.shipping.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Tax</span>
                    <span>${order.tax.toFixed(2)}</span>
                  </div>
                  <Separator className="my-2" />
                  <div className="flex justify-between font-medium">
                    <span>Total</span>
                    <span>${order.total.toFixed(2)}</span>
                  </div>
                </div>
              </div>

              <div className="border rounded-lg p-6">
                <h2 className="text-lg font-semibold mb-4">Shipping Information</h2>
                <div className="space-y-1">
                  <p>
                    {user.firstName} {user.lastName}
                  </p>
                  <p>{order.shipping.address}</p>
                  <p>
                    {order.shipping.city}, {order.shipping.state} {order.shipping.zipCode}
                  </p>
                  <p>{order.shipping.country}</p>
                </div>
              </div>

              <div className="border rounded-lg p-6">
                <h2 className="text-lg font-semibold mb-4">Payment Information</h2>
                <div className="space-y-1">
                  <p>{order.payment.method}</p>
                  {order.payment.cardLast4 && <p>Card ending in {order.payment.cardLast4}</p>}
                </div>
              </div>

              <div className="border rounded-lg p-6">
                <h2 className="text-lg font-semibold mb-4">Need Help?</h2>
                <div className="space-y-4">
                  <p className="text-sm">
                    If you have any questions or concerns about your order, please contact our customer support team.
                  </p>
                  <Button variant="outline" className="w-full">
                    Contact Support
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
