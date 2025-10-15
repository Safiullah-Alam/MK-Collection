import React from 'react'
import Navbar from '../components/Navbar'
import ProductSection from '../components/ProductSection'

const page = () => {
  return (
    <div>
      <Navbar/>
      <div className='text-center text-red-500 mx-10 my-6'>
        After Clicking on Buy Now in View Details, You will be Redirected to Owners WhatsApp. Product Payment will be <b>Cash On Delivery</b> after you confirm the Product is what you Order.
      </div>
      <ProductSection/>
    </div>
  )
}

export default page
