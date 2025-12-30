import React from "react";
import Posts from "./posts";

async function page() {
  const res = await fetch("https://dummyjson.com/posts", {
    cache: "no-store",
  });
  const data = await res.json();

  return (
    <div>
      <h1>All Posts</h1>
      <Posts posts={data.posts} />
    </div>
  );
}

export default page;
