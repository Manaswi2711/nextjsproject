
import React from 'react'
import PostDetails from './postdetails';

async function page({params}:any) {
    const {id} = await params;
    const res = await fetch(`https://dummyjson.com/posts/${id}`)
    const data = await res.json();
  return (
    <div>
        <PostDetails post={data}></PostDetails>
    </div>
  )
}

export default page
