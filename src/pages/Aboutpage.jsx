import React from "react";

function Aboutpage() {
    return (
        <div className="max-w-4xl mx-auto bg-white shadow-xl rounded-2xl p-8">
            <h1 className="text-4xl font-bold mb-6 text-gray-800 text-center">
                About Our Company
            </h1>

            <p className="text-gray-600 mb-4 text-lg leading-relaxed">
                Welcome to <span className="font-semibold text-blue-600">TechVision</span>,
                a forward-thinking software company committed to building modern web
                applications that solve real-world problems. Our goal is to make
                technology simple, powerful, and accessible for everyone.
            </p>

            <h2 className="text-2xl font-semibold mt-6 mb-3 text-gray-700">
                🌟 What We Do
            </h2>
            <p className="text-gray-600 mb-4">
                We specialize in developing <span className="font-semibold">web apps,
                    mobile solutions, and cloud-based platforms</span>. Our products are built
                using modern tools like <span className="text-green-600 font-medium">
                    React</span>, <span className="text-purple-600 font-medium">Node.js</span>,
                and <span className="text-pink-600 font-medium">Tailwind CSS</span>.
            </p>

            <h2 className="text-2xl font-semibold mt-6 mb-3 text-gray-700">
                👩‍💻 Our Mission
            </h2>
            <p className="text-gray-600 mb-4">
                At TechVision, our mission is to empower businesses and individuals by
                delivering high-quality software solutions. We believe in continuous
                learning, innovation, and teamwork.
            </p>

            <h2 className="text-2xl font-semibold mt-6 mb-3 text-gray-700">
                📍 Contact Us
            </h2>
            <p className="text-gray-600">
                <strong>Email:</strong> support@techvision.com <br />
                <strong>Phone:</strong> +91 98765 43210 <br />
                <strong>Location:</strong> Bangalore, India
            </p>
        </div>
    );
}

export default Aboutpage;
