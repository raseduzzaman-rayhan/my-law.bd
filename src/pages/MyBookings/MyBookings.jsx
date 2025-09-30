import React, { useContext } from 'react';
import { LawyerAppointmentContext } from '../../components/Root/Root';
import NoAppointment from '../../components/NoAppointment/NoAppointment';
import AllAppointment from '../../components/AllAppointment/AllAppointment';

const MyBookings = () => {

    const { bookedIdList, lawyersList } = useContext(LawyerAppointmentContext);

    const bookedList = lawyersList.filter(lawyer =>
        bookedIdList.includes(String(lawyer.id))
    );


    return (
        <div>
            {bookedList.length === 0 ? (
                <NoAppointment />
            ) : (
                <AllAppointment bookedList={bookedList}></AllAppointment>
            )}
        </div>
    );
};

export default MyBookings;

