import { useEffect, useRef } from 'react'
import { useReducedMotion } from 'framer-motion'
import * as THREE from 'three'

const motes = [
  [0.02, 0.18, 0.12, -0.1], [0.43, 0.08, 0.08, 0.11], [0.97, 0.16, 0.1, -0.12],
  [0.98, 0.46, 0.12, 0.13], [0.96, 0.65, 0.1, 0.1], [0.58, 0.1, 0.08, -0.11],
  [0.02, 0.77, 0.08, 0.14], [0.95, 0.8, 0.09, 0.12], [0.52, 0.18, 0.07, -0.13],
]
const mobileMotes = [
  [1.04, 0.16], [0.98, 0.3], [1.03, 0.44], [-0.02, 0.57], [1.04, 0.68],
  [-0.02, 0.8], [1.02, 0.9], [0.02, 0.96], [1.03, 0.08],
]

export default function SpiceScene() {
  const hostRef = useRef(null)
  const prefersReducedMotion = useReducedMotion()

  useEffect(() => {
    const host = hostRef.current
    if (!host) return

    let renderer
    try {
      renderer = new THREE.WebGLRenderer({ alpha: true, antialias: false, powerPreference: 'low-power' })
    } catch {
      return
    }

    renderer.setClearColor(0x000000, 0)
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.25))
    renderer.domElement.setAttribute('aria-hidden', 'true')
    host.appendChild(renderer.domElement)

    const scene = new THREE.Scene()
    const camera = new THREE.OrthographicCamera(-4, 4, 3, -3, 0.1, 30)
    camera.position.z = 10
    scene.add(new THREE.AmbientLight(0xffead4, 2.1))
    const keyLight = new THREE.DirectionalLight(0xffb271, 2.4)
    keyLight.position.set(-3, 4, 7)
    scene.add(keyLight)

    const seedGeometry = new THREE.SphereGeometry(1, 12, 9)
    const seedMaterials = [
      new THREE.MeshStandardMaterial({ color: 0xd8753b, roughness: 0.82, metalness: 0.02, transparent: true, opacity: 0.34 }),
      new THREE.MeshStandardMaterial({ color: 0x9c9c6c, roughness: 0.9, transparent: true, opacity: 0.32 }),
      new THREE.MeshStandardMaterial({ color: 0xe7ae70, roughness: 0.85, transparent: true, opacity: 0.32 }),
    ]
    const seeds = motes.map(([u, v, size, tilt], index) => {
      const seed = new THREE.Mesh(seedGeometry, seedMaterials[index % seedMaterials.length])
      seed.scale.set(size * 0.68, size * 1.8, size * 0.55)
      seed.rotation.z = tilt
      seed.userData = { u, v, phase: index * 0.83, speed: 0.45 + (index % 4) * 0.1, size }
      scene.add(seed)
      return seed
    })

    const ringMaterial = new THREE.MeshBasicMaterial({ color: 0xd87b47, transparent: true, opacity: 0.22 })
    const ring = new THREE.Mesh(new THREE.TorusGeometry(0.72, 0.009, 5, 56), ringMaterial)
    ring.userData = { u: 0.76, v: 0.46, phase: 0, speed: 0.12, size: 0 }
    scene.add(ring)

    const place = object => {
      const { u, v } = object.userData
      object.position.set((u - 0.5) * camera.right * 2, (0.5 - v) * 6, object === ring ? -0.5 : 0)
      object.userData.baseY = object.position.y
    }
    const resize = () => {
      const width = Math.max(host.clientWidth, 1)
      const height = Math.max(host.clientHeight, 1)
      const halfWidth = 3 * width / height
      camera.left = -halfWidth
      camera.right = halfWidth
      camera.top = 3
      camera.bottom = -3
      camera.updateProjectionMatrix()
      renderer.setSize(width, height, false)
      ring.userData.v = width <= 650 ? 0.6 : 0.46
      ring.scale.setScalar(width <= 650 ? 0.52 : 1)
      seeds.forEach((seed, index) => {
        if (width <= 650) [seed.userData.u, seed.userData.v] = mobileMotes[index]
        else [seed.userData.u, seed.userData.v] = motes[index]
        place(seed)
      })
      place(ring)
      renderer.render(scene, camera)
    }
    const resizeObserver = new ResizeObserver(resize)
    resizeObserver.observe(host)
    resize()

    let raf = 0
    let previousFrame = 0
    const animate = time => {
      raf = requestAnimationFrame(animate)
      if (time - previousFrame < 40) return
      previousFrame = time
      const seconds = time * 0.001
      seeds.forEach(seed => {
        const { phase, speed } = seed.userData
        seed.position.y = seed.userData.baseY + Math.sin(seconds * speed + phase) * 0.075
        seed.rotation.x = Math.sin(seconds * speed + phase) * 0.22
        seed.rotation.z += 0.0007
      })
      ring.rotation.set(0.82 + Math.sin(seconds * 0.2) * 0.08, seconds * 0.12, 0)
      renderer.render(scene, camera)
    }
    if (!prefersReducedMotion) raf = requestAnimationFrame(animate)

    return () => {
      cancelAnimationFrame(raf)
      resizeObserver.disconnect()
      seedGeometry.dispose()
      seedMaterials.forEach(material => material.dispose())
      ring.geometry.dispose()
      ringMaterial.dispose()
      renderer.dispose()
      renderer.domElement.remove()
    }
  }, [prefersReducedMotion])

  return <div className="spice-scene" ref={hostRef} aria-hidden="true" />
}
