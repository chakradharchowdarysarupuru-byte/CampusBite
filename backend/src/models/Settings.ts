import mongoose from "mongoose";

const settingsSchema = new mongoose.Schema(
  {
    collegeName: {
      type: String,
      default: "CampusBite College",
    },

    canteenName: {
      type: String,
      default: "CampusBite Canteen",
    },

    openingTime: {
      type: String,
      default: "08:00",
    },

    closingTime: {
      type: String,
      default: "18:00",
    },
  },
  {
    timestamps: true,
  }
);

export default mongoose.model(
  "Settings",
  settingsSchema
);