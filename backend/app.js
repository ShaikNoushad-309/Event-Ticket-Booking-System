import  express from 'express';
import authRoutes from "./routes/authRoutes.js";
import eventRoutes from "./routes/eventRoutes.js";
import bookingRoutes from "./routes/bookRoutes.js";
import userRoutes from "./routes/userRoutes.js";
import {connectDB} from "./config/connectDB.js";
import dotenv from 'dotenv';
dotenv.config();

const app = express();
const port = process.env.PORT || 3000;

app.use(express.json());
try{
await connectDB();
}catch(err){
    console.log("Error while connecting to DB: ",err.message);
    // process.exit(1);
}  

app.get('/', (req, res) => {
    console.log("Got GET request at /");
    res.send({success:true,message:"Got GET request at /"});
});

app.use("/api/auth", authRoutes);
app.use("/api/events", eventRoutes);
app.use("/api/bookings", bookingRoutes); 
app.use("/api/users", userRoutes); 


app.listen(port, () => {
    return console.log(`Server started on port ${port}!`);
});

export default app;