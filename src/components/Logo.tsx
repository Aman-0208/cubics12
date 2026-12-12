const whiteTextLogoAsset = '/cubiks-logo-transparent.png';
const darkTextLogoAsset = '/cubiks-logo-dark-text.png';

export default function Logo({
  size = 44,
  withText = true,
  dark = false,
}: {
  size?: number;
  withText?: boolean;
  dark?: boolean;
}) {
  return (
    <span className="inline-flex items-center">
      <img
        src={dark ? whiteTextLogoAsset : darkTextLogoAsset}
        width={size}
        height={size}
        alt={withText ? 'Cubiks' : 'Cubiks logo'}
        className={`shrink-0 rounded-xl object-cover ${dark ? 'ring-1 ring-white/20' : ''}`}
      />
    </span>
  );
}
