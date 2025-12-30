function PostDetails({ post }: any) {
  if (!post) return <p>Loading...</p>;

  return (
    <div
      style={{
        maxWidth: "800px",
        margin: "auto",
        background: "#fff",
        padding: "20px",
        borderRadius: "12px",
      }}
    >
      <img
        src={`https://picsum.photos/seed/${post.id}/800/350`}
        alt={post.title}
        style={{ width: "100%", borderRadius: "10px" }}
      />

      <h1>{post.title}</h1>

      <p style={{ color: "#000", fontSize: "16px" }}>
        <b>User ID:{post.userId}</b> 
      </p>

      <p style={{ color: "#000", fontSize: "16px" }}>
        <b>Reactions:</b> 👍 {post.reactions?.likes} 👎 {post.reactions?.dislikes}
      </p>

      <p>{post.body}</p>

      <div style={{ marginTop: "10px" }}>
        {post.tags?.map((tag: string) => (
          <span
            key={tag}
            style={{
              marginRight: "10px",
              background: "#eee",
              padding: "5px 10px",
              borderRadius: "20px",
            }}
          >
            #{tag}
          </span>
        ))}
      </div>
    </div>
  );
}

export default PostDetails;
