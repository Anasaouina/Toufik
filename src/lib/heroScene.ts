import {
  ACESFilmicToneMapping,
  BoxGeometry,
  CanvasTexture,
  CylinderGeometry,
  DirectionalLight,
  Group,
  HemisphereLight,
  Mesh,
  MeshStandardMaterial,
  PCFShadowMap,
  PerspectiveCamera,
  PlaneGeometry,
  Scene,
  ShadowMaterial,
  SRGBColorSpace,
  Vector2,
  WebGLRenderer,
} from 'three';
import type { BufferGeometry, Material, Texture } from 'three';

export interface HeroSceneOptions {
  canvas: HTMLCanvasElement;
  host: HTMLElement;
  compact: boolean;
  reducedMotion: boolean;
  onReady?: () => void;
  onFail?: () => void;
}

const PAPER = 0xf5f2e9;
const INK = 0x111315;
const CYAN = 0x35c6d8;
const MAGENTA = 0xf04d9b;
const YELLOW = 0xf3cc4e;

function seeded(seed: number) {
  let state = seed >>> 0;
  return () => {
    state = (state * 1664525 + 1013904223) >>> 0;
    return state / 4294967296;
  };
}

export async function initHeroScene(
  options: HeroSceneOptions,
): Promise<(() => void) | null> {
  const { canvas, host, compact, reducedMotion, onReady, onFail } = options;

  try {
    await document.fonts.ready;

    const renderer = new WebGLRenderer({
      canvas,
      alpha: true,
      antialias: !compact,
      powerPreference: 'high-performance',
    });
    renderer.setClearColor(0x000000, 0);
    renderer.outputColorSpace = SRGBColorSpace;
    renderer.toneMapping = ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.06;
    renderer.setPixelRatio(
      Math.min(window.devicePixelRatio || 1, compact ? 1.5 : 2),
    );
    renderer.shadowMap.enabled = !compact;
    renderer.shadowMap.type = PCFShadowMap;

    const scene = new Scene();
    const camera = new PerspectiveCamera(34, 1, 0.1, 60);
    camera.position.set(0, 1.15, 10.8);
    camera.lookAt(0, 0.15, 0);

    const geometries = new Set<BufferGeometry>();
    const materials = new Set<Material>();
    const textures = new Set<Texture>();

    const displayFont = (size: number, weight = 700) =>
      `${weight} ${size}px "Space Grotesk Variable", "Space Grotesk", Arial, sans-serif`;

    const makeTexture = (
      width: number,
      height: number,
      draw: (ctx: CanvasRenderingContext2D, w: number, h: number) => void,
    ) => {
      const surface = document.createElement('canvas');
      surface.width = width;
      surface.height = height;
      const ctx = surface.getContext('2d');
      if (!ctx) throw new Error('Canvas 2D is unavailable');

      draw(ctx, width, height);

      const texture = new CanvasTexture(surface);
      texture.colorSpace = SRGBColorSpace;
      texture.anisotropy = Math.min(
        8,
        renderer.capabilities.getMaxAnisotropy(),
      );
      textures.add(texture);
      return texture;
    };

    const paper = (
      ctx: CanvasRenderingContext2D,
      w: number,
      h: number,
      seed: number,
    ) => {
      ctx.fillStyle = '#f5f2e9';
      ctx.fillRect(0, 0, w, h);

      const random = seeded(seed);
      for (let index = 0; index < 950; index += 1) {
        const alpha = 0.018 + random() * 0.045;
        ctx.fillStyle = `rgba(17, 19, 21, ${alpha.toFixed(3)})`;
        ctx.fillRect(random() * w, random() * h, 1 + random() * 2, 1 + random() * 2);
      }

      ctx.strokeStyle = 'rgba(17, 19, 21, 0.025)';
      ctx.lineWidth = 1;
      for (let index = 0; index < 42; index += 1) {
        const x = random() * w;
        const y = random() * h;
        const length = 8 + random() * 28;
        ctx.beginPath();
        ctx.moveTo(x, y);
        ctx.lineTo(x + length, y + (random() - 0.5) * 3);
        ctx.stroke();
      }
    };

    const cropMarks = (
      ctx: CanvasRenderingContext2D,
      w: number,
      h: number,
      color = 'rgba(17, 19, 21, 0.58)',
    ) => {
      const margin = 26;
      const length = 28;
      ctx.strokeStyle = color;
      ctx.lineWidth = 1.4;

      const corners: Array<[number, number, number, number]> = [
        [margin, margin, 1, 1],
        [w - margin, margin, -1, 1],
        [margin, h - margin, 1, -1],
        [w - margin, h - margin, -1, -1],
      ];

      corners.forEach(([x, y, dx, dy]) => {
        ctx.beginPath();
        ctx.moveTo(x, y + dy * length);
        ctx.lineTo(x, y);
        ctx.lineTo(x + dx * length, y);
        ctx.stroke();
      });
    };

    const registrationMark = (
      ctx: CanvasRenderingContext2D,
      x: number,
      y: number,
      radius: number,
      color: string,
    ) => {
      ctx.strokeStyle = color;
      ctx.lineWidth = 1.3;
      ctx.beginPath();
      ctx.arc(x, y, radius, 0, Math.PI * 2);
      ctx.moveTo(x - radius - 9, y);
      ctx.lineTo(x + radius + 9, y);
      ctx.moveTo(x, y - radius - 9);
      ctx.lineTo(x, y + radius + 9);
      ctx.stroke();
    };

    const posterMain = makeTexture(640, 820, (ctx, w, h) => {
      paper(ctx, w, h, 11);
      cropMarks(ctx, w, h);
      registrationMark(ctx, w - 66, 68, 14, 'rgba(17, 19, 21, 0.48)');

      ctx.textBaseline = 'top';
      ctx.textAlign = 'left';
      ctx.fillStyle = '#111315';
      ctx.font = displayFont(21, 600);
      ctx.fillText('TOUFIK SAGHIR', 52, 54);

      ctx.textAlign = 'right';
      ctx.fillStyle = 'rgba(17, 19, 21, 0.62)';
      ctx.font = displayFont(15, 500);
      ctx.fillText('ÉPREUVE 01 / 04', w - 52, 58);

      ctx.textAlign = 'left';
      ctx.fillStyle = '#35c6d8';
      ctx.fillRect(52, 122, 76, 8);

      ctx.fillStyle = '#111315';
      ctx.font = displayFont(92, 700);
      ctx.fillText('VOTRE', 46, 186);
      ctx.fillStyle = '#35c6d8';
      ctx.fillText('IMAGE', 46, 282);
      ctx.fillStyle = '#111315';
      ctx.fillText('MÉRITE', 46, 378);
      ctx.fillStyle = '#f3cc4e';
      ctx.font = displayFont(78, 700);
      ctx.fillText('D’ÊTRE', 46, 470);
      ctx.fillStyle = '#f04d9b';
      ctx.fillText('VUE.', 46, 552);

      ctx.fillStyle = '#111315';
      ctx.beginPath();
      ctx.arc(528, 650, 34, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#f04d9b';
      ctx.fillRect(56, 676, 82, 82);
      ctx.fillStyle = '#35c6d8';
      ctx.fillRect(160, 676, 112, 18);
      ctx.fillStyle = '#f3cc4e';
      ctx.fillRect(160, 706, 74, 18);
      ctx.fillStyle = '#111315';
      ctx.fillRect(160, 736, 138, 18);

      ctx.fillStyle = 'rgba(17, 19, 21, 0.64)';
      ctx.font = displayFont(12, 600);
      ctx.fillText('IMPRESSION · SIGNALÉTIQUE · HABILLAGE', 52, 778);
    });

    const posterCyan = makeTexture(640, 820, (ctx, w, h) => {
      ctx.fillStyle = '#35c6d8';
      ctx.fillRect(0, 0, w, h);
      cropMarks(ctx, w, h, 'rgba(17, 19, 21, 0.5)');
      registrationMark(ctx, w - 64, 66, 14, 'rgba(17, 19, 21, 0.48)');

      ctx.textBaseline = 'top';
      ctx.textAlign = 'left';
      ctx.fillStyle = '#111315';
      ctx.font = displayFont(16, 600);
      ctx.fillText('STUDIO / SIGNALÉTIQUE', 52, 56);
      ctx.font = displayFont(58, 700);
      ctx.fillText('SIGNAL', 46, 150);
      ctx.fillText('ÉTIQUE', 46, 218);
      ctx.font = displayFont(17, 500);
      ctx.fillText('ENSEIGNES · POSE DE FAÇADE', 48, 320);

      ctx.fillStyle = '#f5f2e9';
      ctx.beginPath();
      ctx.arc(500, 520, 106, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#111315';
      ctx.beginPath();
      ctx.arc(500, 520, 58, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#f04d9b';
      ctx.fillRect(52, 620, 210, 18);
      ctx.fillStyle = '#f3cc4e';
      ctx.fillRect(52, 652, 132, 18);
      ctx.fillStyle = '#111315';
      ctx.font = displayFont(86, 700);
      ctx.fillText('TS', 46, 690);
    });

    const posterMagenta = makeTexture(640, 820, (ctx, w, h) => {
      ctx.fillStyle = '#f04d9b';
      ctx.fillRect(0, 0, w, h);
      cropMarks(ctx, w, h, 'rgba(17, 19, 21, 0.5)');
      registrationMark(ctx, w - 64, 66, 14, 'rgba(17, 19, 21, 0.48)');

      ctx.textBaseline = 'top';
      ctx.textAlign = 'left';
      ctx.fillStyle = '#111315';
      ctx.font = displayFont(16, 600);
      ctx.fillText('STUDIO / HABILLAGE', 52, 56);
      ctx.font = displayFont(72, 700);
      ctx.fillText('HABILLAGE', 46, 154);
      ctx.font = displayFont(64, 700);
      ctx.fillText('VÉHICULE', 46, 236);
      ctx.font = displayFont(17, 500);
      ctx.fillText('VINYLE · GRAND FORMAT', 48, 330);

      ctx.fillStyle = '#35c6d8';
      ctx.beginPath();
      ctx.arc(500, 530, 94, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#f5f2e9';
      ctx.fillRect(52, 620, 180, 18);
      ctx.fillStyle = '#f3cc4e';
      ctx.fillRect(52, 652, 246, 18);
      ctx.fillStyle = '#111315';
      ctx.font = displayFont(84, 700);
      ctx.fillText('TS', 46, 692);
    });

    const posterYellow = makeTexture(640, 820, (ctx, w, h) => {
      ctx.fillStyle = '#f3cc4e';
      ctx.fillRect(0, 0, w, h);
      cropMarks(ctx, w, h, 'rgba(17, 19, 21, 0.5)');
      registrationMark(ctx, w - 64, 66, 14, 'rgba(17, 19, 21, 0.48)');

      ctx.textBaseline = 'top';
      ctx.textAlign = 'left';
      ctx.fillStyle = '#111315';
      ctx.font = displayFont(16, 600);
      ctx.fillText('STUDIO / IMPRESSION', 52, 56);
      ctx.font = displayFont(66, 700);
      ctx.fillText('IMPRESSION', 46, 154);
      ctx.font = displayFont(52, 700);
      ctx.fillText('GRAND', 46, 236);
      ctx.fillText('FORMAT', 46, 296);
      ctx.font = displayFont(17, 500);
      ctx.fillText('OFFSET · BÂCHE · VINYLE', 48, 378);

      ctx.fillStyle = '#f04d9b';
      ctx.beginPath();
      ctx.arc(500, 536, 92, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#35c6d8';
      ctx.fillRect(52, 620, 238, 18);
      ctx.fillStyle = '#111315';
      ctx.fillRect(52, 652, 168, 18);
      ctx.font = displayFont(84, 700);
      ctx.fillText('TS', 46, 692);
    });

    const cardFace = makeTexture(560, 340, (ctx, w, h) => {
      paper(ctx, w, h, 31);
      cropMarks(ctx, w, h);
      ctx.textBaseline = 'top';
      ctx.textAlign = 'left';
      ctx.fillStyle = '#111315';
      ctx.font = displayFont(30, 700);
      ctx.fillText('TOUFIK SAGHIR', 38, 44);
      ctx.fillStyle = 'rgba(17, 19, 21, 0.64)';
      ctx.font = displayFont(15, 500);
      ctx.fillText('IMPRESSION & COMMUNICATION VISUELLE', 38, 88);

      ctx.fillStyle = '#35c6d8';
      ctx.fillRect(38, 142, 54, 8);
      ctx.fillStyle = '#f04d9b';
      ctx.fillRect(100, 142, 54, 8);
      ctx.fillStyle = '#f3cc4e';
      ctx.fillRect(162, 142, 54, 8);

      ctx.fillStyle = '#111315';
      ctx.font = displayFont(18, 600);
      ctx.fillText('069 145 9787', 38, 188);
      ctx.fillStyle = 'rgba(17, 19, 21, 0.64)';
      ctx.font = displayFont(14, 500);
      ctx.fillText('WhatsApp 063 232 9141', 38, 220);
      ctx.fillText('Taoufiksaghir1@gmail.com', 38, 246);

      ctx.textAlign = 'right';
      ctx.fillStyle = '#111315';
      ctx.font = displayFont(64, 700);
      ctx.fillText('TS', w - 38, 232);
    });

    const signFace = makeTexture(720, 400, (ctx, w, h) => {
      ctx.fillStyle = '#111315';
      ctx.fillRect(0, 0, w, h);
      ctx.strokeStyle = 'rgba(245, 242, 233, 0.12)';
      ctx.lineWidth = 1;
      for (let x = 0; x < w; x += 24) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, h);
        ctx.stroke();
      }
      ctx.strokeStyle = '#35c6d8';
      ctx.lineWidth = 9;
      ctx.strokeRect(12, 12, w - 24, h - 24);

      ctx.textBaseline = 'top';
      ctx.textAlign = 'left';
      ctx.fillStyle = '#f5f2e9';
      ctx.font = displayFont(62, 700);
      ctx.fillText('ENSEIGNE', 44, 62);
      ctx.fillText('& POSE', 44, 132);

      ctx.fillStyle = '#f3cc4e';
      ctx.fillRect(44, 222, 188, 12);
      ctx.fillStyle = 'rgba(245, 242, 233, 0.62)';
      ctx.font = displayFont(16, 500);
      ctx.fillText('SIGNALÉTIQUE · FABRICATION · POSE', 44, 258);

      ctx.fillStyle = '#f04d9b';
      ctx.beginPath();
      ctx.arc(556, 120, 62, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#111315';
      ctx.textAlign = 'center';
      ctx.font = displayFont(48, 700);
      ctx.fillText('TS', 556, 94);

      ctx.textAlign = 'left';
      ctx.fillStyle = 'rgba(245, 242, 233, 0.46)';
      ctx.font = displayFont(12, 600);
      ctx.fillText('ÉPREUVE SIGNALÉTIQUE / 03', 44, 348);
    });

    const vinylFace = makeTexture(768, 256, (ctx, w, h) => {
      ctx.fillStyle = '#f04d9b';
      ctx.fillRect(0, 0, w, h);
      ctx.fillStyle = '#35c6d8';
      ctx.fillRect(0, 0, w, 66);
      ctx.fillStyle = '#f3cc4e';
      ctx.fillRect(0, h - 48, w, 48);

      ctx.textBaseline = 'top';
      ctx.textAlign = 'left';
      ctx.fillStyle = '#111315';
      ctx.font = displayFont(54, 700);
      ctx.fillText('VINYLE', 42, 90);
      ctx.font = displayFont(16, 600);
      ctx.fillText('HABILLAGE · GRAND FORMAT', 44, 158);

      ctx.strokeStyle = 'rgba(17, 19, 21, 0.42)';
      ctx.lineWidth = 1.2;
      for (let x = 46; x <= 340; x += 22) {
        ctx.beginPath();
        ctx.moveTo(x, 196);
        ctx.lineTo(x + 11, 207);
        ctx.stroke();
      }
    });

    const paperMaterial = new MeshStandardMaterial({
      color: PAPER,
      roughness: 0.92,
      metalness: 0,
    });
    materials.add(paperMaterial);

    const makeSheet = (
      texture: Texture,
      width: number,
      height: number,
      depth = 0.05,
    ) => {
      const geometry = new BoxGeometry(width, height, depth);
      geometries.add(geometry);

      const faceMaterial = new MeshStandardMaterial({
        map: texture,
        roughness: 0.72,
        metalness: 0.02,
      });
      materials.add(faceMaterial);

      const mesh = new Mesh(geometry, [
        paperMaterial,
        paperMaterial,
        paperMaterial,
        paperMaterial,
        faceMaterial,
        faceMaterial,
      ]);
      mesh.castShadow = true;
      mesh.receiveShadow = true;
      return mesh;
    };

    const composition = new Group();
    composition.position.set(0, 0.05, 0);
    composition.scale.setScalar(0.9);
    scene.add(composition);

    const stack = new Group();
    stack.position.x = -0.12;
    stack.rotation.set(-0.02, -0.42, 0.015);
    composition.add(stack);

    const sheets = [
      {
        texture: posterCyan,
        x: 0,
        y: 0.02,
        z: 0,
        rx: -0.01,
        ry: -0.44,
        rz: 0.012,
      },
      {
        texture: posterMagenta,
        x: 0.03,
        y: 0.035,
        z: 0.08,
        rx: 0.02,
        ry: -0.4,
        rz: -0.012,
      },
      {
        texture: posterYellow,
        x: -0.02,
        y: 0.045,
        z: 0.16,
        rx: -0.015,
        ry: -0.46,
        rz: 0.018,
      },
      {
        texture: posterMain,
        x: 0.02,
        y: 0.055,
        z: 0.24,
        rx: 0.015,
        ry: -0.42,
        rz: -0.01,
      },
    ];

    const visibleSheets = compact ? sheets.slice(1) : sheets;
    visibleSheets.forEach((sheet) => {
      const mesh = makeSheet(sheet.texture, 2.5, 3.25);
      mesh.position.set(sheet.x, sheet.y, sheet.z);
      mesh.rotation.set(sheet.rx, sheet.ry, sheet.rz);
      stack.add(mesh);
    });

    const card = makeSheet(cardFace, 1.18, 0.72, 0.035);
    card.position.set(1.02, -1.28, 0.58);
    card.rotation.set(0.12, -0.28, -0.06);
    composition.add(card);

    const sign = new Group();
    sign.position.set(1.5, 1.3, 0.45);
    sign.rotation.set(0.05, -0.38, -0.02);
    sign.scale.setScalar(0.78);
    composition.add(sign);

    const signFrameGeometry = new BoxGeometry(2.38, 1.42, 0.1);
    geometries.add(signFrameGeometry);
    const signFrameMaterial = new MeshStandardMaterial({
      color: CYAN,
      roughness: 0.46,
      metalness: 0.12,
    });
    materials.add(signFrameMaterial);
    const signFrame = new Mesh(signFrameGeometry, signFrameMaterial);
    signFrame.castShadow = true;
    signFrame.receiveShadow = true;
    sign.add(signFrame);

    const signFaceGeometry = new BoxGeometry(2.18, 1.22, 0.12);
    geometries.add(signFaceGeometry);
    const signFaceMaterial = new MeshStandardMaterial({
      map: signFace,
      roughness: 0.56,
      metalness: 0.04,
    });
    materials.add(signFaceMaterial);
    const signPanel = new Mesh(signFaceGeometry, [
      signFrameMaterial,
      signFrameMaterial,
      signFrameMaterial,
      signFrameMaterial,
      signFaceMaterial,
      signFaceMaterial,
    ]);
    signPanel.position.z = 0.08;
    signPanel.castShadow = true;
    signPanel.receiveShadow = true;
    sign.add(signPanel);

    const vinylGeometry = new CylinderGeometry(
      0.34,
      0.34,
      1.9,
      compact ? 20 : 40,
      1,
      false,
    );
    geometries.add(vinylGeometry);
    const vinylMaterial = new MeshStandardMaterial({
      map: vinylFace,
      roughness: 0.68,
      metalness: 0.02,
    });
    materials.add(vinylMaterial);
    const vinylCoreMaterial = new MeshStandardMaterial({
      color: PAPER,
      roughness: 0.9,
    });
    materials.add(vinylCoreMaterial);
    const vinyl = new Mesh(vinylGeometry, [
      vinylMaterial,
      vinylCoreMaterial,
      vinylCoreMaterial,
    ]);
    vinyl.position.set(-1.2, -1.22, 0.8);
    vinyl.rotation.set(0.08, 0.18, Math.PI / 2);
    vinyl.castShadow = true;
    vinyl.receiveShadow = true;
    composition.add(vinyl);

    const cubeColors = compact ? [CYAN] : [CYAN, MAGENTA, YELLOW];
    const cubes: Mesh[] = [];
    cubeColors.forEach((color, index) => {
      const geometry = new BoxGeometry(0.12, 0.12, 0.12);
      geometries.add(geometry);
      const material = new MeshStandardMaterial({
        color,
        roughness: 0.38,
        metalness: 0.18,
      });
      materials.add(material);
      const cube = new Mesh(geometry, material);
      cube.position.set(
        index === 0 ? 1.62 : index === 1 ? -1.52 : 0.62,
        index === 0 ? -1.48 : index === 1 ? 1.3 : -1.65,
        index === 0 ? 1.02 : index === 1 ? 0.28 : 0.8,
      );
      cube.rotation.set(0.4 + index * 0.3, 0.7, 0.2);
      cube.castShadow = true;
      composition.add(cube);
      cubes.push(cube);
    });

    const shadowPlaneGeometry = new PlaneGeometry(14, 14);
    geometries.add(shadowPlaneGeometry);
    const shadowMaterial = new ShadowMaterial({
      color: INK,
      opacity: compact ? 0.38 : 0.5,
    });
    materials.add(shadowMaterial);
    const shadowPlane = new Mesh(shadowPlaneGeometry, shadowMaterial);
    shadowPlane.rotation.x = -Math.PI / 2;
    shadowPlane.position.y = -2.14;
    shadowPlane.receiveShadow = true;
    scene.add(shadowPlane);

    scene.add(new HemisphereLight(0xf5f2e9, 0x1b1f23, 1.05));

    const keyLight = new DirectionalLight(0xfff1dc, 2.5);
    keyLight.position.set(4.5, 6.5, 6);
    keyLight.castShadow = !compact;
    keyLight.shadow.mapSize.set(
      compact ? 512 : 1024,
      compact ? 512 : 1024,
    );
    keyLight.shadow.camera.near = 0.5;
    keyLight.shadow.camera.far = 28;
    keyLight.shadow.camera.left = -6;
    keyLight.shadow.camera.right = 6;
    keyLight.shadow.camera.top = 6;
    keyLight.shadow.camera.bottom = -6;
    keyLight.shadow.bias = -0.0006;
    keyLight.shadow.radius = 4;
    scene.add(keyLight);

    const cyanFill = new DirectionalLight(CYAN, 1.15);
    cyanFill.position.set(-5, 2.5, 3.5);
    scene.add(cyanFill);

    const magentaRim = new DirectionalLight(MAGENTA, 0.85);
    magentaRim.position.set(2.5, -1.5, -4);
    scene.add(magentaRim);

    const pointer = new Vector2();
    const pointerTarget = new Vector2();
    let visible = true;
    let frame = 0;
    let lastTime = 0;
    let disposed = false;

    const resize = () => {
      const width = Math.max(1, host.clientWidth);
      const height = Math.max(1, host.clientHeight);
      renderer.setSize(width, height, false);
      camera.aspect = width / height;
      camera.updateProjectionMatrix();
      if (reducedMotion) renderer.render(scene, camera);
    };

    const render = (time: number) => {
      if (disposed) return;
      if (!visible) {
        frame = 0;
        return;
      }

      const delta = lastTime ? Math.min((time - lastTime) / 1000, 0.05) : 0.016;
      lastTime = time;
      const elapsed = time / 1000;

      pointer.x += (pointerTarget.x - pointer.x) * Math.min(1, delta * 3.2);
      pointer.y += (pointerTarget.y - pointer.y) * Math.min(1, delta * 3.2);

      composition.position.x = pointer.x * (compact ? 0.12 : 0.18);
      composition.position.y =
        0.05 -
        pointer.y * (compact ? 0.09 : 0.14) +
        Math.sin(elapsed * 0.48) * 0.045;
      composition.rotation.y = pointer.x * 0.08 + Math.sin(elapsed * 0.24) * 0.018;
      composition.rotation.x = pointer.y * 0.06;
      composition.rotation.z = Math.sin(elapsed * 0.3) * 0.008;

      sign.rotation.y = -0.38 + Math.sin(elapsed * 0.36) * 0.025;
      vinyl.rotation.x = Math.sin(elapsed * 0.5) * 0.075;
      card.rotation.z = -0.06 + Math.sin(elapsed * 0.42) * 0.02;

      cubes.forEach((cube, index) => {
        cube.rotation.x += delta * (0.18 + index * 0.04);
        cube.rotation.y += delta * (0.14 + index * 0.03);
      });

      camera.position.x = pointer.x * 0.16;
      camera.position.y = 1.15 + pointer.y * 0.1;
      camera.lookAt(0, 0.15, 0);

      renderer.render(scene, camera);
      frame = window.requestAnimationFrame(render);
    };

    const start = () => {
      if (reducedMotion || frame !== 0) {
        if (reducedMotion) renderer.render(scene, camera);
        return;
      }
      lastTime = 0;
      frame = window.requestAnimationFrame(render);
    };

    const stop = () => {
      if (frame) {
        window.cancelAnimationFrame(frame);
        frame = 0;
      }
    };

    const onPointerMove = (event: PointerEvent) => {
      if (event.pointerType && event.pointerType !== 'mouse') return;

      const rect = host.getBoundingClientRect();
      pointerTarget.set(
        ((event.clientX - rect.left) / rect.width) * 2 - 1,
        ((event.clientY - rect.top) / rect.height) * 2 - 1,
      );
    };

    const onPointerLeave = () => {
      pointerTarget.set(0, 0);
    };

    const visibilityObserver = new IntersectionObserver(
      (entries) => {
        visible = entries[0]?.isIntersecting ?? true;
        if (visible) start();
        else stop();
      },
      { threshold: 0.05 },
    );
    visibilityObserver.observe(host);

    const resizeObserver = new ResizeObserver(resize);
    resizeObserver.observe(host);

    const onVisibilityChange = () => {
      if (document.hidden) stop();
      else if (visible) start();
    };

    const onContextLost = (event: Event) => {
      event.preventDefault();
      stop();
      host.dataset.ready = 'false';
      onFail?.();
    };

    if (!reducedMotion) {
      host.addEventListener('pointermove', onPointerMove);
      host.addEventListener('pointerleave', onPointerLeave);
    }
    document.addEventListener('visibilitychange', onVisibilityChange);
    canvas.addEventListener('webglcontextlost', onContextLost);

    resize();
    onReady?.();
    start();

    const cleanup = () => {
      if (disposed) return;
      disposed = true;
      stop();
      visibilityObserver.disconnect();
      resizeObserver.disconnect();
      document.removeEventListener('visibilitychange', onVisibilityChange);
      canvas.removeEventListener('webglcontextlost', onContextLost);
      host.removeEventListener('pointermove', onPointerMove);
      host.removeEventListener('pointerleave', onPointerLeave);
      textures.forEach((texture) => texture.dispose());
      geometries.forEach((geometry) => geometry.dispose());
      materials.forEach((material) => material.dispose());
      renderer.dispose();
    };

    return cleanup;
  } catch (error) {
    console.warn('Hero 3D scene could not start.', error);
    onFail?.();
    return null;
  }
}
