import Link from 'next/link'
import React from 'react'

function Posts({posts}:any) {

  return (
    <div>
        <ul>
            {
                posts.map((post:any)=>{
                    return <li key={post.id}>
                        <Link href={`/posts/${post.id}`}>{post.title}</Link>
                    </li>
                })
            }
        </ul>
    </div>
  )
}

export default Posts