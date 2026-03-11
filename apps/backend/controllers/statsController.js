import Campaign from "../models/Campaign.js";

export const getStats = async (req, res) => {
  try {
    const [totalCampaigns, activeCampaigns, impressionsAgg, topAdvertiserAgg] =
      await Promise.all([
        Campaign.countDocuments(),

        Campaign.countDocuments({ status: "active" }),

        Campaign.aggregate([
          { $group: { _id: null, total: { $sum: "$impressionsServed" } } },
        ]),

        Campaign.aggregate([
          {
            $group: {
              _id: "$advertiser",
              totalImpressions: { $sum: "$impressionsServed" },
            },
          },
          { $sort: { totalImpressions: -1 } },
          { $limit: 1 },
        ]),
      ]);

    const totalImpressions =
      impressionsAgg.length > 0 ? impressionsAgg[0].total : 0;
    const topAdvertiser =
      topAdvertiserAgg.length > 0 ? topAdvertiserAgg[0]._id : null;

    res.status(200).json({
      totalCampaigns,
      activeCampaigns,
      totalImpressions,
      topAdvertiser,
    });
  } catch (error) {
    console.error("Erreur récupération stats:", error);
    res.status(500).json({ message: "Erreur serveur", error: error.message });
  }
};
