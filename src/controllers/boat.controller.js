import * as boatService from "../services/boat.service.js";
// Get all boats
const getAllBoats = async (req, res) => {
  try {
    const boats = await boatService.getAllBoats();
    res.json(boats);
  } catch (error) {
    console.error("Get all boats error:", error);
    throw error
  }
};

// Get single boat by ID
const getBoatById = async (req, res) => {
  try {
    const { id } = req.params;
    const boat = await boatService.getBoatById(id);
    res.json(boat);
  } catch (error) {
    console.error("Get boat by ID error:", error);
    throw error
  }
};

// Create a new boat
const createBoat = async (req, res) => {
  try {
    const {name, capacity,description,dimensions,imageUrl, price} = req.body;
    const boat = await boatService.createBoat(name, capacity,description,dimensions,imageUrl, price);
    res.status(201).json(boat);
  } catch (error) {
    console.error("Create boat error:", error);
    throw error
  }
};

// Update a boat
const updateBoat = async (req, res) => {
  try {
    const { id } = req.params;
    const { name, capacity, price, isActive } = req.body;
    const boat = await boatService.updateBoat(id, name, capacity, price, isActive);
    res.json(boat);
  } catch (error) {
    console.error("Update boat error:", error);
    throw error
  }
};

// Delete a boat

const deleteBoat = async (req, res) => {
  try {
    const { id } = req.params;
    await boatService.deleteBoat(id);
    res.json({ message: "Boat deleted successfully" });
  } catch (error) {
    console.error("Delete boat error:", error);
    throw error
  }
};

//multipe delete
 const deleteBoats = async (req, res) => {
  try {
    const { selected } = req.body;
    if (!Array.isArray(selected)) {
      return res.status(400).json({ error: 'Expected an array' });
    }
    await boatService.deleteMultipleBoats(selected);
    res.json({ message: "Boats deleted successfully" });
  } catch (error) {
    console.error("Delete multiple boats error:", error);
    throw error
  }
};

export {
  getAllBoats,
  getBoatById,
  createBoat,
  updateBoat,
  deleteBoat,
  deleteBoats
};