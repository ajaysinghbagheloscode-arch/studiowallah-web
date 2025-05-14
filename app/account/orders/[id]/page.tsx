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
import { apiClient } from "@/utils/FetchNodeServices"
import { useParams } from "next/navigation"

export default function OrderDetailsPage({ }) {
  const { id } = useParams()
  const router = useRouter()
  const { toast } = useToast()
  const [isGeneratingInvoice, setIsGeneratingInvoice] = useState(false)
  const [order, setOrder] = useState<any>(null)
  const [user, setUser] = useState<any>()

  useEffect(() => {
    const storedData = localStorage.getItem("userData")
    if (storedData) {
      setUser(JSON.parse(storedData))
    }

    const fetchOrderByOrderId = async () => {
      try {
        const res = await apiClient("GET", `/api/order/${id}`)
        if (res.ok) {
          setOrder(res.order)
          console.log("Order fetched successfully:", orderData)
        }
      } catch (error) {
        console.error("Error fetching order:", error)
        toast({ message: "Error fetching order details", type: "error" })
      }
    }

    fetchOrderByOrderId()
  }, [id])

  const handleDownloadInvoice = () => {
    setIsGeneratingInvoice(true)

    setTimeout(() => {
      setIsGeneratingInvoice(false)
      toast({
        title: "Invoice downloaded",
        description: "Your invoice has been downloaded successfully.",
      })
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

  const isEligibleForReturn = order?.status === "Delivered"

  const AccountSidebar = () => (
    <div className="md:w-1/4">
      <div className="space-y-4">
        <div className="flex items-center gap-4">
          <div className="h-16 w-16 rounded-full bg-muted flex items-center justify-center text-2xl font-semibold">
            {user?.name?.charAt(0)}
          </div>
          <div>
            <h2 className="text-xl font-bold">
              {user?.name}
            </h2>
            <p className="text-sm text-muted-foreground">{user?.email}</p>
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

  const Timeline = () => {
    const events = [
      { date: order?.createdAt, status: "Order Placed", color: "blue" },
      { date: order?.shippedAt, status: "Shipped", color: "yellow" },
      { date: order?.outForDeliveryAt, status: "Out for Delivery", color: "orange" },
      { date: order?.deliveredAt, status: "Delivered", color: "green" },
    ]

    return (
      <div className="space-y-4">
        <h3 className="text-lg font-semibold">Timeline</h3>
        <div className="space-y-2">
          {events.map((event, index) => (
            event?.date && (
              <div key={index} className="flex items-center space-x-4">
                <div className={`w-2.5 h-2.5 rounded-full ${event.color}-500`} />
                <div>
                  <p className="text-sm font-medium">{event.status}</p>
                  <p className="text-xs text-muted-foreground">{new Date(event.date)?.toLocaleDateString()}</p>
                </div>
              </div>
            )
          ))}
        </div>
      </div>
    )
  }

  if (!order) {
    return <div>Loading...</div>
  }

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
                  <Link href={`/account/orders/${id}/return`}>
                    <RotateCcw className="mr-2 h-4 w-4" />
                    Return Items
                  </Link>
                </Button>
              )}
              <Button onClick={handleDownloadInvoice} disabled={isGeneratingInvoice || order?.status === "Cancelled"}>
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
                    <h1 className="text-2xl font-bold">Order {order?._id}</h1>
                    <p className="text-muted-foreground">Placed on {new Date(order?.createdAt)?.toLocaleDateString()}</p>
                  </div>
                  <Badge variant={getStatusColor(order?.status)}>{order?.status}</Badge>
                </div>
                <div className="flex flex-col md:flex-row gap-4 mt-6">
                  <div className="space-y-4">
                    <h3 className="text-lg font-semibold">Shipping Address</h3>
                    <p>{order?.address?.fullName}</p>
                    <p>{order?.address?.addressLine1}</p>
                    <p>{order?.address?.addressLine2}</p>
                    <p>{order?.address?.city}, {order?.address?.state} {order?.address?.zipCode}</p>
                    <p>{order?.address?.country}</p>
                  </div>
                  <div className="space-y-4">
                    <h3 className="text-lg font-semibold">Payment Details</h3>
                    <p>Method: {order?.paymentStatus}</p>
                    <p>Paid Amount: ₹{order?.totalAmount}</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="space-y-6">
              <Timeline />
              <h3 className="text-lg font-semibold">Items</h3>
              <div className="space-y-4">
                {order?.products?.map((item: any) => (
                  <div key={item?._id} className="flex items-center justify-between">
                    <div className="flex items-center gap-4">
                      <img src={item?.image} alt={item?.name} className="w-16 h-16 object-cover" />
                      <div>
                        <p className="text-sm font-medium">{item?.name}</p>
                        <p className="text-sm text-muted-foreground">Variant: {item?.variant}</p>
                      </div>
                    </div>
                    <p className="text-sm">₹{item?.price}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
