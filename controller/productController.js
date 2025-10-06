import Notes from "../model/productModel.js";

export const getAllNotes = async (req, res) => {
  try {
    const notes = await Notes.find({});
    return res.json(notes);
  } catch (error) {
    console.log(error);
  }
};

export const createNotes = async (req, res) => {
  try {
    const { producttitle,description,price} = req.body;

    await Notes.create({ producttitle,description,price });

    console.log(producttitle,description,price);

    return res.json({ messsage: "Done" });
  } catch (error) {
    console.log(error);
  }
};

export const editNotes = async (req, res) => {
  try {
    const { producttitle,description,price } = req.body;
    const { id } = req.params;
    const editNotes = await Notes.findById(id);
    editNotes.producttitle = producttitle;
    editNotes.description = description;
    editNotes.price = price;

    await editNotes.save();
    return res.json({ message: "Notes edited successfully" });
  } catch (error) {
    console.log(error);
  }
};

export const deleteNotes = async (req, res) => {
  try {
    const { id } = req.params;
    const editNotes = await Notes.deleteOne({ _id: id });

    return res.json({ message: "Notes deleted successfully" });
  } catch (error) {
    console.log(error);
  }
};
