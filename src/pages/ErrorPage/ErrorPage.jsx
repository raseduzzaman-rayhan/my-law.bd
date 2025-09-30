import React from 'react';
import error404 from '../../assets/lottie/error404.json'
import Lottie from 'lottie-react';
import { useNavigate } from 'react-router';

const ErrorPage = () => {
    const navigate = useNavigate();

    return (
        <div className="flex flex-col lg:flex-row items-center justify-center gap-6 lg:gap-12 mt-12 px-6 text-center lg:text-left">

            {/* Illustration */}
            <div className="relative flex justify-center lg:justify-start">
                <Lottie
                    animationData={error404}
                    loop={true}
                    className="w-64 h-64 sm:w-80 sm:h-80 lg:w-[420px] lg:h-[420px]"
                />
            </div>

            {/* Text */}
            <div className="max-w-md">
                <h1 className="text-3xl sm:text-4xl font-bold text-gray-800">
                    Oops, <span className="text-blue-600">nothing</span> here...
                </h1>
                <p className="text-gray-500 mt-3 text-base sm:text-lg">
                    Uh oh, we can’t seem to find the page you’re looking for. <br />
                    Try going back to the previous page or contact us for more
                    information.
                </p>

                <div className="flex flex-col sm:flex-row gap-4 mt-6 justify-center lg:justify-start">
                    <button
                        onClick={() => navigate(-1)}
                        className="px-6 py-3 rounded-full bg-blue-600 text-white font-medium shadow hover:bg-blue-700 transition"
                    >
                        Go Back
                    </button>
                    <button
                        onClick={() => navigate('/')}
                        className="px-6 py-3 rounded-full border border-blue-600 text-blue-600 font-medium shadow hover:bg-blue-50 transition"
                    >
                        Go Home
                    </button>
                </div>
            </div>
        </div>
    );
};

export default ErrorPage;