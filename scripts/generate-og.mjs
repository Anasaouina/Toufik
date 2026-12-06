import sharp from 'sharp';
import { mkdir } from 'node:fs/promises';

const mark = `
  <g transform="translate(80 72) scale(1.5)">
    <rect x="0.5" y="0.5" width="63" height="63" rx="13.5" fill="#111315" stroke="#363D42"/>
    <g stroke="#B7BCC0" stroke-width="2" stroke-linecap="square" fill="none">
      <path d="M12 8v10M8 12h10"/>
      <path d="M52 8v10M46 12h10"/>
      <path d="M12 56V46M8 52h10"/>
      <path d="M52 56V46M46 52h10"/>
    </g>
    <circle cx="12" cy="12" r="2" fill="#35C6D8"/>
    <circle cx="52" cy="12" r="2" fill="#F04D9B"/>
    <circle cx="12" cy="52" r="2" fill="#F3CC4E"/>
    <circle cx="52" cy="52" r="2" fill="#F5F2E9"/>
    <path d="M20 22h14v5h-4.5v15h-5V27H20z" fill="#F5F2E9"/>
    <path d="M49 22H38v5h6v3h-6v12h11v-5h-6v-2h6V22z" fill="#35C6D8"/>
  </g>
`;

const svg = `
<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
  <rect width="1200" height="630" fill="#111315"/>
  <g stroke="#363D42" stroke-width="2" fill="none">
    <path d="M42 72V42h30"/>
    <path d="M1158 72V42h-30"/>
    <path d="M42 558v30h30"/>
    <path d="M1158 558v30h-30"/>
  </g>

  ${mark}

  <text x="232" y="126" font-family="Arial, Helvetica, sans-serif" font-size="50" font-weight="700" letter-spacing="-1.5" fill="#F5F2E9">Toufik Saghir</text>
  <text x="234" y="158" font-family="Arial, Helvetica, sans-serif" font-size="13" letter-spacing="4" fill="#B7BCC0">IMPRESSION · COMMUNICATION VISUELLE</text>

  <text x="80" y="306" font-family="Arial, Helvetica, sans-serif" font-size="70" font-weight="700" letter-spacing="-2" fill="#F5F2E9">Votre image mérite</text>
  <text x="80" y="386" font-family="Arial, Helvetica, sans-serif" font-size="70" font-weight="700" letter-spacing="-2" fill="#F5F2E9">d’être <tspan fill="#35C6D8">remarquée.</tspan></text>

  <g>
    <rect x="80" y="446" width="42" height="10" fill="#35C6D8"/>
    <rect x="132" y="446" width="42" height="10" fill="#F04D9B"/>
    <rect x="184" y="446" width="42" height="10" fill="#F3CC4E"/>
  </g>

  <text x="80" y="540" font-family="Arial, Helvetica, sans-serif" font-size="20" fill="#B7BCC0">069 145 9787 · WhatsApp 063 232 9141 · Taoufiksaghir1@gmail.com</text>
  <text x="80" y="578" font-family="Arial, Helvetica, sans-serif" font-size="12" letter-spacing="3" fill="#B7BCC0">IMPRESSION · SIGNALÉTIQUE · HABILLAGE</text>
</svg>
`;

const icon = `
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64">
  <rect x="0.5" y="0.5" width="63" height="63" rx="13.5" fill="#111315" stroke="#363D42"/>
  <g stroke="#B7BCC0" stroke-width="2" stroke-linecap="square" fill="none">
    <path d="M12 8v10M8 12h10"/>
    <path d="M52 8v10M46 12h10"/>
    <path d="M12 56V46M8 52h10"/>
    <path d="M52 56V46M46 52h10"/>
  </g>
  <circle cx="12" cy="12" r="2" fill="#35C6D8"/>
  <circle cx="52" cy="12" r="2" fill="#F04D9B"/>
  <circle cx="12" cy="52" r="2" fill="#F3CC4E"/>
  <circle cx="52" cy="52" r="2" fill="#F5F2E9"/>
  <path d="M20 22h14v5h-4.5v15h-5V27H20z" fill="#F5F2E9"/>
  <path d="M49 22H38v5h6v3h-6v12h11v-5h-6v-2h6V22z" fill="#35C6D8"/>
</svg>
`;

await mkdir('public', { recursive: true });
await sharp(Buffer.from(svg)).png({ quality: 90 }).toFile('public/og-image.png');
await sharp(Buffer.from(icon)).resize(180, 180).png().toFile('public/apple-touch-icon.png');
console.log('public/og-image.png and public/apple-touch-icon.png generated');
