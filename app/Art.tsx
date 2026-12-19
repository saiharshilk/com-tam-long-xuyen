export function Bowl() {
  return (
    <svg
      width="62"
      viewBox="0 0 90 75"
      fill="none"
      stroke="currentColor"
      strokeWidth="3"
      strokeLinecap="round"
      aria-hidden
    >
      <path d="M8 40Q44 50 82 40Q75 66 45 66Q15 65 8 40ZM30 69H60M12 40Q16 31 21 32Q25 24 33 28Q39 20 46 26Q56 22 63 30Q74 29 78 40M53 35L76 4M60 37L87 10M30 20C34 14 23 12 31 5M42 18C49 10 36 12 43 2M54 19Q58 16 54 10" />
      <path strokeDasharray="2 5" d="M18 49Q44 58 73 49M27 36L53 34" />
      <path d="M22 54Q43 62 68 54Q46 74 22 54" fill="currentColor" />
    </svg>
  );
}
export function Seal() {
  return (
    <svg
      className="seal"
      viewBox="0 0 120 120"
      fill="none"
      stroke="currentColor"
    >
      <defs>
        <path id="arc" d="M17 63a43 43 0 0 1 86 0" />
        <path id="low" d="M9 60a51 51 0 0 0 102 0" />
      </defs>
      {[58, 55, 37].map((r) => (
        <circle key={r} cx="60" cy="60" r={r} />
      ))}
      <g
        fill="currentColor"
        stroke="none"
        fontSize="12"
        letterSpacing="2"
        fontWeight="bold"
        textAnchor="middle"
      >
        <text>
          <textPath href="#arc" startOffset="50%">
            ẨM THỰC
          </textPath>
        </text>
        <text>
          <textPath href="#low" startOffset="50%">
            MIỀN NAM
          </textPath>
        </text>
        <text x="14" y="64">
          ★
        </text>
        <text x="107" y="64">
          ★
        </text>
      </g>
      <svg x="29" y="32" width="62" height="55">
        <Bowl />
      </svg>
    </svg>
  );
}
export function Rice() {
  return (
    <svg
      className="rice"
      viewBox="0 0 300 600"
      stroke="currentColor"
      fill="none"
    >
      {[0, 32, 65].map((a) => (
        <g key={a} transform={"rotate(" + a + " 20 530)"}>
          <path d="M20 530Q120 40 10 30M35 460Q140 190 110 40Q170 160 35 460M40 416Q54 210 2 150Q68 186 40 416" />
          {Array.from({ length: 11 }, (_, i) => (
            <g
              key={i}
              transform={
                "translate(" +
                (10 + 8 * i - 0.35 * i * i) +
                " " +
                (30 + i * i) +
                ")"
              }
            >
              <path d="M0 0q-25 8 -30 86M0 0q24 19 16 90" />
              {[0, 1, 2, 3, 4].map((j) => (
                <path
                  key={j}
                  transform={"translate(0 " + j * 13 + ")"}
                  d="M-22 20q-16 6 -12 24q11 -9 12 -24M16 30q12 10 3 24q-6 -9 -3 -24"
                />
              ))}
            </g>
          ))}
        </g>
      ))}
    </svg>
  );
}
