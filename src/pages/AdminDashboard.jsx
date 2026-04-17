import React, { useEffect, useState } from "react";
import Btn from "../components/Btn";
import CampaignCard from "../components/CampaignCard";
import Icon from "../components/Icon";

const AdminDashboard = () => {
  const [campaigns, setCampaigns] = useState([]);
  const [loading, setLoading] = useState(true);

  // mock fetch (replace with API later)
  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);

        // Replace this with real API call
        const dummyData = [
          {
            id: 1,
            title: "Save Education Fund",
            goal: 50000,
            raised: 12000,
          },
          {
            id: 2,
            title: "Medical Help Fund",
            goal: 100000,
            raised: 45000,
          },
        ];

        setCampaigns(dummyData);
      } catch (err) {
        console.error("Error fetching campaigns:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  const totalRaised = campaigns.reduce((sum, c) => sum + c.raised, 0);
  const totalGoal = campaigns.reduce((sum, c) => sum + c.goal, 0);

  const handleDelete = (id) => {
    setCampaigns((prev) => prev.filter((c) => c.id !== id));
  };

  return (
    <div className="p-6 bg-gray-50 min-h-screen">
      {/* Header */}
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold">Admin Dashboard</h1>

        <Btn variant="primary" onClick={() => alert("Create Campaign")}>
          <Icon name="plus" size={16} /> New Campaign
        </Btn>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
        <div className="bg-white p-4 rounded-xl shadow">
          <h2 className="text-gray-500">Total Campaigns</h2>
          <p className="text-xl font-bold">{campaigns.length}</p>
        </div>

        <div className="bg-white p-4 rounded-xl shadow">
          <h2 className="text-gray-500">Total Raised</h2>
          <p className="text-xl font-bold">₹{totalRaised}</p>
        </div>

        <div className="bg-white p-4 rounded-xl shadow">
          <h2 className="text-gray-500">Total Goal</h2>
          <p className="text-xl font-bold">₹{totalGoal}</p>
        </div>
      </div>

      {/* Campaign List */}
      <div>
        <h2 className="text-xl font-semibold mb-4">Campaigns</h2>

        {loading ? (
          <p>Loading...</p>
        ) : campaigns.length === 0 ? (
          <p>No campaigns found.</p>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {campaigns.map((campaign) => (
              <div
                key={campaign.id}
                className="bg-white rounded-xl shadow p-4"
              >
                <CampaignCard campaign={campaign} />

                <div className="flex gap-2 mt-4">
                  <Btn
                    variant="danger"
                    onClick={() => handleDelete(campaign.id)}
                  >
                    Delete
                  </Btn>

                  <Btn
                    variant="secondary"
                    onClick={() => alert("Edit " + campaign.id)}
                  >
                    Edit
                  </Btn>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default AdminDashboard;