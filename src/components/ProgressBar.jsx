const ProgressBar = ({ value, target }) => {
  const pct = Math.min((value / target) * 100, 100);
  return (
    <div style={{ width: "100%", background: "rgba(255,255,255,0.1)", borderRadius: 99, height: 8, overflow: "hidden" }}>
      <div style={{
        width: `${pct}%`, height: "100%",
        background: "linear-gradient(90deg, #f093fb, #f5576c)",
        borderRadius: 99, transition: "width 0.8s cubic-bezier(.4,0,.2,1)",
      }} />
    </div>
  );
};
export default ProgressBar;