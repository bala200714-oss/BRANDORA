import { useEffect, useMemo, useRef } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import { useGLTF } from '@react-three/drei';
import * as THREE from 'three';

export const CAMERA_MODEL_URL = '/models/brandora-camera.glb';

const convertedRoughnessCache = new WeakMap();

/**
 * Converts a glTF KHR_materials_pbrSpecularGlossiness specularGlossinessTexture
 * (where alpha = glossiness) into a 1024x1024 MeshStandardMaterial roughnessMap
 * (where green channel = 1 - glossiness) to reduce VRAM & CPU startup cost.
 */
function buildRoughnessFromSpecGloss(sourceTexture) {
  if (!sourceTexture || !sourceTexture.image) return null;
  if (convertedRoughnessCache.has(sourceTexture)) {
    return convertedRoughnessCache.get(sourceTexture);
  }

  const img = sourceTexture.image;
  const width = Math.min(1024, img.width || 512);
  const height = Math.min(1024, img.height || 512);

  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext('2d');
  if (!ctx) return null;

  ctx.drawImage(img, 0, 0, width, height);
  const imageData = ctx.getImageData(0, 0, width, height);
  const data = imageData.data;

  for (let i = 0; i < data.length; i += 4) {
    const roughness = 255 - data[i + 3];
    data[i] = roughness;
    data[i + 1] = roughness;
    data[i + 2] = roughness;
    data[i + 3] = 255;
  }

  ctx.putImageData(imageData, 0, 0);

  const roughnessTex = new THREE.CanvasTexture(canvas);
  roughnessTex.flipY = sourceTexture.flipY;
  roughnessTex.wrapS = sourceTexture.wrapS;
  roughnessTex.wrapT = sourceTexture.wrapT;
  roughnessTex.colorSpace = THREE.NoColorSpace;
  roughnessTex.needsUpdate = true;

  convertedRoughnessCache.set(sourceTexture, roughnessTex);
  return roughnessTex;
}

/**
 * GLTFLoader plugin implementing KHR_materials_pbrSpecularGlossiness
 * compatibility for Three.js r152+ so diffuse, normal, and glossiness
 * maps on the Canon EOS 5D Mark IV GLB render accurately without warnings.
 */
function registerSpecularGlossinessPlugin(loader) {
  loader.register((parser) => ({
    name: 'KHR_materials_pbrSpecularGlossiness',

    getMaterialType(materialIndex) {
      const materialDef = parser.json.materials?.[materialIndex];
      if (!materialDef?.extensions?.KHR_materials_pbrSpecularGlossiness) {
        return null;
      }
      return THREE.MeshStandardMaterial;
    },

    extendMaterialParams(materialIndex, materialParams) {
      const materialDef = parser.json.materials?.[materialIndex];
      const ext = materialDef?.extensions?.KHR_materials_pbrSpecularGlossiness;
      if (!ext) return Promise.resolve();

      const pending = [];

      if (Array.isArray(ext.diffuseFactor)) {
        materialParams.color = new THREE.Color().fromArray(ext.diffuseFactor);
      } else {
        materialParams.color = new THREE.Color(1, 1, 1);
      }

      // Solid DSLR body & lens surfaces: prevent alpha-blend sorting glitches
      materialParams.transparent = false;
      materialParams.depthWrite = true;
      materialParams.metalness = 0.22;
      materialParams.roughness = 0.72;
      materialParams.envMapIntensity = 1.3;

      if (ext.diffuseTexture !== undefined) {
        pending.push(
          parser.assignTexture(
            materialParams,
            'map',
            ext.diffuseTexture,
            THREE.SRGBColorSpace
          )
        );
      }

      if (ext.specularGlossinessTexture !== undefined) {
        pending.push(
          parser
            .getDependency('texture', ext.specularGlossinessTexture.index)
            .then((specGlossTex) => {
              const roughnessMap = buildRoughnessFromSpecGloss(specGlossTex);
              if (roughnessMap) {
                materialParams.roughnessMap = roughnessMap;
                materialParams.roughness = 0.95;
              }
            })
        );
      }

      return Promise.all(pending);
    },
  }));
}

/**
 * Renders and animates the Canon EOS 5D Mark IV 3D GLB model (/models/brandora-camera.glb).
 * Combines GSAP ScrollTrigger target transforms with smooth R3F damping,
 * subtle floating motion, and desktop-only mouse parallax.
 */
