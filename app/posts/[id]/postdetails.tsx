import React from 'react'

function PostDetails({ post }:any) {
  if (!post) {
    return <p>Loading...</p>;
  }

  return (
    <div>
      <h1>{post.title}</h1>
      <p>{post.body}</p>
    </div>
  );
}


export default PostDetails