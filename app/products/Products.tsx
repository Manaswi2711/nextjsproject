
import Link from 'next/link'
import React from 'react'

function Products({products}:any) {
    
  return (
    <div>
        <h2>Products</h2>
        <ul>
            {products.map((product:any)=>{
                return <li key={product.id}>
                    <Link href={`/products/${product.id}`}>{product.title}</Link>
                </li>
            })}
        </ul>
    </div>  
  )
}

export default Products