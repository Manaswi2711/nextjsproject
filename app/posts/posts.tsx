import Link from "next/link";
import React from "react";

function Posts({ posts }: any) {
  return (
    <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(250px,1fr))", gap: "20px" }}>
      {posts.map((post: any) => (
        <div
          key={post.id}
          style={{
            border: "1px solid #ddd",
            borderRadius: "10px",
            padding: "15px",
            background: "#fff",
          }}
        >
          <img
            src={`https://picsum.photos/seed/${post.id}/400/200`}
            alt={post.title}
            style={{ width: "100%", borderRadius: "8px" }}
          />

          <h3>{post.title}</h3>
          <p>{post.body.slice(0, 80)}...</p>

          <Link href={`/posts/${post.id}`}>
            Read More →
          </Link>
        </div>
      ))}
    </div>
  );
}

export default Posts;
