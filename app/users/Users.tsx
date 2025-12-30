import React from 'react';
import Link from 'next/link';

export default function Users({ users }: any) {
  return (
    <ul>
      {users.map((user: any) => (
        <li key={user.id} className="mb-2">
          <Link href={`/users/${user.id}`} className="text-blue-600 hover:underline">
            {user.username}
          </Link>
        </li>
      ))}
    </ul>
  );
}
