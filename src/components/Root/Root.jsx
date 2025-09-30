import React, { createContext, useEffect, useState } from 'react';
import { NavLink, Outlet, useNavigate } from 'react-router';
import Navbar from '../Navbar/Navbar';
import Footer from '../Footer/Footer';
import { addToBookedDB, getBookedAppointment, removeBookedDB } from '../../utility/addRemoveToDB';
import { toast } from 'react-toastify';

export const LawyerAppointmentContext = createContext(null);

const Root = () => {
    const links = <>
        <NavLink to="/" className="mr-1 px-3 md:py-2 py-1 
             hover:bg-green-700 hover:text-white text-sm md:text-lg font-normal rounded-lg lg:hover:bg-transparent lg:hover:text-inherit">Home</NavLink>

        <NavLink to="/mybookings" className="mr-1 px-3 md:py-2 py-1 
             hover:bg-green-700 hover:text-white text-sm md:text-lg font-normal rounded-lg lg:hover:bg-transparent lg:hover:text-inherit">My Bookings</NavLink>

        <NavLink to="/blogs" className="mr-1 px-3 md:py-2 py-1 
             hover:bg-green-700 hover:text-white text-sm md:text-lg font-normal rounded-lg lg:hover:bg-transparent lg:hover:text-inherit">Blogs</NavLink>

        <NavLink to="/*" className="mr-1 px-3 md:py-2 py-1 
             hover:bg-green-700 hover:text-white text-sm md:text-lg font-normal rounded-lg lg:hover:bg-transparent lg:hover:text-inherit">Contact Us</NavLink>
    </>
    const navigate = useNavigate();

    const [lawyersList, setLawyersList] = useState([]);
    const [bookedIdList, setBookedIdList] = useState(getBookedAppointment());

    useEffect(() => {
        fetch('./lawyersList.json')
            .then(res => res.json())
            .then(data => setLawyersList(data));
    }, []);

    const handleAppointment = (id, name) => {
        const alreadyBooked = bookedIdList.find(
            (bookedId) => parseInt(bookedId) === parseInt(id)
        );

        if (alreadyBooked) {
            toast.warning(`You have already booked ${name}!`);
        } else {
            toast.success(`Successfully booked ${name}!`);
            addToBookedDB(id);

            const totalStoredId = [...bookedIdList, String(id)];
            setBookedIdList(totalStoredId);

            navigate("/myBookings");
        }
    };
    const handleRemoveAppointment = (id, name) => {

        removeBookedDB(String(id));
        setBookedIdList(prev => prev.filter(bookedId => bookedId !== String(id))); // state update
        toast.error(`Booking cancelled for ${name}`);
    };



    return (
        <div className='flex flex-col min-h-screen'>
            <div className="sticky top-0 z-10">
                <Navbar links={links}></Navbar>
            </div>
            <div className="">
                <LawyerAppointmentContext.Provider value={{ handleAppointment, bookedIdList, lawyersList, handleRemoveAppointment }}>
                    <Outlet></Outlet>
                </LawyerAppointmentContext.Provider>
            </div>
            <Footer links={links}></Footer>
        </div>
    );
};

export default Root;
