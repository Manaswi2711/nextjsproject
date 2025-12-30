import React from 'react';
import AllUsers from './AllUsers';

export default function UsersLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex">
      <AllUsers />
      <div className="flex-1 p-5">
        {children}
      </div>
    </div>
  );
}
