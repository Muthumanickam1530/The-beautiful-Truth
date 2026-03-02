import React from 'react'
import "./Watch.css"
import NavPage from '../header.js/Nav'
import img1 from "../images/1.png"
import img2 from "../images/2.png"
import img3 from "../images/3.png"
import img5 from "../images/5.png"
import img6 from "../images/6.png"
import img7 from "../images/7.png"
import img8 from "../images/8.png"
import img10 from "../images/10.png"
import FooterPage from '../footer.js/Footer'
import { addToCart } from '../redux/cartSlice'
import { useDispatch } from 'react-redux'




function WatchPage() {
  const dispatch = useDispatch()
  const product = [
    { id: 1, name: "STORYTELLING", Image: img1, price: 98, price1: 159 },
    { id: 2, name: "MAGAZINE", Image: img2, price: 98, price1: 159 },
    { id: 3, name: "FILM CLUS", Image: img3, price: 98, price1: 159 },
    { id: 4, name: "DOCUMENTARIES", Image: img10, price: 98, price1: 159 },

    { id: 5, name: "STORR ON STORIES", Image: img5, price: 98, price1: 159 },
    { id: 6, name: "INTERBIEW", Image: img6, price: 98, price1: 159 },
    { id: 7, name: "FILM CLUB", Image: img7, price: 98, price1: 159 },
    { id: 8, name: "STORR ON STORIES", Image: img8, price: 98, price1: 159 },
  ]
  return (
    <div>
      <hr />
      <p className='oder-place'>Question everything, learn something</p>
      <hr />
      <p className='para-one'>FILM BOOKS</p>

      <div className='container'>
        {product.map((pro) => (
          <div className='card' key={pro.id}>
            <img className='card-image' src={pro.Image} alt="probiotic image" width={250} />
            <h3 className='card-name'>{pro.name}</h3>
            <p className='card-price'>₹{pro.price}/-
              <span > ₹{pro.price1}</span>/-
            </p>
            <button className='card-button' onClick={() => dispatch(addToCart(pro))}>Add to Cart</button>
          </div>

        ))}
      </div>
    </div>
  )
}


export default WatchPage