"use client"
import { useParams } from 'next/navigation'

export default function ProductDetails() {
    const {id} =  useParams()
    console.log(id)
  return (
    <>
      <h1>product details</h1>
    </>
  )
}
