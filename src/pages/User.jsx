import axios from 'axios'
import React, { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'

function User() {
    const { id } = useParams()
    const [user, setUser] = useState(null)
    const [loading, setLoading] = useState(true)

    useEffect(() => {
        axios.get(`https://jsonplaceholder.typicode.com/users/${id}`)
            .then((response) => {
                console.log(response.data)
                setUser(response.data)
                setLoading(false)
            })
            .catch((error) => {
                console.error(error)
                setUser(null)
                setLoading(false)
            })
    }, [id])

    if (loading) {
        return <h2 className="text-center text-gray-500 mt-6">Loading data...</h2>
    }

    if (!user) {
        return <h2 className="text-center text-red-500 mt-6">❌ User not found</h2>
    }

    return (
        <div className="max-w-lg mx-auto mt-8 p-6 bg-white shadow-lg rounded-2xl">
            <h1 className="text-2xl font-bold mb-4 text-gray-800">👤 User Details</h1>
            <p className="mb-2"><span className="font-semibold">Name:</span> {user.name}</p>
            <p className="mb-2"><span className="font-semibold">Email:</span> {user.email}</p>
            <p className="mb-2"><span className="font-semibold">Phone:</span> {user.phone}</p>
            <p className="mb-2"><span className="font-semibold">Company:</span> {user.company?.name}</p>
            <p className="mb-2"><span className="font-semibold">Website:</span> {user.website}</p>
        </div>
    )
}

export default User
