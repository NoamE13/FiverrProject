const Gig = require('../models/Gig');

// @desc    שליפת כל השירותים (כולל הרחבה של המוכר)
// @route   GET /api/gigs
// @access  Public (ציבורי)
exports.getAllGigs = async (req, res) => {
  try {
        const gigs = await Gig.find().populate('seller');
        return res.status(200).json(gigs);
  } catch (error) {
    return res.status(500).json({ message: "Server error", error: error.message });}
};

// @desc    שליפת שירות בודד לפי ID
// @route   GET /api/gigs/:id
// @access  Public (ציבורי)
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