import React from 'react';
import Users from './Users';


async function getUsers() {
  const response = await fetch("https://dummyjson.com/users", { cache: "no-store" });
  const data = await response.json();
  return data.users; 
}

export default async function AllUsers() {
  const users = await getUsers();

  return (
    <aside className="w-1/4 border-r p-4 bg-gray-50">
      <h1 className="text-2xl font-semibold mb-4">All Users</h1>
      <Users users={users} />
    </aside>
  );
}
