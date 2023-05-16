export function Pill({ label, tone = 'neutral' }) {
  const tones = {
    neutral: '#e8e8e8',
    ok: '#d4f5d0',
    warn: '#fff0c2',
  };
  return (
    <span
      style={{
        background: tones[tone] || tones.neutral,
        padding: '0.25rem 0.6rem',
        borderRadius: 999,
        fontFamily: 'system-ui',
      }}
    >
      {label}
    </span>
  );
}