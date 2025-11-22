import bookingModel from "../models/bookingModel.js";


export const getBooking = async (req, res) => {
  try {
    const bookings = await bookingModel
      .find()
      .populate("userId", "name email")
      .populate("roomId", "roomNumber type price");

    res.status(200).json({
      success: true,
      data: bookings,
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to fetch bookings",
      error: error.message,
    });
  }
};


export const getBookingsById = async (req, res) => {
  try {
    const booking = await bookingModel
      .findById(req.params.id)
      .populate("userId", "name email")
      .populate("roomId", "roomNumber type price");

    if (!booking) {
      return res.status(404).json({
        success: false,
        message: "Booking not found",
      });
    }

    res.status(200).json({
      success: true,
      data: booking,
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to fetch booking",
      error: error.message,
    });
  }
};


export const postBooking = async (req, res) => {
  try {
    const { roomId, checkInDate, checkOutDate } = req.body;

    // Required field check
    if (!roomId || !checkInDate || !checkOutDate) {
      return res.status(400).json({
        success: false,
        message: "Please provide roomId, checkInDate, and checkOutDate",
      });
    }

    // User ID from token
    req.body.userId = req.user.id;

    const newBooking = new bookingModel(req.body);
    await newBooking.save();

    res.status(201).json({
      success: true,
      message: "Booking created successfully",
      data: newBooking,
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Booking creation failed",
      error: error.message,
    });
  }
};
