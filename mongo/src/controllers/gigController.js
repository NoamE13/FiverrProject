const Gig = require('../models/Gig');

exports.getAllGigs = async (req, res) => {
  try {
        const gigs = await Gig.find().populate('seller');
        return res.status(200).json(gigs);
  } catch (error) {
    return res.status(500).json({ message: "Server error", error: error.message });}
};

exports.getGigById = async (req, res) => 
{
  try 
  {
    const gig = await Gig.findById(req.params.id).populate('seller');
    if(!gig) {
      return res.status(404).json({ message: "Gig not found" });
    }
    return res.status(200).json(gig);
  } 
  catch (error) 
  {
    if (error.name === 'CastError') 
    {
      return res.status(400).json({ message: "Invalid Gig ID format" });
    }

    return res.status(500).json({ message: "Server error", error: error.message });
  }
};

exports.createGig = async (req, res) => {
  try {
    const { title, description, category, estimatedPrice, deliveryDays, image, seller } = req.body;
    const gig = await Gig.create({
      title,
      description,
      category,
      estimatedPrice,
      deliveryDays,
      image,
      seller
    });
    return res.status(201).json(gig);
  } catch (error) {
    if (error.name === 'ValidationError' || error.name === 'CastError') {
    return res.status(400).json({ message: "Invalid gig data", error: error.message });
    }
    return res.status(500).json({ message: "Server error", error: error.message });
  }
};

exports.updateGig = async (req,res) => {
  try{
    const { title, description, category, estimatedPrice, deliveryDays, image } = req.body;
    const gig = await Gig.findByIdAndUpdate(req.params.id, {
      title,
      description,
      category,
      estimatedPrice,
      deliveryDays,
      image
    }, { new: true, runValidators: true });
    if(!gig) {
      return res.status(404).json({ message: "Gig not found" });
    }
    return res.status(200).json(gig);         
  }
  catch (error) {
    if (error.name === 'CastError' || error.name === 'ValidationError')
    {
      return res.status(400).json({ message: "Invalid Gig ID format" });
    }
    return res.status(500).json({ message: "Server error", error: error.message });
  }
};

exports.deleteGig = async (req,res) => {
  try{
    const gig = await Gig.findByIdAndDelete(req.params.id);
    if(!gig) {
      return res.status(404).json({ message: "Gig not found" });
    }
    return res.status(200).json({ message: "Gig deleted successfully" });
  } catch (error) {
    if (error.name === 'CastError') 
    {
      return res.status(400).json({ message: "Invalid Gig ID format" });
    }
    return res.status(500).json({ message: "Server error", error: error.message });
  }
};