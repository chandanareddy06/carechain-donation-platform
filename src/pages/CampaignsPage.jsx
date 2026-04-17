import CampaignCard from "../components/CampaignCard";
import Btn from "../components/Btn";
import Icon from "../components/Icon";

const CampaignsPage = ({
  campaigns,
  user,
  loading,
  openNewCampaign,
  setDonateModal,
  deleteCampaign,
  openEditCampaign
}) => {
  return (
    <>
      {/* Header */}
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", marginBottom: 36 }}>
        <div>
          <h1 style={{
            color: "#fff",
            fontFamily: "'Playfair Display', serif",
            fontSize: 38,
            fontWeight: 800,
            lineHeight: 1.2
          }}>
            Active{" "}
            <span style={{
              background: "linear-gradient(135deg,#f5576c,#f093fb)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent"
            }}>
              Campaigns
            </span>
          </h1>
          <p style={{ color: "rgba(255,255,255,0.45)", marginTop: 8, fontSize: 15 }}>
            {campaigns.length} campaigns need your support
          </p>
        </div>

        {user.role === "ADMIN" && (
          <Btn variant="primary" onClick={openNewCampaign}>
            <Icon name="plus" size={16} /> New Campaign
          </Btn>
        )}
      </div>

      {/* Loading */}
      {loading ? (
        <div style={{
          textAlign: "center",
          color: "rgba(255,255,255,0.3)",
          padding: 80,
          fontSize: 18
        }}>
          Loading campaigns…
        </div>
      ) : campaigns.length === 0 ? (

        /* Empty State */
        <div style={{ textAlign: "center", padding: 80 }}>
          <div style={{ fontSize: 64, marginBottom: 16 }}>🌱</div>
          <div style={{ color: "rgba(255,255,255,0.4)", fontSize: 18 }}>
            No campaigns yet
          </div>

          {user.role === "ADMIN" && (
            <Btn variant="primary" onClick={openNewCampaign} style={{ marginTop: 20 }}>
              Create First Campaign
            </Btn>
          )}
        </div>

      ) : (

        /* Campaign Grid */
        <div style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fill, minmax(340px, 1fr))",
          gap: 24
        }}>
          {campaigns.map(c => (
            <CampaignCard
              key={c.id}
              campaign={c}
              user={user}
              onDonate={setDonateModal}
              onDelete={deleteCampaign}
              onEdit={openEditCampaign}
            />
          ))}
        </div>

      )}
    </>
  );
};

export default CampaignsPage;