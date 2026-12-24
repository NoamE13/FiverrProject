const Gig = require('../models/Gig');

exports.getAllGigs = async (req, res) => {
  try {
        const { search, category, minPrice, maxPrice, maxDeliveryDays, page, limit } = req.query;
        const filter = {};
        if (search) {
            filter.title = { $regex: search, $options: 'i' };
        }
        if (category) {
            filter.category = category;
        }
        if (minPrice || maxPrice) {
            filter.estimatedPrice = {};
            if (minPrice) filter.estimatedPrice.$gte = Number(minPrice);
            if (maxPrice) filter.estimatedPrice.$lte = Number(maxPrice);
        }
        if (maxDeliveryDays) {
            filter.deliveryDays = { $lte: Number(maxDeliveryDays) };
        }
        const pageNumber = Math.max(1, parseInt(page) || 1);
        const limitNumber = Math.max(1, parseInt(limit) || 10);
        const skip = (pageNumber - 1) * limitNumber;
        const gigs = await Gig.find(filter).populate('seller').skip(skip).limit(limitNumber);
        const totalGigs = await Gig.countDocuments(filter);
        return res.status(200).json({ gigs, totalGigs });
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