import { Schema, model } from "mongoose";

const notesSchema = new Schema({
  producttitle: {
    type: String,
    required: true,
  },
  description: {
    type: String,
    required: true,
  },
  price: {
    type: Number,
    required: true,
  },
});

const Notes = model("Notes", notesSchema);
export default Notes;
