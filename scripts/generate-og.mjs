import sharp from 'sharp';
import { mkdir } from 'node:fs/promises';

const svg = `
<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
  <rect width="1200" height="630" fill="#faf7f1"/>
  <rect x="0" y="0" width="300" height="14" fill="#009fe3"/>
  <rect x="300" y="0" width="300" height="14" fill="#e5007e"/>
  <rect x="600" y="0" width="300" height="14" fill="#ffd500"/>
  <rect x="900" y="0" width="300" height="14" fill="#171512"/>

  <text x="90" y="150" font-family="Arial, Helvetica, sans-serif" font-size="20" letter-spacing="5" fill="#5c554a">IMPRESSION &amp; COMMUNICATION VISUELLE</text>

  <text x="86" y="280" font-family="Georgia, 'Times New Roman', serif" font-size="86" fill="#171512">Toufik Saghir</text>

  <text x="90" y="350" font-family="Georgia, 'Times New Roman', serif" font-size="34" fill="#3b352d">Offset, grand format, enseigne,</text>
  <text x="90" y="392" font-family="Georgia, 'Times New Roman', serif" font-size="34" fill="#3b352d">habillage de véhicule.</text>

  <g font-family="Arial, Helvetica, sans-serif" font-size="22" fill="#3b352d">
    <text x="90" y="480">069 145 9787</text>
    <text x="300" y="480">WhatsApp +212 632 329 141</text>
    <text x="90" y="516">Taoufiksaghir1@gmail.com</text>
  </g>

  <rect x="90" y="556" width="1020" height="1" fill="#d9d0c1"/>

  <g transform="rotate(-2 960 315)">
    <rect x="810" y="110" width="300" height="400" fill="#f2ece1" stroke="#171512" stroke-width="3"/>
    <text x="960" y="330" text-anchor="middle" font-family="Georgia, 'Times New Roman', serif" font-size="180" fill="#171512">Aa</text>
    <rect x="850" y="370" width="55" height="16" fill="#009fe3"/>
    <rect x="905" y="370" width="55" height="16" fill="#e5007e"/>
    <rect x="960" y="370" width="55" height="16" fill="#ffd500"/>
    <rect x="1015" y="370" width="55" height="16" fill="#171512"/>
    <g fill="#171512">
      <rect x="850" y="420" width="220" height="10"/>
      <rect x="850" y="442" width="170" height="7"/>
      <rect x="850" y="458" width="190" height="7"/>
    </g>
  </g>

  <g stroke="#b9ae9c" stroke-width="2" fill="none">
    <path d="M780 100 h40 M780 100 v40"/>
    <path d="M1140 100 h-40 M1140 100 v40"/>
    <path d="M780 530 h40 M780 530 v-40"/>
    <path d="M1140 530 h-40 M1140 530 v-40"/>
  </g>
</svg>
`;

await mkdir('public', { recursive: true });
await sharp(Buffer.from(svg)).png({ quality: 90 }).toFile('public/og-image.png');
console.log('public/og-image.png generated');
