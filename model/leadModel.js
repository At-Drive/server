import mongoose from "mongoose";
import PaginatePlugin from "./plugins/paginatePlugin.js";

const LeadSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true,
    },
    phone: {
      type: String,
      required: true,
    },
    altphone: {
      type: String,
    },
    email: {
      type: String,
      required: true,
      lowercase: true,
    },
    altemail: {
      type: String,
      lowercase: true,
    },
    status: {
      type: String,
      enum: ["New", "Qualified", "Follow-Up", "Converted", "Lost"],
      default: "New",
    },
    qualification: {
      type: String,
      enum: ["High School", "Bachelors", "Masters", "PhD", "Other"],
      default: "High School",
    },
    interestfield: {
      type: String,
      enum: [
        "Web Development",
        "Mobile Development",
        "Data Science",
        "UI/UX Design",
        "Digital Marketing",
      ],
      default: "Web Development",
    },
    source: {
      type: String,
      enum: ["Website", "Social Media", "Email Campaign", "Cold Call", "Referral"],
      default: "Website",
    },
    assignedto: {
      type: String,
      default: "Om Kapoor",
    },
    jobinterest: {
      type: String,
      enum: [
        "Select Job Interest",
        "Full Stack Development",
        "Frontend Development",
        "Backend Development",
        "UI/UX Development",
      ],
      default: "Select Job Interest",
    },
    state: {
      type: String,
      required: true,
    },
    city: {
      type: String,
      required: true,
    },
    passoutyear: {
      type: Number,
      default: new Date().getFullYear(),
    },
    heardfrom: {
      type: String,
      default: "Google",
    },
  },
  {
    timestamps: true,
    collection: "Leads",
  }
);
LeadSchema.plugin(PaginatePlugin);
const Lead = mongoose.model("Lead", LeadSchema);
export default Lead;
