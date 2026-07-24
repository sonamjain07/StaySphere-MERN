import bookingModel from "../models/bookingModel.js";

export const getBooking = async (req, res) => {
  const bookings = await bookingModel
    .find()
    .populate("roomId");

  res.json(bookings);
};

export const getBookingsById = async(req,res)=>{
    const booking = await bookingModel.findById(req.params.id);
    res.json(booking);
};

export const postBooking = async(req,res)=>{

    const { roomId, checkInDate, checkOutDate } = req.body;

    req.body.userId = req.user.id;

    const booking = new bookingModel(req.body);

    await booking.save();

    res.status(201).json({
        success:true,
        message:"Booking Successful",
        data:booking,
    });
};