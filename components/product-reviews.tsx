"use client"

import type React from "react"

import { useState } from "react"
import { Star, ThumbsUp } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Textarea } from "@/components/ui/textarea"
import { useAuth } from "@/hooks/use-auth"
import { useToast } from "@/hooks/use-toast"

interface ProductReviewsProps {
  productId: string
}

export function ProductReviews({ productId }: ProductReviewsProps) {
  const { user } = useAuth()
  const { toast } = useToast()
  const [rating, setRating] = useState(0)
  const [hoveredRating, setHoveredRating] = useState(0)
  const [reviewText, setReviewText] = useState("")
  const [isSubmitting, setIsSubmitting] = useState(false)

  // Mock reviews data
  const reviews = [
    {
      id: "1",
      userId: "user1",
      userName: "Jane Smith",
      rating: 5,
      text: "This product exceeded my expectations! The quality is excellent and it arrived earlier than expected. Would definitely recommend to anyone looking for a thoughtful gift.",
      date: "2023-05-15",
      helpful: 12,
    },
    {
      id: "2",
      userId: "user2",
      userName: "Michael Johnson",
      rating: 4,
      text: "Great product for the price. The recipient loved it and the packaging was very nice. Would buy again.",
      date: "2023-04-22",
      helpful: 8,
    },
    {
      id: "3",
      userId: "user3",
      userName: "Sarah Williams",
      rating: 3,
      text: "The product is good but the delivery took longer than expected. The quality is decent for the price.",
      date: "2023-03-10",
      helpful: 3,
    },
  ]

  const handleSubmitReview = (e: React.FormEvent) => {
    e.preventDefault()

    if (!user) {
      toast({
        title: "Login required",
        description: "Please login to submit a review.",
        variant: "destructive",
      })
      return
    }

    if (rating === 0) {
      toast({
        title: "Rating required",
        description: "Please select a rating before submitting your review.",
        variant: "destructive",
      })
      return
    }

    setIsSubmitting(true)

    // Simulate API call
    setTimeout(() => {
      toast({
        title: "Review submitted",
        description: "Thank you for your feedback!",
      })
      setRating(0)
      setReviewText("")
      setIsSubmitting(false)
    }, 1000)
  }

  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold">Customer Reviews</h2>

      <div className="space-y-6">
        {reviews.map((review) => (
          <div key={review.id} className="border-b pb-6">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div className="h-10 w-10 rounded-full bg-muted flex items-center justify-center">
                  {review.userName.charAt(0)}
                </div>
                <div>
                  <p className="font-medium">{review.userName}</p>
                  <p className="text-xs text-muted-foreground">{new Date(review.date).toLocaleDateString()}</p>
                </div>
              </div>
              <div className="flex items-center">
                {Array(5)
                  .fill(0)
                  .map((_, i) => (
                    <Star
                      key={i}
                      className={`h-4 w-4 ${
                        i < review.rating ? "fill-primary text-primary" : "fill-muted text-muted-foreground"
                      }`}
                    />
                  ))}
              </div>
            </div>
            <p className="mt-2 text-sm">{review.text}</p>
            <div className="mt-2 flex items-center text-sm text-muted-foreground">
              <Button variant="ghost" size="sm" className="h-8 gap-1">
                <ThumbsUp className="h-4 w-4" />
                Helpful ({review.helpful})
              </Button>
            </div>
          </div>
        ))}
      </div>

      <div className="border-t pt-6">
        <h3 className="text-lg font-medium mb-4">Write a Review</h3>
        <form onSubmit={handleSubmitReview} className="space-y-4">
          <div className="space-y-2">
            <p className="text-sm font-medium">Rating</p>
            <div className="flex items-center">
              {Array(5)
                .fill(0)
                .map((_, i) => (
                  <button
                    key={i}
                    type="button"
                    className="p-1"
                    onClick={() => setRating(i + 1)}
                    onMouseEnter={() => setHoveredRating(i + 1)}
                    onMouseLeave={() => setHoveredRating(0)}
                  >
                    <Star
                      className={`h-6 w-6 ${
                        i < (hoveredRating || rating) ? "fill-primary text-primary" : "fill-muted text-muted-foreground"
                      }`}
                    />
                  </button>
                ))}
            </div>
          </div>
          <div className="space-y-2">
            <label htmlFor="review" className="text-sm font-medium">
              Review
            </label>
            <Textarea
              id="review"
              placeholder="Write your review here..."
              value={reviewText}
              onChange={(e) => setReviewText(e.target.value)}
              rows={4}
            />
          </div>
          <Button type="submit" disabled={isSubmitting}>
            {isSubmitting ? "Submitting..." : "Submit Review"}
          </Button>
        </form>
      </div>
    </div>
  )
}
