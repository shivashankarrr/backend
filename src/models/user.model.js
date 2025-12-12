import mongoose, { Schema } from "mongoose";
import bcrypt from "bcrypt";

const userSchema = new Schema(
  {
    avatar: {
      type: {
        url: String,
        localPath: String,
      },
      default: {
        url: `https://placehold.co/200x200`,
        localPath: "",
      },
    },
    username: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
      index: true,
    },
    email: {
      type: string,
      required: true,
      unique: true,
      trim: true,
      lowercase: true,
    },
    fullname: {
      type: string,
      trim: true,
    },
    password: {
      type: string,
      required: [true, "password is required"],
    },
    isEmailVerified: {
      default: false,
      type: Boolean,
    },
    refreshToken: {
      type: String,
    },
    forgotPasswordToken: {
      type: string,
    },
    forgotPasswordExpiry: {
      type: Date,
    },
    emailVerificationToken: {
      type: Date,
    },
    emailVerificationExpiry: {
      type: Date,
    },
  },
  { timestamps: true },
);
userSchema.pre("save", async function (next) {
  if (!this.isModified("password")) return next();
  this.password = await bcrypt.hash(this.password, 10);
  next();
});

userSchema.methods.isPasswordCorrect = async function (password) {
  return await bcrypt.compare(password, this.password);
};
export const user = mongoose.model("User", userSchema);
