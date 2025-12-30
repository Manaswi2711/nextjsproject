import Link from 'next/link'
import React from 'react'

function Users({users}:any) {

  return (
    <div>
        <ul>
            {
                users.map((user:any)=>{
                    return <li key={user.id}><Link href={`/users/${user.id}`}>{user.username}</Link></li>
                })
            }
        </ul>
    </div>
  )
}

export default Users