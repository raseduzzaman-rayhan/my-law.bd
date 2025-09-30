const getBookedAppointment = () => {
    try {
        const data = localStorage.getItem("bookedList");
        return data ? JSON.parse(data) : [];
    }
    catch {
        return [];
    }
};
// Add to DB : 
const addToBookedDB = (id) => {
    const bookedLawyerData = getBookedAppointment() || [];
    const updatedBookedLawyerData = [...bookedLawyerData];

    const isAlreadyBooked = updatedBookedLawyerData.find((clickedId) => clickedId == id);

    if (isAlreadyBooked) {
        return;

    } else {
        updatedBookedLawyerData.push(id);
        localStorage.setItem("bookedList", JSON.stringify(updatedBookedLawyerData));
        return;
    }
};
// Remove from DB : 
const removeBookedDB = (id) => {
    const bookedLawyerData = getBookedAppointment() || [];
    const updatedBookedLawyerData = [...bookedLawyerData];
    const updatedBookedList = updatedBookedLawyerData.filter(item => item !== id);
    localStorage.setItem("bookedList", JSON.stringify(updatedBookedList));
};

export { addToBookedDB, getBookedAppointment, removeBookedDB };