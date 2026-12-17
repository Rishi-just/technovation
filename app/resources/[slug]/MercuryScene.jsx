'use client'

import { Suspense, useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import { useTexture } from '@react-three/drei'
import * as THREE from 'three'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger)
}

const RADIUS = 2

// Thin, soft red halo behind the limb, brightest on the lit red side
const haloShader = {
  vertexShader: `
    varying vec3 vN; varying vec3 vV;
    void main() {
      vec4 mv = modelViewMatrix * vec4(position, 1.0);
      vN = normalize(normalMatrix * normal); vV = -mv.xyz;
      gl_Position = projectionMatrix * mv;
    }`,
  fragmentShader: `
    uniform float uPower;
    varying vec3 vN; varying vec3 vV;
    void main() {
      float d = max(dot(-vN, normalize(vV)), 0.0);
      float glow = pow(smoothstep(0.0, 0.42, d), 2.0);
      float side = 0.15 + 0.85 * smoothstep(-0.5, 0.9, vN.x);
      gl_FragColor = vec4(0.55, 0.03, 0.08, glow * side * uPower);
    }`,
}

function Mercury({ anim, mobile, still }) {
  const float = useRef(), spin = useRef(), key = useRef(), red = useRef()
  const gl = useThree((s) => s.gl)
  const halo = useMemo(() => ({ uPower: { value: 0 } }), [])
  const drag = useRef({ on: false, x: 0, v: 0 })
  useLayoutEffect(() => {
    const el = gl.domElement, d = drag.current
    el.style.cursor = 'grab'
    el.style.touchAction = 'pan-y'
    const down = (e) => { d.on = true; d.x = e.clientX; el.style.cursor = 'grabbing' }
    const move = (e) => { if (d.on) { d.v = (e.clientX - d.x) * 0.006; d.x = e.clientX; spin.current.rotation.y += d.v } }
    const up = () => { d.on = false; el.style.cursor = 'grab' }
    el.addEventListener('pointerdown', down)
    window.addEventListener('pointermove', move)
    window.addEventListener('pointerup', up)
    window.addEventListener('pointercancel', up)
    return () => {
      el.removeEventListener('pointerdown', down)
      window.removeEventListener('pointermove', move)
      window.removeEventListener('pointerup', up)
      window.removeEventListener('pointercancel', up)
    }
  }, [gl])
  const [map, height, rough] = useTexture([
    '/textures/mercury_color.jpg',
    '/textures/mercury_height.jpg',
    '/textures/mercury_rough.jpg',
  ])
  useLayoutEffect(() => {
    map.colorSpace = THREE.SRGBColorSpace
    for (const t of [map, height, rough]) {
      t.anisotropy = Math.min(8, gl.capabilities.getMaxAnisotropy())
      t.needsUpdate = true
    }
  }, [map, height, rough, gl])

  // Custom red rim light, injected into the standard PBR shader
  const rim = useMemo(() => ({
    uRim: { value: 0 },
    uRimColor: { value: new THREE.Color('#a10f1f') },
  }), [])
  const onBeforeCompile = useMemo(() => (shader) => {
    Object.assign(shader.uniforms, rim)
    shader.fragmentShader = shader.fragmentShader
      .replace('#include <common>', `#include <common>
        uniform float uRim;
        uniform vec3 uRimColor;`)
      .replace('#include <opaque_fragment>', `
        float fresnel = pow(1.0 - saturate(dot(normal, normalize(vViewPosition))), 2.6);
        float side = smoothstep(-0.35, 0.9, dot(normal, normalize(vec3(1.0, 0.15, 0.0))));
        outgoingLight += uRimColor * fresnel * side * uRim * 1.4;
        #include <opaque_fragment>`)
  }, [rim])

  // GSAP entrance: starts only after textures have loaded
  useLayoutEffect(() => {
    const a = anim.current
    if (still) { Object.assign(a, { light: 1, scale: 1, rim: 1 }); return }
    const tl = gsap.timeline({ delay: 0.2 })
      .to(a, { light: 1, duration: 3, ease: 'power2.inOut' }, 0)
      .to(a, { scale: 1, duration: 3.6, ease: 'power3.out' }, 0)
      .to(a, { rim: 1, duration: 2.4, ease: 'sine.inOut' }, 1.6)
    return () => tl.kill()
  }, [anim, still])

  useFrame(({ clock }, delta) => {
    const a = anim.current, t = clock.elapsedTime
    if (!still) {
      const d = drag.current
      // idle spin, a fast spin-in during the entrance, and inertia after a drag
      spin.current.rotation.y += Math.min(delta, 0.05) * (0.07 + (1 - a.scale) * 1.6)
      if (!d.on) { spin.current.rotation.y += d.v; d.v *= Math.exp(-3 * delta) }
      // slowly moving light so crater shadows shift
      key.current.position.set(-5 + Math.sin(t * 0.21) * 1.6, 2.5 + Math.sin(t * 0.17) * 1.2, 3)
      red.current.position.y = -0.5 + Math.sin(t * 0.3) * 2
      float.current.position.y = Math.sin(t * 0.7) * 0.08
    }
    float.current.scale.setScalar(a.scale)
    key.current.intensity = 3.2 * a.light
    const breath = still ? 1 : 1 + Math.sin(t * 0.9) * 0.3
    red.current.intensity = 0.9 * a.rim * breath
    halo.uPower.value = 0.75 * a.rim * breath
    rim.uRim.value = a.rim * breath
  })

  const seg = mobile ? [192, 128] : [384, 256]
  return (
    <>
      <directionalLight ref={key} position={[-5, 2.5, 3]} color="#fff1e4" intensity={0} />
      <directionalLight ref={red} position={[6, -0.5, -1.5]} color="#8c0d1c" intensity={0} />
      <group ref={float}>
        <mesh scale={1.09}>
          <sphereGeometry args={[RADIUS, 96, 64]} />
          <shaderMaterial {...haloShader} uniforms={halo} side={THREE.BackSide}
            transparent depthWrite={false} blending={THREE.AdditiveBlending} />
        </mesh>
        <group rotation={[0.08, 0, 0.05]}>
          <mesh ref={spin}>
            <sphereGeometry args={[RADIUS, ...seg]} />
            <meshStandardMaterial
              map={map}
              bumpMap={height}
              bumpScale={4}
              displacementMap={height}
              displacementScale={0.055}
              displacementBias={-0.0275}
              roughnessMap={rough}
              roughness={1}
              metalness={0}
              onBeforeCompile={onBeforeCompile}
            />
          </mesh>
        </group>
      </group>
    </>
  )
}

