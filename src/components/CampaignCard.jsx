import Icon from "./Icon";
import ProgressBar from "./ProgressBar";
import Btn from "./Btn";
function CampaignCard({ campaign, user, onDonate, onDelete, onEdit }) {
    const pct = Math.min(Math.round((campaign.collectedAmount / campaign.targetAmount) * 100), 100);
    const colors = ["#f5576c", "#4facfe", "#43e97b", "#fa709a", "#fee140", "#a18cd1"];
    const accent = colors[campaign.id % colors.length];

    return (
        <div style={{
            background: "linear-gradient(145deg, #1e1e3a, #16213e)",
            border: "1px solid rgba(255,255,255,0.08)", borderRadius: 20,
            overflow: "hidden", transition: "transform 0.25s, box-shadow 0.25s",
            cursor: "default",
        }}
            onMouseEnter={e => { e.currentTarget.style.transform = "translateY(-4px)"; e.currentTarget.style.boxShadow = "0 20px 60px rgba(0,0,0,0.4)"; } }
            onMouseLeave={e => { e.currentTarget.style.transform = "translateY(0)"; e.currentTarget.style.boxShadow = "none"; } }>
            <div style={{ height: 6, background: accent }} />
            <div style={{ padding: 24 }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 12 }}>
                    <h3 style={{ margin: 0, color: "#fff", fontFamily: "'Playfair Display', serif", fontSize: 19, lineHeight: 1.3 }}>{campaign.title}</h3>
                    {pct === 100 && <span style={{ background: "rgba(46,213,115,0.2)", color: "#2ed573", fontSize: 11, fontWeight: 700, padding: "3px 10px", borderRadius: 99, letterSpacing: 1 }}>FUNDED</span>}
                </div>
                <p style={{ color: "rgba(255,255,255,0.5)", fontSize: 14, lineHeight: 1.6, margin: "0 0 20px" }}>{campaign.description}</p>

                <div style={{ marginBottom: 16 }}>
                    <ProgressBar value={campaign.collectedAmount} target={campaign.targetAmount} />
                    <div style={{ display: "flex", justifyContent: "space-between", marginTop: 10 }}>
                        <span style={{ color: "#fff", fontWeight: 700, fontSize: 16 }}>₹{campaign.collectedAmount.toLocaleString()}</span>
                        <span style={{ color: "rgba(255,255,255,0.4)", fontSize: 13 }}>{pct}% of ₹{campaign.targetAmount.toLocaleString()}</span>
                    </div>
                </div>

                {campaign.createdBy && (
                    <div style={{ color: "rgba(255,255,255,0.35)", fontSize: 12, marginBottom: 18 }}>by {campaign.createdBy.name}</div>
                )}

                <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
                    {user && (
                        <Btn variant="primary" size="sm" onClick={() => onDonate(campaign)}>
                            <Icon name="heart" size={14} /> Donate
                        </Btn>
                    )}
                    {user?.role === "ADMIN" && (
                        <>
                            <Btn variant="ghost" size="sm" onClick={() => onEdit(campaign)}><Icon name="edit" size={14} /></Btn>
                            <Btn variant="danger" size="sm" onClick={() => onDelete(campaign.id)}><Icon name="trash" size={14} /></Btn>
                        </>
                    )}
                </div>
            </div>
        </div>
    );
}
export default CampaignCard;