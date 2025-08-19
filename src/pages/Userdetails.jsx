// import React from 'react'
import { useLoaderData, Link } from 'react-router-dom'

export async function userLoader() {
    const response = await fetch("https://jsonplaceholder.typicode.com/users/")
    if (!response.ok) {
        throw new Error("failed to fetch data")
    }
    return response.json()
}

function Userdetails() {
    const users = useLoaderData()

    return (
        <div className="max-w-3xl mx-auto">
            <h1 className="text-2xl font-bold mb-6">Users</h1>
            <ul className="space-y-4">
                {users.map((user) => (
                    <li
                        key={user.id}
                        className="p-4 bg-white shadow-md rounded-lg flex justify-between items-center"
                    >
                        <span className="font-medium">{user.id} - {user.name}</span>
                        <Link to={`/user/${user.id}`}>
                            <button className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition">
                                View User
                            </button>
                        </Link>
                    </li>
                ))}
            </ul>
        </div>
    )
}

export default Userdetails
