import Equipment from "../models/Equipment.js";

// ✅ Get all equipment (exclude __v)
export const getEquipment = async (req, res) => {
  try {
    const equipment = await Equipment.find({}, { __v: 0 });
    res.json({ success: true, equipment });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Error fetching equipment",
      error: error.message,
    });
  }
};

// ✅ Create new equipment
export const createEquipment = async (req, res) => {
  try {
    const { name, category, quantity, base } = req.body;

    const newEquipment = new Equipment({ name, category, quantity, base });
    await newEquipment.save();

    // Remove __v before sending
    const { __v, ...equipmentData } = newEquipment.toObject();

    res.status(201).json({ success: true, equipment: equipmentData });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Error adding equipment",
      error: error.message,
    });
  }
};

// ✅ Delete equipment by ID
export const deleteEquipment = async (req, res) => {
  try {
    const { id } = req.params;
    const deleted = await Equipment.findByIdAndDelete(id);

    if (!deleted) {
      return res.status(404).json({ success: false, message: "Equipment not found" });
    }

    res.json({ success: true, message: "Equipment deleted successfully" });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Error deleting equipment",
      error: error.message,
    });
  }
};

// ✅ Update equipment by ID
export const updateEquipment = async (req, res) => {
  try {
    const { id } = req.params;
    const { name, category, quantity, base } = req.body;

    const updated = await Equipment.findByIdAndUpdate(
      id,
      { name, category, quantity, base },
      { new: true, runValidators: true, projection: { __v: 0 } } // exclude __v
    );

    if (!updated) {
      return res.status(404).json({ success: false, message: "Equipment not found" });
    }

    res.json({ success: true, equipment: updated });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Error updating equipment",
      error: error.message,
    });
  }
};
