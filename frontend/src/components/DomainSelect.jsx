export default function DomainSelect({ domains, value, onChange, locked }) {
  return (
    <label className="field">
      <span className="field-label">Domain</span>
      <select
        className="select"
        value={value ?? ''}
        disabled={locked}
        onChange={(e) => onChange(e.target.value ? Number(e.target.value) : null)}
      >
        {!locked && <option value="">Select a domain…</option>}
        {domains.map((d) => (
          <option key={d.domainId} value={d.domainId}>
            {d.name}
          </option>
        ))}
      </select>
      {locked && <span className="field-hint">Students can only view their own domain.</span>}
    </label>
  );
}
