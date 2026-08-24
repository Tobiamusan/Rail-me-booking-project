const express = require("express");
const mongoose = require("mongoose");
const app = express();
const PORT = 9000;

//Req body middleware
app.use(express.json());

// connect to mongoDB
const mongoURI = "mongodb://127.0.0.1:27017/railme" || process.env.DB_URI;
const connectDB = async () => {
    try {
        await mongoose.connect(mongoURI);
        console.log("mongodb connected succesfully!");

    } catch (error) {
        console.log("database connection failed:", error.message);
    }
};
connectDB();
app.get("/", (req, res) => {
    res.send("Welcome to Rail-me booking!");
});

// Define passenger Schema and model
const passengerSchema = new mongoose.Schema({
        name: {type: String},
        destination: {type: String},
        age: {type: Number},
        nextOfKinName: {type: String},
        nextOfKinNumber: {type: String},
}, {
    timestamps: true
 });

// passengermodel create
const Passenger = mongoose.model("Passenger", passengerSchema);

//1. Endpoint to accept data of people who booked the train
app.post("/booking", async (req, res) => {
    try {
        const {name, destination, age, nextOfKinName, nextOfKinNumber} = req.body;

        const newbooking = await Passenger.create({name, destination, age, nextOfKinName, nextOfKinNumber});
    return res.status(201).json({message: "Booking created successfully!", newbooking});
    } catch (error) {
        return res.status(500).json({message: "internal server error"});
    }
});

// Endpoint to view all travellers who booked a train
app.get("/booking", async(req, res) => {
    try {
    const travellers = await Passenger.find();
    return res.status(200).json({message: "all travellers retrieved successfully!",travellers});
  
  } catch (error) {
    return res.status(500).json({message: "internal server error"});
  }
});

// Endpoint to know the total number of travellers
app.get("/booking/count", async(req, res) => {
    try {
        const totalTravellers = await Passenger.countDocuments();
        return res.status(200).json({message: "total number of travellers retrieved successfully!", totalTravellers});
    } catch (error) {
        return res.status(500).json({message: "internal server error!",});
    }
});

// start the server
app.listen(PORT, () => {
    console.log(`server is running on port ${PORT}`);
    });
