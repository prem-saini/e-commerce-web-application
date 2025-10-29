import React from 'react';
import Product from './Product';
import { Route, Routes } from 'react-router-dom';
import ProductDetails from './ProductDetails';


function Home() {    
    return (
  <>
  {/* <Product/> */}
      <Routes>
<Route path="" element={<Product/>} />
<Route path="/product/:id" element={<ProductDetails />} /> 
</Routes>
    </>
    )
    
  
}
export default Home
