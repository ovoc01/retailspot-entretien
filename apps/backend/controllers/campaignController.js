import Campaign from "../models/Campaign.js";

export const createCampaign = async (req, res) => {
  try {
    const { name, advertiser, startDate, endDate, budget, targetCountries } =
      req.body;

    if (
      !name ||
      !advertiser ||
      !startDate ||
      !endDate ||
      !budget ||
      !targetCountries
    ) {
      return res
        .status(400)
        .json({
          message: "Tous les champs obligatoires doivent être fournis.",
        });
    }

    const newCampaign = new Campaign({
      name,
      advertiser,
      startDate,
      endDate,
      budget,
      targetCountries,
      status: "active",
    });

    const savedCampaign = await newCampaign.save();

    res.status(201).json(savedCampaign);
  } catch (error) {
    console.error("Erreur création campagne:", error);
    res
      .status(500)
      .json({
        message: "Erreur serveur lors de la création",
        error: error.message,
      });
  }
};
