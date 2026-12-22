import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import { X, ArrowUpRight } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { translations } from '../context/translations';
import { useEscapeKey } from '../hooks/useEscapeKey';

interface DrawerProduct {
  id: string;
  drawerNumber: string;
  title: string;
  category: string;
  material: string;
  image: string;
  description: string;
}

export const Projects: React.FC = () => {
  const mountRef = useRef<HTMLDivElement>(null);
  const [hoveredProduct, setHoveredProduct] = useState<DrawerProduct | null>(null);
  const [tooltipPos, setTooltipPos] = useState<{ x: number; y: number } | null>(null);
  const [selectedProduct, setSelectedProduct] = useState<DrawerProduct | null>(null);
  useEscapeKey(!!selectedProduct, () => setSelectedProduct(null));
  const { lang } = useLanguage();
  const t = translations[lang].projects;
  const products: DrawerProduct[] = t.items;
  // Điện thoại / máy tính bảng không có chuột: dùng chạm thay cho hover
  const [isNarrow, setIsNarrow] = useState(
    () => typeof window !== 'undefined' && window.matchMedia('(max-width: 639px)').matches
  );
  useEffect(() => {
    const mql = window.matchMedia('(max-width: 639px)');
    const onChange = () => setIsNarrow(mql.matches);
    mql.addEventListener('change', onChange);
    return () => mql.removeEventListener('change', onChange);
  }, []);
  const [isTouch] = useState(
    () => typeof window !== 'undefined' && window.matchMedia('(hover: none), (pointer: coarse)').matches
  );
  // Giao diện gọn (gợi ý chạm, thẻ thông tin dưới khung) cho màn hình cảm ứng hoặc hẹp
  const compact = isTouch || isNarrow;

  const playPopSound = () => {
    try {
      const audio = new Audio('/assets/audio/magnetic-snap.wav');
      audio.volume = 0.8;
      audio.play().catch(() => {});
    } catch {
      // Handle autoplay restrictions gracefully
    }
  };

  useEffect(() => {
    // Preload magnetic snap sound asset for instant playback
    const preload = new Audio('/assets/audio/magnetic-snap.wav');
    preload.preload = 'auto';
  }, []);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    let width = container.clientWidth || 1;
    let height = container.clientHeight || 1;

    // 1. Three.js Scene trong suốt
    const scene = new THREE.Scene();

    const camera = new THREE.PerspectiveCamera(35, width / height, 0.1, 100);
    camera.position.set(1.7, 1.05, 6.8);

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.0;
    container.appendChild(renderer.domElement);

    // 2. OrbitControls (Xoay 360 độ tự do mượt mà)
    const controls = new OrbitControls(camera, renderer.domElement);
    // Trên điện thoại: vuốt dọc vẫn cuộn trang, vuốt ngang mới xoay tủ
    renderer.domElement.style.touchAction = 'pan-y';
    controls.enableDamping = true;
    controls.dampingFactor = 0.06;
    controls.enablePan = false;
    controls.target.set(0, -0.06, 0);
    // Hướng nhìn mặc định, dùng lại khi hướng hiện tại bị hỏng (khung có lúc rộng 0px khi đổi cỡ màn hình)
    const defaultDirection = camera.position.clone().sub(controls.target).normalize();
    const fitCamera = () => {
      const aspect = camera.aspect > 0 && Number.isFinite(camera.aspect) ? camera.aspect : 1;
      const distance = Math.min(30, Math.max(6.4, 2.05 / (Math.tan(THREE.MathUtils.degToRad(camera.fov / 2)) * aspect)));
      let direction = camera.position.clone().sub(controls.target);
      const len = direction.length();
      direction = Number.isFinite(len) && len > 0 ? direction.divideScalar(len) : defaultDirection.clone();
      camera.position.copy(controls.target).addScaledVector(direction, distance);
      controls.minDistance = distance * 0.9;
      controls.maxDistance = distance * 1.5;
      controls.update();
    };
    fitCamera();
    controls.minPolarAngle = Math.PI / 4.8;
    controls.maxPolarAngle = Math.PI / 2.05;

    // 3. Hệ thống ánh sáng ấm áp, cân bằng độ sáng tự nhiên cho gỗ sồi
    const ambientLight = new THREE.AmbientLight(0xfffaf5, 1.25);
    scene.add(ambientLight);

    // Đèn chính (Key Light) ấm, không gắt
    const keyLight = new THREE.DirectionalLight(0xfff8f0, 1.8);
    keyLight.position.set(-3.5, 6, 5);
    keyLight.castShadow = true;
    keyLight.shadow.mapSize.width = 1024;
    keyLight.shadow.mapSize.height = 1024;
    keyLight.shadow.bias = -0.0002;
    keyLight.shadow.normalBias = 0.025;
    scene.add(keyLight);

    // Đèn phụ (Fill Light) giữ độ đằm và ấm cho thớ gỗ
    const fillLight = new THREE.DirectionalLight(0xeaf0ff, 0.9);
    fillLight.position.set(-3.8, 2.5, 2.5);
    scene.add(fillLight);

    // Đèn ngược (Rim Light) làm nổi cạnh mép
    const rimLight = new THREE.DirectionalLight(0xfff2df, 0.8);
    rimLight.position.set(0, 3.5, -3.0);
    scene.add(rimLight);

    // Sàn đón bóng đổ nhẹ nhàng trên nền studio sáng
    const floorGeo = new THREE.PlaneGeometry(16, 16);
    const floorMat = new THREE.ShadowMaterial({ opacity: 0.13 });
    const floor = new THREE.Mesh(floorGeo, floorMat);
    floor.rotation.x = -Math.PI / 2;
    floor.position.y = -1.205;
    floor.receiveShadow = true;
    scene.add(floor);

    // 4. CHẤT LIỆU GỖ SỒI TỰ NHIÊN ẤM ÁP (CHUẨN ẢNH MẪU USER)
    const textureLoader = new THREE.TextureLoader();

    const oakDiff = textureLoader.load('/assets/textures/oak_sample.png');
    oakDiff.wrapS = THREE.RepeatWrapping;
    oakDiff.wrapT = THREE.RepeatWrapping;
    oakDiff.repeat.set(1.3, 1.3);
    oakDiff.colorSpace = THREE.SRGBColorSpace;
    oakDiff.anisotropy = Math.min(renderer.capabilities.getMaxAnisotropy(), 8);

    const ashRough = textureLoader.load('/assets/textures/ash_rough.jpg');
    ashRough.wrapS = THREE.RepeatWrapping;
    ashRough.wrapT = THREE.RepeatWrapping;
    ashRough.repeat.set(2, 2);

    const ashNor = textureLoader.load('/assets/textures/ash_nor.jpg');
    ashNor.wrapS = THREE.RepeatWrapping;
    ashNor.wrapT = THREE.RepeatWrapping;
    ashNor.repeat.set(2, 2);

    // Tone màu gỗ sồi vàng nâu tự nhiên, ấm cúng và sang trọng
    const oakMat = new THREE.MeshStandardMaterial({
      map: oakDiff,
      roughnessMap: ashRough,
      normalMap: ashNor,
      normalScale: new THREE.Vector2(0.12, 0.12),
      color: 0xf0dfc6, // Neutral tint preserves the natural grain.
      roughness: 0.58,
      metalness: 0.0,
    });

    const oakPanelMat = new THREE.MeshStandardMaterial({
      map: oakDiff,
      roughnessMap: ashRough,
      color: 0xe1c9a8, // Subtle contrast between drawer and panel.
      roughness: 0.6,
    });

    // Tay nắm khoen tròn đồng thau cổ điển
    const brassMat = new THREE.MeshStandardMaterial({
      color: 0xb89a67,
      metalness: 0.65,
      roughness: 0.38,
    });

    // Thùng hộc ngăn kéo bên trong
    const innerBoxMat = new THREE.MeshStandardMaterial({
      color: 0xdbcaa7,
      roughness: 0.65,
    });

    // 5. KHỐI TỦ GỖ 3D
    const cabinetGroup = new THREE.Group();
    scene.add(cabinetGroup);

    const cabW = 3.2;
    const cabH = 1.9;
    const cabD = 0.96;

    // Fine bevels made with core Three.js, without extra dependencies.
    const bevelBox = (w: number, h: number, d: number, radius = 0.012) => {
      const shape = new THREE.Shape();
      const x = w / 2 - radius;
      const y = h / 2 - radius;
      shape.moveTo(-x, -y);
      shape.lineTo(x, -y);
      shape.lineTo(x, y);
      shape.lineTo(-x, y);
      shape.closePath();
      const geometry = new THREE.ExtrudeGeometry(shape, {
        depth: d - radius * 2, bevelEnabled: true, bevelThickness: radius,
        bevelSize: radius, bevelSegments: 3, steps: 1,
      });
      geometry.center();
      return geometry;
    };

    // Thân tủ
    const bodyGeo = bevelBox(cabW, cabH, cabD, 0.02);
    const bodyMesh = new THREE.Mesh(bodyGeo, oakMat);
    bodyMesh.castShadow = true;
    bodyMesh.receiveShadow = true;
    cabinetGroup.add(bodyMesh);

    // Nóc tủ có gờ phào nhô ra
    const topGeo = bevelBox(cabW + 0.12, 0.075, cabD + 0.1, 0.015);
    const topMesh = new THREE.Mesh(topGeo, oakMat);
    topMesh.position.y = cabH / 2 + 0.0375;
    topMesh.castShadow = true;
    cabinetGroup.add(topMesh);

    // 4 Chân tủ vát góc
    const legGeo = new THREE.CylinderGeometry(0.08, 0.05, 0.25, 4);
    legGeo.rotateY(Math.PI / 4);
    const legPositions = [
      [-cabW / 2 + 0.12, -cabH / 2 - 0.12, cabD / 2 - 0.12],
      [cabW / 2 - 0.12, -cabH / 2 - 0.12, cabD / 2 - 0.12],
      [-cabW / 2 + 0.12, -cabH / 2 - 0.12, -cabD / 2 + 0.12],
      [cabW / 2 - 0.12, -cabH / 2 - 0.12, -cabD / 2 + 0.12],
    ];
    legPositions.forEach(([x, y, z]) => {
      const leg = new THREE.Mesh(legGeo, oakMat);
      leg.position.set(x, y, z);
      leg.castShadow = true;
      cabinetGroup.add(leg);
    });

    // 6. 8 NGĂN KÉO TƯƠNG TÁC
    interface DrawerObject {
      id: string;
      group: THREE.Group;
      baseZ: number;
      targetZ: number;
      currentZ: number;
    }

    const drawerObjects: DrawerObject[] = [];
    const interactiveMeshes: THREE.Mesh[] = [];

    const drawerConfigs = [
      // Hàng 1 (3 ngăn)
      { id: 'drawer-0', w: 0.96, h: 0.44, x: -1.02, y: 0.52, dualHandles: false },
      { id: 'drawer-1', w: 0.96, h: 0.44, x: 0, y: 0.52, dualHandles: false },
      { id: 'drawer-2', w: 0.96, h: 0.44, x: 1.02, y: 0.52, dualHandles: false },
      // Hàng 2 (3 ngăn)
      { id: 'drawer-3', w: 0.96, h: 0.44, x: -1.02, y: 0.02, dualHandles: false },
      { id: 'drawer-4', w: 0.96, h: 0.44, x: 0, y: 0.02, dualHandles: false },
      { id: 'drawer-5', w: 0.96, h: 0.44, x: 1.02, y: 0.02, dualHandles: false },
      // Hàng 3 (2 ngăn lớn bên dưới)
      { id: 'drawer-6', w: 1.48, h: 0.56, x: -0.76, y: -0.55, dualHandles: true },
      { id: 'drawer-7', w: 1.48, h: 0.56, x: 0.76, y: -0.55, dualHandles: true },
    ];

    drawerConfigs.forEach((cfg) => {
      const dGroup = new THREE.Group();
      dGroup.position.set(cfg.x, cfg.y, cabD / 2);

      // Thùng ngăn kéo bên trong
      const boxD = cabD * 0.7;
      const innerBoxGeo = new THREE.BoxGeometry(cfg.w - 0.06, cfg.h - 0.06, boxD);
      const innerBox = new THREE.Mesh(innerBoxGeo, innerBoxMat);
      innerBox.position.z = -boxD / 2;
      dGroup.add(innerBox);

      // Mặt trước ngăn kéo
      const frontGeo = bevelBox(cfg.w, cfg.h, 0.06);
      const frontMesh = new THREE.Mesh(frontGeo, oakMat);
      frontMesh.castShadow = true;
      frontMesh.userData = { drawerId: cfg.id };
      dGroup.add(frontMesh);
      interactiveMeshes.push(frontMesh);

      // Gờ phào chỉ nổi pano chữ nhật
      const panelBevelGeo = bevelBox(cfg.w - 0.1, cfg.h - 0.1, 0.024, 0.006);
      const panelBevelMesh = new THREE.Mesh(panelBevelGeo, oakPanelMat);
      panelBevelMesh.position.z = 0.035;
      panelBevelMesh.userData = { drawerId: cfg.id };
      dGroup.add(panelBevelMesh);
      interactiveMeshes.push(panelBevelMesh);

      // Tay nắm khoen tròn đồng thau
      const handlePositions = cfg.dualHandles ? [-cfg.w * 0.22, cfg.w * 0.22] : [0];
      handlePositions.forEach((hx) => {
        const handleGroup = new THREE.Group();
        handleGroup.position.set(hx, 0, 0.06);

        // Chốt gắn
        const mountGeo = new THREE.CylinderGeometry(0.024, 0.024, 0.02, 16);
        mountGeo.rotateX(Math.PI / 2);
        const mountMesh = new THREE.Mesh(mountGeo, brassMat);
        handleGroup.add(mountMesh);

        // Vòng khoen thả rơi
        const ringGeo = new THREE.TorusGeometry(0.045, 0.009, 12, 24);
        const ringMesh = new THREE.Mesh(ringGeo, brassMat);
        ringMesh.position.y = -0.035;
        ringMesh.position.z = 0.015;
        handleGroup.add(ringMesh);

        dGroup.add(handleGroup);
      });

      cabinetGroup.add(dGroup);

      drawerObjects.push({
        id: cfg.id,
        group: dGroup,
        baseZ: cabD / 2,
        targetZ: cabD / 2,
        currentZ: cabD / 2,
      });
    });

    // 7. Raycasting: Hover vào ngăn tủ thì ngăn trượt ra & hiện hình ảnh
    const raycaster = new THREE.Raycaster();
    const mouse = new THREE.Vector2(-999, -999);
    let currentHoverId: string | null = null;
    const tempVec = new THREE.Vector3();

    // Tìm ngăn tủ dưới con trỏ / ngón tay, cập nhật ngăn đang mở và thẻ thông tin
    const pickDrawer = (clientX: number, clientY: number): string | null => {
      const rect = renderer.domElement.getBoundingClientRect();
      mouse.x = ((clientX - rect.left) / rect.width) * 2 - 1;
      mouse.y = -((clientY - rect.top) / rect.height) * 2 + 1;

      raycaster.setFromCamera(mouse, camera);
      const intersects = raycaster.intersectObjects(interactiveMeshes);

      if (intersects.length > 0) {
        const hitId = intersects[0].object.userData.drawerId as string;
        if (hitId) {
          currentHoverId = hitId;
          const found = products.find((p) => p.id === hitId);
          setHoveredProduct(found || null);
          renderer.domElement.style.cursor = 'pointer';

          // Định vị tọa độ tooltip bay trên ngăn tủ
          const drawerObj = drawerObjects.find((d) => d.id === hitId);
          if (drawerObj) {
            drawerObj.group.getWorldPosition(tempVec);
            tempVec.project(camera);
            const screenX = ((tempVec.x + 1) * rect.width) / 2;
            const screenY = ((-tempVec.y + 1) * rect.height) / 2;
            setTooltipPos({ x: screenX, y: screenY });
          }
          return hitId;
        }
      }
      currentHoverId = null;
      setHoveredProduct(null);
      setTooltipPos(null);
      renderer.domElement.style.cursor = 'grab';
      return null;
    };

    // Chuột: rê vào ngăn là ngăn trượt ra
    const handlePointerMove = (event: PointerEvent) => {
      if (event.pointerType !== 'mouse') return;
      pickDrawer(event.clientX, event.clientY);
    };

    // Phân biệt "nhấp/chạm" với "kéo để xoay"
    let downX = 0;
    let downY = 0;
    let downType = 'mouse';
    const handlePointerDown = (event: PointerEvent) => {
      downX = event.clientX;
      downY = event.clientY;
      downType = event.pointerType;
    };

    const handlePointerUp = (event: PointerEvent) => {
      if (Math.hypot(event.clientX - downX, event.clientY - downY) > 8) return;
      if (downType === 'mouse') {
        if (currentHoverId) {
          playPopSound();
          const found = products.find((p) => p.id === currentHoverId);
          if (found) setSelectedProduct(found);
        }
        return;
      }
      // Chạm lần 1: mở ngăn và hiện thẻ. Chạm lại đúng ngăn đó: xem ảnh lớn.
      const previous = currentHoverId;
      const hitId = pickDrawer(event.clientX, event.clientY);
      if (hitId && hitId === previous) {
        playPopSound();
        const found = products.find((p) => p.id === hitId);
        if (found) setSelectedProduct(found);
      }
    };

    const domElement = renderer.domElement;
    domElement.addEventListener('pointermove', handlePointerMove);
    domElement.addEventListener('pointerdown', handlePointerDown);
    domElement.addEventListener('pointerup', handlePointerUp);

    const handleResize = () => {
      if (!container) return;
      // Bỏ qua lúc khung bị ẩn hoặc rộng 0px, tránh làm hỏng vị trí camera
      if (container.clientWidth === 0 || container.clientHeight === 0) return;
      width = container.clientWidth;
      height = container.clientHeight;
      camera.aspect = width / height;
      camera.updateProjectionMatrix();
      renderer.setSize(width, height);
      fitCamera();
    };
    window.addEventListener('resize', handleResize);
    // Khung 3D cũng đổi cỡ khi bố cục thay đổi mà cửa sổ không đổi
    const resizeObserver = typeof ResizeObserver !== 'undefined' ? new ResizeObserver(handleResize) : null;
    resizeObserver?.observe(container);

    // 8. Vòng lặp Render & Animation
    let animationId: number;
    const animate = () => {
      animationId = requestAnimationFrame(animate);

      // Trượt ngăn kéo ra mượt mà khi hover
      drawerObjects.forEach((d) => {
        const isHovered = currentHoverId === d.id;
        d.targetZ = isHovered ? d.baseZ + 0.36 : d.baseZ;
        d.currentZ += (d.targetZ - d.currentZ) * 0.14;
        d.group.position.z = d.currentZ;
      });

      controls.update();
      renderer.render(scene, camera);
    };

    animate();

    return () => {
      cancelAnimationFrame(animationId);
      window.removeEventListener('resize', handleResize);
      resizeObserver?.disconnect();
      domElement.removeEventListener('pointermove', handlePointerMove);
      domElement.removeEventListener('pointerdown', handlePointerDown);
      domElement.removeEventListener('pointerup', handlePointerUp);
      controls.dispose();
      scene.traverse((object) => {
        if (object instanceof THREE.Mesh) object.geometry.dispose();
      });
      [oakMat, oakPanelMat, brassMat, innerBoxMat, floorMat].forEach((material) => material.dispose());
      [oakDiff, ashRough, ashNor].forEach((texture) => texture.dispose());
      renderer.dispose();
      if (container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement);
      }
    };
  }, [products]);

  return (
    <section className="py-24 sm:py-32 bg-[#F8F5EF] text-chocolate overflow-hidden relative border-t border-b border-[#EAE3D6]">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
        {/* Section Header: Tiêu đề và 1 dòng giới thiệu tinh gọn */}
        <div className="mb-10 pb-6 border-b border-[#E4D9C8]">
          <div className="space-y-2.5 max-w-3xl">
            <h2 className="font-serif text-3xl sm:text-5xl font-normal leading-tight text-chocolate">
              {t.heading}
            </h2>
            <p className="text-chocolate/75 text-sm sm:text-base font-light leading-relaxed">
              {t.sub}
            </p>
            <p className="text-chocolate/55 text-xs sm:text-sm italic font-light">
              {t.placeholderNote}
            </p>
          </div>
        </div>

        {/* 
          SÂN KHẤU TỐI GIẢN STUDIO (MINIMALIST STUDIO CYCLORAMA)
          Nền màu kem ấm tinh giản, có quầng sáng spotlight dịu mắt ở trung tâm,
          hoàn toàn không có họa tiết vẽ rườm rà — tôn trọn vẹn vẻ đẹp mộc mạc của chất gỗ sồi.
        */}
        <div className="relative w-full rounded-2xl overflow-hidden shadow-xl border border-[#E2D6C3] bg-gradient-to-b from-[#FAF7F2] via-[#F3EDE2] to-[#E9DFD0]">
          {/* QUẦNG SÁNG SPOTLIGHT DỊU MẮT TỎA RA TỪ PHÍA SAU TỦ */}
          <div className="absolute inset-0 pointer-events-none select-none">
            {/* Quầng sáng elip trung tâm tạo chiều sâu studio cao cấp */}
            <div
              className="absolute inset-0"
              style={{
                background: 'radial-gradient(ellipse 65% 55% at 50% 48%, rgba(255, 255, 255, 0.85) 0%, rgba(248, 244, 236, 0.45) 50%, rgba(233, 223, 208, 0.2) 100%)',
              }}
            />

            {/* Chân sàn tạo độ chuyển nhẹ nhàng cho mặt phẳng tiếp xúc */}
            <div className="absolute bottom-0 inset-x-0 h-36 bg-gradient-to-t from-[#DDD0BD]/35 to-transparent pointer-events-none" />
          </div>

          {/* 
            WebGL 3D Canvas chiếc tủ mộc sáng màu chuẩn mẫu xoay tự do
            Có texture PBR thực tế, bóng đổ mềm, xoay 360 độ
          */}
          <div
            ref={mountRef}
            className="w-full h-[440px] sm:h-[600px] md:h-[660px] relative z-10 cursor-grab active:cursor-grabbing"
          />

          {/* 
            HƯỚNG DẪN TƯƠNG TÁC THÂN THIỆN Ở GÓC DƯỚI (CHỈ CHỮ, KHÔNG EMOJI / ICON)
          */}
          <div className={`absolute bottom-4 sm:bottom-5 left-1/2 -translate-x-1/2 z-20 pointer-events-none w-max max-w-[calc(100%-2rem)] transition-opacity duration-200 ${compact && hoveredProduct ? 'opacity-0' : 'opacity-100'}`}>
            <div className="bg-white/95 backdrop-blur-md px-4 sm:px-5 py-2 rounded-full border border-[#E0D5C3] shadow-lg text-[11px] sm:text-xs text-chocolate/85 tracking-wide text-center font-medium">
              <span>
                {compact ? t.hint_touch : t.hint}
              </span>
            </div>
          </div>

          {/* 
            KHI HOVER VÀO Ô TỦ: THẺ THÔNG TIN NGHỆ THUẬT HIỆN LÊN ĐẸP MẮT
          */}
          {hoveredProduct && tooltipPos && (
            <div
              className={`absolute pointer-events-auto z-30 transition-all duration-200 animate-fade-in ${
                compact ? 'left-3 right-3 bottom-3' : ''
              }`}
              style={compact ? undefined : {
                left: `${Math.min(Math.max(tooltipPos.x, 160), mountRef.current ? mountRef.current.clientWidth - 160 : 300)}px`,
                top: `${Math.max(tooltipPos.y - 150, 24)}px`,
                transform: 'translateX(-50%)',
              }}
            >
              <div
                onClick={() => {
                  playPopSound();
                  setSelectedProduct(hoveredProduct);
                }}
                className="bg-white/98 backdrop-blur-md p-3.5 rounded-xl shadow-2xl border border-[#E0D5C3] hover:border-[#B88746] flex items-center gap-3.5 w-full sm:w-80 text-chocolate cursor-pointer transition-all hover:scale-[1.02]"
              >
                <div className="w-20 h-20 rounded-lg overflow-hidden bg-stone-100 shrink-0 shadow-sm border border-[#EAE2D5]">
                  <img loading="lazy"
                    src={hoveredProduct.image}
                    alt={hoveredProduct.title}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="flex-1 min-w-0 space-y-1">
                  <span className="text-[10px] font-semibold uppercase tracking-wider text-[#8C5332] block truncate">
                    {t.drawer} {hoveredProduct.drawerNumber} • {hoveredProduct.category}
                  </span>
                  <h4 className="font-serif text-base text-chocolate truncate font-normal leading-tight">
                    {hoveredProduct.title}
                  </h4>
                  <p className="text-[11px] text-chocolate/70 truncate">
                    {hoveredProduct.material}
                  </p>
                  <span className="text-[10px] text-[#8C5332] flex items-center gap-1 font-semibold pt-0.5">
                    <span>{t.click_enlarge}</span>
                    <ArrowUpRight className="w-3 h-3" />
                  </span>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Lightbox Modal xem ảnh đầy đủ */}
      {selectedProduct && (
        <div
          className="fixed inset-0 z-50 bg-black/85 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6"
          onClick={() => setSelectedProduct(null)}
        >
          <div
            className="relative max-w-2xl sm:max-w-3xl w-full bg-ivory text-chocolate overflow-hidden shadow-2xl rounded-xl animate-fade-in my-auto max-h-[92vh] flex flex-col"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="p-4 sm:p-5 bg-chocolate text-ivory flex items-center justify-between shrink-0">
              <div>
                <p className="font-serif text-lg sm:text-xl font-normal">{selectedProduct.title}</p>
                <p className="text-xs text-beige tracking-wider uppercase mt-0.5">{selectedProduct.category}</p>
              </div>
              <button
                type="button"
                onClick={() => setSelectedProduct(null)}
                className="p-1.5 text-ivory/80 hover:text-white rounded-full hover:bg-white/10 transition-colors"
                aria-label={t.close}
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="relative w-full bg-[#EFEAE2] flex items-center justify-center p-2 sm:p-4 overflow-hidden shrink min-h-[320px] max-h-[62vh]">
              <img loading="lazy"
                src={selectedProduct.image}
                alt={selectedProduct.title}
                className="max-h-[58vh] w-auto max-w-full object-contain drop-shadow-md rounded-sm"
              />
            </div>

            <div className="p-5 sm:p-6 bg-ivory space-y-2 shrink-0 border-t border-[#EAE3D6]">
              <p className="text-xs text-chocolate/75 font-medium">
                <strong className="text-[#8C5332] font-semibold uppercase tracking-wider">{t.material_label}</strong> {selectedProduct.material}
              </p>
              <p className="text-sm text-chocolate/85 leading-relaxed font-light">
                {selectedProduct.description}
              </p>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
