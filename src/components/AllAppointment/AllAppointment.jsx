import React from 'react';
import CancelAppointment from '../CancelAppointment/CancelAppointment.jsx';
import Recharts from '../Recharts/Recharts.jsx';


const AllAppointment = ({ bookedList }) => {



    return (
        <div className="max-w-6xl min-h-screen mx-auto p-6 space-y-6">
            {/* charts */}
            <div className="bg-white p-6 rounded-lg shadow space-y-4 border-2 border-blue-50 poppins">
                {
                    <Recharts bookedList={bookedList}></Recharts>
                }
            </div>
            {/* Header */}
            <div className="bg-gray-100 p-6 rounded-lg text-center border-2 border-blue-50 poppins">
                <h2 className="text-4xl font-extrabold text-gray-700">My Today Appointments : {bookedList.length}</h2>
                <p className="text-gray-500 mt-2">
                    Our platform connects you with verified, experienced Lawyers across various specialties — all at your convenience.
                </p>
            </div>

            {/* Appointment Section */}
            <div className="flex flex-col gap-5">
                {
                    bookedList.map(singleLawyer => <CancelAppointment
                        key={singleLawyer.id}
                        singleLawyer={singleLawyer}
                    ></CancelAppointment>)
                }
            </div>
        </div>
    );
};

export default AllAppointment;
