import mongoose from "mongoose"

const movieSchema = new mongoose.Schema({
    Title : String,
    Year : Number
})

export default mongoose.model( "Movie" , movieSchema)