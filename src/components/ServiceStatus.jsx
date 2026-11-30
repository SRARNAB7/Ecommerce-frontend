export default function ServiceStatus({ services, health }) {
  return (
    <div className="status">
      {services.map(name => {
        const h = health[name];
        const state = !h ? "" : h.up ? "up" : "down";
        const detail = !h ? "checking…" : h.up ? `${h.version} on ${h.by}` : h.error;
        return (
          <span key={name} title={detail}>
            <i className={`dot ${state}`} />
            {name}
          </span>
        );
      })}
    </div>
  );
}
