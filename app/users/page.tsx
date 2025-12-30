import React from 'react'

async function page({ params }: any) {
  const { id } = params;

  const res = await fetch(`https://dummyjson.com/users/${id}`);
  const data = await res.json();

  return (
    <div className="p-5">
      <h1 className="text-4xl mb-4">
        {data.firstName} {data.lastName}
      </h1>

      <img
        src={data.image}
        alt={data.firstName}
        width={200}
      />
    </div>
  );
}

export default page;
