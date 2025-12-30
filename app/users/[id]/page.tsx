// app/users/[id]/page.tsx
import React from "react";

async function UserPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;

  const res = await fetch(`https://dummyjson.com/users/${id}`, { cache: "no-store" });
  const user = await res.json();

  return (
    <div style={{ maxWidth: "600px", margin: "50px auto", padding: "20px", background: "#fff", borderRadius: "12px" }}>
      <img
        src={user.image}
        alt={user.firstName}
        style={{ width: "100%", borderRadius: "10px", marginBottom: "20px" }}
      />
      <h1>{user.firstName} {user.lastName}</h1>
      <p><b>Username:</b> {user.username}</p>
      <p><b>Email:</b> {user.email}</p>
      <p><b>Phone:</b> {user.phone}</p>
      <p><b>Age:</b> {user.age}</p>
      <p><b>Gender:</b> {user.gender}</p>
      <p><b>Blood Group:</b> {user.bloodGroup}</p>
    </div>
  );
}

export default UserPage;
