import mongoose from "mongoose";

const userScheme = mongoose.Schema({
    name: { type: String, required: true, trim: true },
    email: { type: String, required: true, unique: true },
    password: { type: String, required: true },
    role: {
        type: String, required: true, enum: ["admin", "recruiter", "seeker"],
        default: "seeker"
    }
});
export default mongoose.model("user",userScheme);