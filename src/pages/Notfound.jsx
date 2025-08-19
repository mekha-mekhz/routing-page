import React from "react";

function Notfound() {
    return (
        <div className="flex items-center justify-center min-h-screen bg-gray-50">
            <div className="text-center p-6">
                <h1 className="text-2xl font-semibold text-gray-800 mb-3">
                    Oops! 👋
                </h1>
                <p className="text-gray-600 mb-2">
                    Sorry, the page you’re looking for isn’t available.
                </p>
                <p className="text-gray-500">
                    Please check the link or return to the homepage.
                </p>
            </div>
        </div>
    );
}

export default Notfound;
