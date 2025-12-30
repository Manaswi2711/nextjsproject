import mongoose from "mongoose";

const TodoSchema =new mongoose.Schema({
    title:{
        type:String,
        required:[true,"please Provide a name."]
    },
    status:{
        type:Boolean,
        default:false,
    },
});

export default mongoose.model("Todo",TodoSchema)