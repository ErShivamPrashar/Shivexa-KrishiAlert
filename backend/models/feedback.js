const mongoose = require("mongoose");

const feedbackSchema = new mongoose.Schema(
  {
    userId:String,
    rating:Number,

    type: {
      type: String,
      required: true,
    },

    message: {
      type: String,
      required: true,
      trim: true,
      maxlength: 500,
    },

    contactNumber: {
      type: String,
      default: null,
      trim: true,
    },

  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model("Feedback", feedbackSchema);