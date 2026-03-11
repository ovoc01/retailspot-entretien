import Campaign from "../models/Campaign.js";

export const serveAd = async (req, res) => {
  try {
    const { country } = req.body;

    if (!country) {
      return res
        .status(400)
        .json({ message: "Le paramètre 'country' est requis." });
    }

    const currentDate = new Date();

    const campaign = await Campaign.findOneAndUpdate(
      {
        status: "active",
        targetCountries: { $in: [country] },
        startDate: { $lte: currentDate },
        endDate: { $gte: currentDate },
        $expr: { $lt: ["$impressionsServed", "$budget"] },
      },
      {
        $inc: { impressionsServed: 1 },
      },
      {
        new: true,
        sort: { budget: -1 },
      },
    );

    if (!campaign) {
      return res
        .status(404)
        .json({ message: "Aucune campagne éligible trouvée." });
    }

    if (campaign.impressionsServed >= campaign.budget) {
      campaign.status = "ended";
      await campaign.save();
    }

    res.status(200).json(campaign);
  } catch (error) {
    console.error("Erreur serve-ad:", error);
    res.status(500).json({ message: "Erreur serveur", error: error.message });
  }
};
