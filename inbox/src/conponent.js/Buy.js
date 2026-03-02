import React from 'react'
import "./Buy.css"


import img1 from "../buy/1.png"
import img2 from "../buy/2.png"
import img3 from "../buy/3.png"
import img4 from "../buy/4.png"
import img5 from "../buy/5.png"
import img6 from "../buy/6.png"
import img7 from "../buy/7.png"
import img8 from "../buy/8.png"
import img9 from "../buy/9.png"
import { useDispatch } from 'react-redux'
import { addToCart } from '../redux/cartSlice'

function BuyPage() {
  const dispatch = useDispatch()
  const product = [
    { id: 17, name: "IDEAS", Image: img1, price: 98, price1: 159 },
    { id: 18, name: "THE EDIT", Image: img2, price: 98, price1: 159 },
    { id: 19, name: "LIFE OF HAPPINESS", Image: img3, price: 98, price1: 159 },
    { id: 20, name: "STORYTELLING", Image: img4, price: 98, price1: 159 },

    { id: 21, name: "MY LIFE", Image: img5, price: 98, price1: 159 },
    { id: 22, name: "WORK", Image: img6, price: 98, price1: 159 },
    { id: 23, name: "INTERVIEWS", Image: img7, price: 98, price1: 159 },
    { id: 24, name: "FIELD NOTES", Image: img8, price: 98, price1: 159 },
  ]
  return (
    <div>
      <hr />
       <p className='oder-place'>Question everything, learn something</p>
      <hr />
      <p className='para-one'>HISTORY BOOKS</p>

      <div className='container'>
        {product.map((pro) => (
          <div className='card' key={pro.id}>
            <img className='card-image' src={pro.Image} alt="probiotic image" width={250} />
            <h3 className='card-name'>{pro.name}</h3>
            <p className='card-price'>₹{pro.price}/-
              <span > ₹{pro.price1}/-</span>
            </p>
            <button className='card-button' onClick={() => dispatch(addToCart(pro))}>Add to Cart</button>
          </div>

        ))}
      </div>
    </div>
  )
}

export default BuyPage