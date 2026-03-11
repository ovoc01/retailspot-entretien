// On récupère l'URL de l'API depuis les variables d'environnement
const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:3000";

interface StatsData {
  totalCampaigns: number;
  activeCampaigns: number;
  totalImpressions: number;
  topAdvertiser: string | null;
}

async function getStats(): Promise<StatsData> {
  const res = await fetch(`${API_URL}/stats`, { cache: "no-store" });
  if (!res.ok) {
    throw new Error("Erreur lors de la récupération des stats");
  }
  return res.json();
}

export default async function Dashboard() {
  const stats = await getStats();

  return (
    <div>
      <h1 className="text-3xl font-bold mb-8 text-gray-800">
        Dashboard Statistiques
      </h1>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {/* Carte Total Campagnes */}
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
          <h2 className="text-sm font-medium text-gray-500 uppercase tracking-wider">
            Total Campagnes
          </h2>
          <p className="text-4xl font-bold text-gray-800 mt-2">
            {stats.totalCampaigns}
          </p>
        </div>

        {/* Carte Campagnes Actives */}
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
          <h2 className="text-sm font-medium text-gray-500 uppercase tracking-wider">
            Campagnes Actives
          </h2>
          <p className="text-4xl font-bold text-green-600 mt-2">
            {stats.activeCampaigns}
          </p>
        </div>

        {/* Carte Total Impressions */}
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
          <h2 className="text-sm font-medium text-gray-500 uppercase tracking-wider">
            Impressions Servies
          </h2>
          <p className="text-4xl font-bold text-blue-600 mt-2">
            {stats.totalImpressions}
          </p>
        </div>

        {/* Carte Top Advertiser */}
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
          <h2 className="text-sm font-medium text-gray-500 uppercase tracking-wider">
            Top Annonceur
          </h2>
          <p className="text-2xl font-bold text-purple-600 mt-2 truncate">
            {stats.topAdvertiser || "Aucun"}
          </p>
        </div>
      </div>
    </div>
  );
}
