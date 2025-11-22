import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
dotenv.config();
import DB from './config/DB.js';
import authRoute from './routes/authRoute.js';
import roomRoute from './routes/roomRoute.js';
import bookingRoute from './routes/bookingRoute.js';




const app = express();


app.use(cors());
app.use(express.json());
DB();

app.use('/api/users',authRoute);
app.use('/api/rooms',roomRoute);
app.use('/api/bookings',bookingRoute);

app.use('/api/uploads', express.static('uploads'));


let Port = process.env.PORT || 5000;

app.listen(Port, () => {
    console.log(`Server is running on port ${Port}`);
});