// Slow orbit + mouse parallax + scroll zoom
function CameraRig({ scroll, pointer, still }) {
  useFrame(({ camera, clock, size }, delta) => {
    const t = still ? 0 : clock.elapsedTime
    // pull back on narrow screens so the whole planet fits
    const base = 7.2 * Math.max(1, 0.9 / (size.width / size.height))
    const dist = THREE.MathUtils.lerp(base, base * 0.55, scroll.current.p)
    const yaw = Math.sin(t * 0.08) * 0.22 + pointer.current.x * 0.12
    const pitch = Math.sin(t * 0.11) * 0.05 + pointer.current.y * 0.08
    const k = 1 - Math.exp(-3 * Math.min(delta, 0.05))
    camera.position.x += (Math.sin(yaw) * Math.cos(pitch) * dist - camera.position.x) * k
    camera.position.y += (Math.sin(pitch) * dist - camera.position.y) * k
    camera.position.z += (Math.cos(yaw) * Math.cos(pitch) * dist - camera.position.z) * k
    camera.lookAt(0, 0, 0)
  })
  return null
}

export default function MercuryScene() {
  const section = useRef()
  const anim = useRef({ light: 0, scale: 0.65, rim: 0 })
  const scroll = useRef({ p: 0 })
  const pointer = useRef({ x: 0, y: 0 })
  const [mobile, setMobile] = useState(false)
  const [still, setStill] = useState(false)

  useEffect(() => {
    setMobile(window.matchMedia('(max-width: 768px)').matches)
    setStill(window.matchMedia('(prefers-reduced-motion: reduce)').matches)
  }, [])

  useEffect(() => {
    const move = (e) => {
      if (still || e.pointerType === 'touch') return
      pointer.current.x = (e.clientX / window.innerWidth) * 2 - 1
      pointer.current.y = 1 - (e.clientY / window.innerHeight) * 2
    }
    window.addEventListener('pointermove', move)
    const tween = gsap.to(scroll.current, {
      p: 1,
      ease: 'none',
      scrollTrigger: { trigger: section.current, start: 'top top', end: 'bottom bottom', scrub: 1 },
    })
    return () => {
      window.removeEventListener('pointermove', move)
      tween.scrollTrigger.kill()
      tween.kill()
    }
  }, [still])

  return (
    <section ref={section} style={{ height: '250vh', background: '#000' }}>
      <div style={{ position: 'sticky', top: 0, height: '100svh' }}>
        <Canvas
          dpr={[1, mobile ? 1.5 : 1.75]}
          camera={{ position: [0, 0, 7.2], fov: 40 }}
          gl={{ antialias: true, powerPreference: 'high-performance' }}
          aria-label="Rotating 3D model of the planet Mercury"
        >
          <color attach="background" args={['#000000']} />
          <Suspense fallback={null}>
            <Mercury anim={anim} mobile={mobile} still={still} />
          </Suspense>
          <CameraRig scroll={scroll} pointer={pointer} still={still} />
        </Canvas>
      </div>
    </section>
  )
}
