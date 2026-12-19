/**
 * Calibrated SVG tone-curve filters that keep pure obsidian studio backgrounds
 * anchored near #000000 while shifting only the anodized drone midtones and
 * highlights to Lunar Grey and Glacier White.
 */
export function FinishFilters() {
  return (
    <svg
      width="0"
      height="0"
      aria-hidden="true"
      className="fixed top-0 left-0 pointer-events-none overflow-hidden"
    >
      <defs>
        <filter id="nimbaero-finish-lunar" colorInterpolationFilters="sRGB">
          <feColorMatrix type="saturate" values="0.12" />
          <feComponentTransfer>
            <feFuncR type="table" tableValues="0 0.015 0.34 0.56 0.72 0.85 0.95" />
            <feFuncG type="table" tableValues="0 0.015 0.35 0.57 0.73 0.86 0.96" />
            <feFuncB type="table" tableValues="0 0.018 0.38 0.60 0.76 0.88 0.98" />
          </feComponentTransfer>
        </filter>

        <filter id="nimbaero-finish-glacier" colorInterpolationFilters="sRGB">
          <feColorMatrix type="saturate" values="0.06" />
          <feComponentTransfer>
            <feFuncR type="table" tableValues="0 0.015 0.62 0.80 0.90 0.95 0.99" />
            <feFuncG type="table" tableValues="0 0.015 0.61 0.79 0.89 0.94 0.98" />
            <feFuncB type="table" tableValues="0 0.015 0.60 0.78 0.88 0.93 0.98" />
          </feComponentTransfer>
        </filter>
      </defs>
    </svg>
  );
}
