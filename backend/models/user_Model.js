import mongoose from "mongoose";

const userSchema = new mongoose.Schema(
  {
    fullName: {
      type: String,
      required: true,
    },
    email: {
      type: String,
      required: true,
      unique: true,
      unique: [true, "Phone number must be unique"],
      lowercase: true,
      match: [/\S@\S+\.\S+/, "enter valid email adress"],
    },
    password: {
      type: String,
      required: true,
      minlength: 6,
    },
    phoneNumber: {
      type: Number,
      required: true,
      trim: true,
      unique: [true, "Phone number must be unique"],
      match: [/^\d{10}$/, "Pnone number must be exact 10 disit"],

    },
    profilePic: {
      type: String,
      default: "",
    },
  },
  { timestamps: true }
);

const User = mongoose.model("User", userSchema);

export default User;