export default function CameraModel({
  scrollStateRef,
  mouseEnabled = true,
  reducedMotion = false,
  isMobile = false,
  onLoaded,
}) {
  const gltf = useGLTF(
    CAMERA_MODEL_URL,
    false,
    false,
    registerSpecularGlossinessPlugin
  );

  const { viewport, gl } = useThree();
  const rootRef = useRef(null);
  const pointerTarget = useRef({ x: 0, y: 0 });
  const currentState = useRef({
    posXRatio: 0.23,
    posY: 0.04,
    posZ: 0,
    rotX: 0.14,
    rotY: -0.52,
    rotZ: 0.04,
    scale: 1,
    lensSpin: 0,
  });

  // Compute bounding normalization once without cloning scene geometry
  const { normScale, centerOffset } = useMemo(() => {
    gltf.scene.updateMatrixWorld(true);
    const box = new THREE.Box3().setFromObject(gltf.scene);
    const size = new THREE.Vector3();
    const center = new THREE.Vector3();
    box.getSize(size);
    box.getCenter(center);

    const maxDim = Math.max(size.x, size.y, size.z) || 1;
    const computedScale = 2.65 / maxDim;

    return {
      normScale: computedScale,
      centerOffset: [-center.x, -center.y, -center.z],
    };
  }, [gltf.scene]);

  // Configure shadow flags and anisotropic texture filtering
  useEffect(() => {
    const maxAnisotropy = Math.min(
      isMobile ? 2 : 8,
      gl.capabilities.getMaxAnisotropy()
    );

    gltf.scene.traverse((child) => {
      if (!child.isMesh) return;
      child.castShadow = !isMobile;
      child.receiveShadow = !isMobile;

      const mat = child.material;
      if (mat) {
        // Ensure solid DSLR body & lens surfaces write depth and don't bleed backfaces
        mat.transparent = false;
        mat.opacity = 1;
        mat.alphaTest = 0;
        mat.depthWrite = true;
        mat.side = THREE.FrontSide;
        mat.envMapIntensity = 1.1;

        [mat.map, mat.normalMap].forEach((tex) => {
          if (tex) {
            tex.anisotropy = maxAnisotropy;
            tex.needsUpdate = true;
          }
        });
        mat.needsUpdate = true;
      }
    });
  }, [gltf.scene, gl, isMobile]);

  useEffect(() => {
    if (onLoaded) onLoaded();
  }, [onLoaded]);

  // Subtle mouse parallax on desktop non-touch devices
  useEffect(() => {
    if (!mouseEnabled || reducedMotion) {
      pointerTarget.current.x = 0;
      pointerTarget.current.y = 0;
      return;
    }

    const handlePointerMove = (event) => {
      const nx = (event.clientX / window.innerWidth) * 2 - 1;
      const ny = (event.clientY / window.innerHeight) * 2 - 1;
      pointerTarget.current.x = nx;
      pointerTarget.current.y = ny;
    };

    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    return () => window.removeEventListener('pointermove', handlePointerMove);
  }, [mouseEnabled, reducedMotion]);

  useFrame((state, delta) => {
    const group = rootRef.current;
    if (!group) return;

    const target = scrollStateRef.current;
    const cur = currentState.current;
    const smoothFactor = Math.min(1, delta * 5.5);

    cur.posXRatio = THREE.MathUtils.lerp(
      cur.posXRatio,
      target.posXRatio,
      smoothFactor
    );
    cur.posY = THREE.MathUtils.lerp(cur.posY, target.posY, smoothFactor);
    cur.posZ = THREE.MathUtils.lerp(cur.posZ, target.posZ, smoothFactor);
    cur.rotX = THREE.MathUtils.lerp(cur.rotX, target.rotX, smoothFactor);
    cur.rotY = THREE.MathUtils.lerp(cur.rotY, target.rotY, smoothFactor);
    cur.rotZ = THREE.MathUtils.lerp(cur.rotZ, target.rotZ, smoothFactor);
    cur.scale = THREE.MathUtils.lerp(cur.scale, target.scale, smoothFactor);
    cur.lensSpin = THREE.MathUtils.lerp(cur.lensSpin, target.lensSpin, smoothFactor);

    const elapsed = state.clock.elapsedTime;
    const floatOffset = reducedMotion ? 0 : Math.sin(elapsed * 1.15) * 0.065;
    const ambientYaw = reducedMotion ? 0 : Math.sin(elapsed * 0.45) * 0.075;
    const parallaxX =
      mouseEnabled && !reducedMotion ? pointerTarget.current.x * 0.14 : 0;
    const parallaxY =
      mouseEnabled && !reducedMotion ? pointerTarget.current.y * 0.09 : 0;

    group.position.set(
      cur.posXRatio * viewport.width,
      cur.posY + floatOffset,
      cur.posZ
    );
    group.rotation.set(
      cur.rotX + parallaxY,
      cur.rotY + ambientYaw + parallaxX,
      cur.rotZ + cur.lensSpin
    );
    group.scale.setScalar(cur.scale);
  });

  return (
    <group ref={rootRef}>
      {/* Flip -Z lens orientation to +Z so the Canon lens faces the viewer */}
      <group rotation={[0, Math.PI, 0]} scale={normScale}>
        <group position={centerOffset}>
          <primitive object={gltf.scene} />
        </group>
      </group>
    </group>
  );
}

useGLTF.preload(CAMERA_MODEL_URL, false, false, registerSpecularGlossinessPlugin);
