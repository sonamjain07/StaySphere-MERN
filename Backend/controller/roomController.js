// roomController.js - FULL CODE (Backend stays same as you provided)
import roomModel from "../models/roomModel.js";

export const getRooms = async (req, res) => {
  try {
    const rooms = await roomModel.find();

    res.status(200).json({
      success: true,
      data: rooms,
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to fetch rooms",
      error: error.message,
    });
  }
};

export const getRoomsById = async (req, res) => {
  try {
    const room = await roomModel.findById(req.params.id);

    if (!room) {
      return res.status(404).json({
        success: false,
        message: "Room not found",
      });
    }

    res.status(200).json({
      success: true,
      data: room,
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to fetch room",
      error: error.message,
    });
  }
};

export const postRooms = async (req, res) => {
  try {
    const { roomNumber, roomType, price, description } = req.body;

    if (!roomNumber || !roomType || !price) {
      return res.status(400).json({
        success: false,
        message: "roomNumber, roomType & price are required",
      });
    }

    // Check duplicate roomNumber
    const existingRoom = await roomModel.findOne({ roomNumber });
    if (existingRoom) {
      return res.status(400).json({
        success: false,
        message: "Room with this number already exists",
      });
    }

    // ⭐ Save full image URL
    const imagePath = req.file 
      ? `${req.protocol}://${req.get("host")}/api/uploads/${req.file.filename}`
      : null;

    const newRoom = new roomModel({
      roomNumber,
      roomType,
      price,
      description,
      image: imagePath,
    });

    await newRoom.save();

    res.status(201).json({
      success: true,
      message: "Room added successfully",
      data: newRoom,
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to create room",
      error: error.message,
    });
  }
};

export const updateRooms = async (req, res) => {
  try {
    const updates = req.body;

    // If image uploaded
    if (req.file) {
      updates.image = `${req.protocol}://${req.get("host")}/api/uploads/${req.file.filename}`;
    }

    const updatedRoom = await roomModel.findByIdAndUpdate(
      req.params.id,
      updates,
      { new: true }
    );

    if (!updatedRoom) {
      return res.status(404).json({
        success: false,
        message: "Room not found",
      });
    }

    res.status(200).json({
      success: true,
      message: "Room updated successfully",
      data: updatedRoom,
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to update room",
      error: error.message,
    });
  }
};

export const deleteRooms = async (req, res) => {
  try {
    const deletedRoom = await roomModel.findByIdAndDelete(req.params.id);

    if (!deletedRoom) {
      return res.status(404).json({
        success: false,
        message: "Room not found",
      });
    }

    res.status(200).json({
      success: true,
      message: "Room deleted successfully",
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to delete room",
      error: error.message,
    });
  }
};