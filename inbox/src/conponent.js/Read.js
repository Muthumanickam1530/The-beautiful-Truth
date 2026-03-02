import React from 'react'
import "./Read.css"

import img1 from "../read/1.png"
import img2 from "../read/2.png"
import img3 from "../read/3.png"
import img4 from "../read/4.png"
import img5 from "../read/5.png"
import img7 from "../read/7.png"
import img6 from "../read/6.png"
import img8 from "../read/8.png"
import img9 from "../read/9.png"
import { useDispatch } from 'react-redux'
import { addToCart } from '../redux/cartSlice'



function ReadPage() {
  const dispatch=useDispatch()
  const product = [
    { id: 9, name: "RESISTANCE BECOMES THE TRAP", Image: img1, price:98, price1: 159 },
    { id: 10, name: "THE BEST OF THE EDIT 2025", Image: img2, price:98, price1: 159 },
    { id: 11, name: "THE BEAUTIFUL TRUTH'S BEST", Image: img3, price:98, price1: 159 },
    { id: 12, name: "MEANINGFUL GIFT GUIDE 2025", Image: img4, price:98, price1: 159 },

    { id: 13, name: "THE FILMS THAT GIVE US HOPE", Image: img5, price:98, price1: 159 },
    { id: 14, name: "THE LONG VIEW OF BELONGING", Image: img6, price:98, price1: 159 },
    { id: 15, name: "FILM CLUB", Image: img7, price:98, price1: 159 },
    { id: 16, name: "MY LIFE ON PURPOSE", Image: img8, price:98, price1: 159 },
  ]
  return (
    <div>
      <hr/>
       <p className='oder-place'>Question everything, learn something</p>
      <hr/>
      <p className='para-one'>SCIENCE BOOKS</p>
      
      <div className='container'>
        {product.map((pro) => (
          <div className='card' key={pro.id}>
            <img className='card-image' src={pro.Image} alt="probiotic image" width={250} />
            <h3 className='card-name'>{pro.name}</h3>
            <p className='card-price'>₹{pro.price}/-
              <span > ₹{pro.price1}/-</span>
            </p>
            <button className='card-button' onClick={()=>dispatch(addToCart(pro))}>Add to Cart</button>
          </div>

        ))}
      </div>
    </div>
  )
}


export default ReadPage