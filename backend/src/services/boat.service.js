import prisma from '../lib/prisma.js';


export const getAllBoats = async () => {
    try {
        const boats = await prisma.boat.findMany({
            orderBy: { id: "desc" },
        });
        if (!boats) {
            throw new Error("there are no Boats yet , create one first",status=404);
        }
        return boats;
    } catch (error) {
        console.error("Get all boats error:", error);
        throw error
    }
};

export const getBoatById = async (id) => {
    try {
        const boat = await prisma.boat.findUnique({
            where: { id: parseInt(id) },
        });
        if (!boat) {
            throw new Error("the boat not found ",status=404);
        }
        return boat;
    } catch (error) {
        console.error("Get boat by ID error:", error);
        throw error
    }
};


export const createBoat = async (name, capacity,description,dimensions,imageUrl, price) => {
    try {
        const boat = await prisma.boat.create({
            data: {
                name,
                description,
                dimensions,
                imageUrl,
                capacity,
                price,
                isActive:true,
            },
        });
        return boat;
    } catch (error) {
        console.error("Create boat error:", error);
        throw error
    }
};

export const updateBoat = async (id, name, capacity, description, dimensions, imageUrl, price, isActive) => {
    try {
        const boat = await prisma.boat.update({
            where: { id: parseInt(id) },
            data: {
                name,
                description,
                dimensions,
                imageUrl,
                capacity: parseInt(capacity),
                price: parseFloat(price),
                isActive: isActive !== undefined ? Boolean(isActive) : true,
            },
        });
        if (!boat) {
            throw new Error("Boat not found");
        }
        return boat;
    } catch (error) {
        console.error("Update boat error:", error);
        throw error
    }
};

export const deleteBoat = async (id) => {
    try {
        const cheackBoatBookings = await prisma.booking.findMany({
            where: {
                boatId: parseInt(id)
            }
        })
        if (cheackBoatBookings.length > 0) {
            throw new Error("Boat has bookings and cannot be deleted");
        }
        const boat = await prisma.boat.delete({
            where: { id: parseInt(id)},
        });
        if (!boat) {
            throw new Error("Boat not found");
        }
        return boat;
    } catch (error) {
        console.error("Delete boat error:", error);
        throw error
    }
};

