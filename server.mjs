import express from "express";
import dotenv from "dotenv";
import connectdb from "./db/connect.mjs"

dotenv.config();
const app = express();
const PORT = process.env.PORT;
connectdb()

// Middleware
app.use(express.json());

// Routes
app.post( "/" , ( req, res )=> {
    res.send( "Testing")
})

app.get( "/" , ( req, res )=> {
    res.send( "Testing Get")
})

app.put( "/" , ( req, res )=> {
    res.send( "Testing Put")
})

app.delete( "/" , ( req, res )=> {
    res.send( "Testing Delete")
}) 
// Global Error Middleware

// Listener
app.listen(PORT, () => {
    console.log(`Server runing on PORT ${PORT}`);
});
