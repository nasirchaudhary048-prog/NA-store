import { Schema, models, model } from "mongoose";

export interface IAddress {
  label: string;
  line1: string;
  city: string;
  phone: string;
  isDefault?: boolean;
}

const AddressSchema = new Schema<IAddress>(
  {
    label: { type: String, required: true },
    line1: { type: String, required: true },
    city: { type: String, required: true },
    phone: { type: String, required: true },
    isDefault: { type: Boolean, default: false },
  },
  { _id: false }
);

export interface IUser {
  _id?: string;
  name: string;
  email: string;
  passwordHash: string;
  role: "customer" | "vendor" | "admin";
  addresses: IAddress[];
  wishlist: string[]; // product ids
  loyaltyPoints: number;
  emailVerified: boolean;
  createdAt?: Date;
}

const UserSchema = new Schema<IUser>(
  {
    name: { type: String, required: true },
    email: { type: String, required: true, unique: true, index: true },
    passwordHash: { type: String, required: true },
    role: { type: String, enum: ["customer", "vendor", "admin"], default: "customer" },
    addresses: { type: [AddressSchema], default: [] },
    wishlist: { type: [String], default: [] },
    loyaltyPoints: { type: Number, default: 0 },
    emailVerified: { type: Boolean, default: false },
  },
  { timestamps: true }
);

export default models.User || model<IUser>("User", UserSchema);
