export function ProgressCircle({ percent, color }) {
  const radius = 35;
  const stroke = 5;
  const normalizedRadius = radius - stroke * 2;
  const circumference = normalizedRadius * 2 * Math.PI;
  const strokeDashoffset = circumference - (percent / 100) * circumference;
  return (
    <svg height={radius * 2} width={radius * 2} style={{ minWidth: `${radius * 2}px` }}>
      <circle
        stroke={`${color}10`}
        fill='transparent'
        strokeWidth={stroke}
        r={normalizedRadius}
        cx={radius}
        cy={radius}
      />
      <circle
        stroke={color}
        fill='transparent'
        strokeWidth={stroke}
        strokeLinecap='round'
        strokeDasharray={circumference + ' ' + circumference}
        style={{ strokeDashoffset, transition: 'stroke-dashoffset 0.35s' }}
        r={normalizedRadius}
        cx={radius}
        cy={radius}
        transform={`rotate(-90 ${radius} ${radius})`}
      />
      <text
        x='50%'
        y='50%'
        textAnchor='middle'
        dy='0.3em'
        fontSize='12'
        fill={'var(--tc-paragraph)'}
        fontWeight='bold'
      >
        {percent}%
      </text>
    </svg>
  );
}
