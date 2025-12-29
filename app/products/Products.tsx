import React from 'react';

function Products( {products}) {
  return (
    <div>
      
      <ul  className='grid grid-cols-6 gap-4 border border-2 border-dark rounded'>
        {products.map((product:any) => (
          <li key={product.id} className='text-center border border-1 border-grey m-2 p-2'>
            <img src={product.thumbnail}/>
            <p>{product.title}</p>
           </li>
        ))}
      </ul>
    </div>
  );
}

export default Products;
