import React from "react";
import { Link } from "react-router";
import { MdOutlineSearchOff } from "react-icons/md";

const ErrorElement = () => {
    return (
        <div className="flex flex-col items-center justify-center min-h-screen bg-gradient-to-br from-gray-50 to-gray-200 p-6">
            {/* Icon */}
            <MdOutlineSearchOff className="text-red-500 text-7xl mb-4 animate-bounce" />

            {/* Heading */}
            <h1 className="text-4xl font-bold text-gray-800 mb-2">
                Sorry, Lawyer Not Found!
            </h1>

            {/* Message */}
            <p className="text-lg text-gray-600 text-center max-w-md mb-6">
                The lawyer you are looking for does not exist or may have been removed.
                Please try searching again or go back to the homepage.
            </p>

            {/* Go back button */}
            <Link
                to="/"
                className="px-6 py-3 bg-red-500 hover:bg-red-600 text-white rounded-lg shadow-lg transition-all duration-300"
            >
                Go Back Home
            </Link>
        </div>
    );
};

export default ErrorElement;
