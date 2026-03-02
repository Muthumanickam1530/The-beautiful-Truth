import React from 'react'
import NavPage from "./header.js/Nav"
import FooterPage from "../src/footer.js/Footer"
import WatchPage from "./conponent.js/Watch"
import ReadPage from './conponent.js/Read'
import BuyPage from "./conponent.js/Buy"
import DocumentariesPage from "./conponent.js/Documentaries"
import CartPage from "../src/conponent.js/cartsPage"
import { BrowserRouter, Route, Routes } from "react-router-dom"
import Upload from './conponent.js/AdminPage'


const App = () => {
  return (
    <div>
      {/* < NavPage/> */}
      {/* <WatchPage/> */}
      {/* <ReadPage/> */}
      {/* <BuyPage/> */}
      {/* <FooterPage/> */}
      <BrowserRouter>
        < NavPage />
        <Routes>
          <Route path='/cart' element={<CartPage/>}/>
          <Route path='/' element={<WatchPage />} />
          <Route path='/two' element={<ReadPage />} />
          <Route path='/three' element={<BuyPage />} />
          <Route path="/doc" element={<DocumentariesPage />} />
          <Route path='/four' element={<Upload/>}/>
          <Route path='*' element={<h1>Not Found</h1>} />
        </Routes>
        <FooterPage />
      </BrowserRouter>



    </div>
  )
}

export default App