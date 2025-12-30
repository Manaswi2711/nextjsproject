import React from "react";
import PostDetails from "./postdetails";

async function page({ params }: { params: Promise<{ id: string }> }) {

  const { id } = await params;

  const res = await fetch(`https://dummyjson.com/posts/${id}`, { cache: "no-store" });
  const data = await res.json();

  return <PostDetails post={data} />;
}

export default page;
