import React from 'react'
import Products from './Products';
async function page() {
    const res=await fetch("https://dummyjson.com/products")
    const data=await res.json();
    console.log(data);
  return (
    <div>
      <h1>
        Products Here
       
      </h1>
       <Products products={data.products}/>
    </div>
  )
}

export default page
