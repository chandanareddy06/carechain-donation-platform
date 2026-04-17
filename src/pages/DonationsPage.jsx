import React, { useState } from "react";
import Btn from "../components/Btn";
import Icon from "../components/Icon";

const DonationPage = () => {
  const [amount, setAmount] = useState(0);
  const [customAmount, setCustomAmount] = useState("");
  const [message, setMessage] = useState("");

  // Dummy campaign (replace with API later)
  const campaign = {
    id: 1,
    title: "Save Education Fund",
    description:
      "Help underprivileged children get access to quality education and school supplies.",
    goal: 50000,
    raised: 12000,
    image:
      "https://images.unsplash.com/photo-1524995997946-a1c2e315a42f?auto=format&fit=crop&w=1200&q=80",
  };

  const presetAmounts = [100, 500, 1000, 2000];

  const handleDonate = () => {
    const finalAmount = amount || Number(customAmount);

    if (!finalAmount || finalAmount <= 0) {
      alert("Please select or enter a valid amount");
      return;
    }

    alert(`Thank you for donating ₹${finalAmount}!`);

    // TODO: send to backend API
    setAmount(0);
    setCustomAmount("");
    setMessage("");
  };

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-4xl mx-auto bg-white rounded-xl shadow overflow-hidden">
        {/* Campaign Image */}
        <img
          src={campaign.image}
          alt={campaign.title}
          className="w-full h-64 object-cover"
        />

        {/* Content */}
        <div className="p-6">
          <h1 className="text-2xl font-bold mb-2">{campaign.title}</h1>
          <p className="text-gray-600 mb-4">{campaign.description}</p>

          {/* Progress */}
          <div className="mb-6">
            <div className="flex justify-between text-sm text-gray-500 mb-1">
              <span>Raised: ₹{campaign.raised}</span>
              <span>Goal: ₹{campaign.goal}</span>
            </div>

            <div className="w-full bg-gray-200 rounded-full h-3">
              <div
                className="bg-green-500 h-3 rounded-full"
                style={{
                  width: `${(campaign.raised / campaign.goal) * 100}%`,
                }}
              />
            </div>
          </div>

          {/* Donation Section */}
          <h2 className="text-lg font-semibold mb-3">Choose Amount</h2>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-4">
            {presetAmounts.map((amt) => (
              <button
                key={amt}
                onClick={() => {
                  setAmount(amt);
                  setCustomAmount("");
                }}
                className={`p-3 rounded-lg border font-semibold ${
                  amount === amt
                    ? "bg-green-500 text-white"
                    : "bg-white hover:bg-gray-100"
                }`}
              >
                ₹{amt}
              </button>
            ))}
          </div>

          {/* Custom Amount */}
          <input
            type="number"
            placeholder="Enter custom amount"
            value={customAmount}
            onChange={(e) => {
              setCustomAmount(e.target.value);
              setAmount(0);
            }}
            className="w-full p-3 border rounded-lg mb-4"
          />

          {/* Message */}
          <textarea
            placeholder="Leave a message (optional)"
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            className="w-full p-3 border rounded-lg mb-4"
          />

          {/* Donate Button */}
          <Btn variant="primary" onClick={handleDonate}>
            <Icon name="heart" size={16} /> Donate Now
          </Btn>
        </div>
      </div>
    </div>
  );
};

export default DonationPage;

