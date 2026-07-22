import prisma from "../lib/prisma";

// Get all bookings
// submit booking ( trigger that notification the admin)

// quierys :
// get booking by date 
// get booking by state

// statistics:
// get booking count by boats  -> famouce boat / chart 
// get booking count by day  -> Chart
// get booking count by month  -> Chart  
// get booking count by state  -> Chart
// get avg of price of bookings  -> Chart


// admin :
// confirme booking  (trigger send email / message to client for next step of the process)
// cancel booking  

// palning the bookings manuelely :
// get the clander of the bookings 


export const getAllBookings = async () => {
    try {
        const bookings = await prisma.booking.findMany(
            {
                orderBy: { date: "asc" },
            }
        );
        if (!bookings) {
            throw new Error("there are no bookings yet");
        }
        return bookings;
    } catch (error) {
        console.error("Get all bookings error:", error);
        throw error;
    }
};

export const getBookingById = async (id) => {
    try {
        const booking = await prisma.booking.findUnique({
            where: { id: parseInt(id) },
        });
        if (!booking) {
            throw new Error("the booking not found");
        }
        return booking;
    } catch (error) {
        console.error("Get booking by ID error:", error);
        throw error;
    }
};

export const submitBooking = async (date, boatId, clientId,durationHours,peopleCount,totalPrice) => {
    try {
        const existingBoat = await prisma.boat.findUnique({
            where: { id: parseInt(boatId) },
        });
        if (!existingBoat) {
            throw new Error("the boat not found");
        }
        const existingBooking = await prisma.booking.findUnique({
            where: { date: date },
        })
        const newBooking = await prisma.booking.create({ 
            data:{
                date,
                durationHours,
                peopleCount,
                totalPrice,
                boatId,
                clientId,
                status:"NEW"
            }
        });
        if (!newBooking) {
            throw new Error("the booking not found");
        }
        return newBooking;
    } catch (error) {
        console.error("Submit booking error:", error);
        throw error;
    }
}
