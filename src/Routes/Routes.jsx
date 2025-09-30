import React, { Suspense } from 'react';
import { createBrowserRouter } from 'react-router';
import Root from '../components/Root/Root';
import Loading from '../components/Loading/Loading';
import Home from '../pages/Home/Home';
import LawyerDetails from '../pages/LawyerDetails/LawyerDetails';
import MyBookings from '../pages/MyBookings/MyBookings';
import Blogs from '../pages/Blogs/Blogs';
import ErrorPage from '../pages/ErrorPage/ErrorPage';
import ErrorElement from '../components/errorElement/ErrorElement';

export const router = createBrowserRouter([
    {
        path: "/",
        Component: Root,
        children: [
            {
                index: true,
                path: "/",
                loader: () => fetch('./lawyersList.json'),
                hydrateFallbackElement: <Loading></Loading>,
                element: <Suspense fallback={<Loading></Loading>}>
                    <Home></Home>
                </Suspense>
            },
            {
                path: "/lawyerDetails/:id",
                errorElement: <ErrorElement />,
                loader: () => fetch('./lawyersList.json'),
                Component: LawyerDetails
            },
            {
                path: "/myBookings",
                Component: MyBookings
            },
            {
                path: "/blogs",
                loader: () => fetch('./blogs.json'),
                hydrateFallbackElement: <Loading></Loading>,
                Component: Blogs
            }
        ]
    },
    {
        path: "/*",
        Component: ErrorPage,
    }
]);