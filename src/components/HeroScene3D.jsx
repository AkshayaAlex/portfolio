import { useEffect, useRef, useState } from 'react'
import * as THREE from 'three'

/**
 * Minimalist Three.js sculptural centerpiece for a warm alabaster / putty canvas.
 * Matte carbon core, brushed pewter architectural lattice, and a single
 * International Vermilion precision orbital ring.
 */
function hasWebGLSupport() {
  if (typeof window === 'undefined') return true
  try {
    const canvas = document.createElement('canvas')
    return Boolean(
      window.WebGLRenderingContext &&
        (canvas.getContext('webgl2') || canvas.getContext('webgl'))
    )
  } catch {
    return false
  }
}

export default function HeroScene3D() {
  const containerRef = useRef(null)
  const [webglSupported] = useState(hasWebGLSupport)

  useEffect(() => {
    if (!webglSupported) return
    const container = containerRef.current
    if (!container) return

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches

    let renderer
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: 'high-performance',
      })
    } catch {
      return
    }

    const getSize = () => ({
      width: Math.max(container.clientWidth, 240),
      height: Math.max(container.clientHeight, 240),
    })

    const { width, height } = getSize()
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2))
    renderer.setSize(width, height)
    renderer.setClearColor(0x000000, 0)
    renderer.toneMapping = THREE.ACESFilmicToneMapping
    renderer.toneMappingExposure = 1.08
    container.appendChild(renderer.domElement)

    const scene = new THREE.Scene()
    const camera = new THREE.PerspectiveCamera(34, width / height, 0.1, 100)
    camera.position.set(0, 0, 7.8)

    // Daylight gallery lighting
    const ambientLight = new THREE.AmbientLight(0xf4f3ef, 1.35)
    scene.add(ambientLight)

    const keyLight = new THREE.DirectionalLight(0xffffff, 2.2)
    keyLight.position.set(5, 7, 6)
    scene.add(keyLight)

    const rimLight = new THREE.DirectionalLight(0xd94e28, 1.2)
    rimLight.position.set(-5, 2, -4)
    scene.add(rimLight)

    const fillLight = new THREE.DirectionalLight(0xd6d3cb, 1.1)
    fillLight.position.set(2, -5, 4)
    scene.add(fillLight)

    const sculpture = new THREE.Group()
    scene.add(sculpture)

    // 1. Matte carbon faceted core
    const coreGeometry = new THREE.IcosahedronGeometry(1.12, 1)
    const coreMaterial = new THREE.MeshStandardMaterial({
      color: 0x1a1a1a,
      metalness: 0.45,
      roughness: 0.42,
      flatShading: true,
    })
    const coreMesh = new THREE.Mesh(coreGeometry, coreMaterial)
    sculpture.add(coreMesh)

    // 2. Subtle carbon edge highlight
    const coreEdgesGeometry = new THREE.EdgesGeometry(coreGeometry)
    const coreEdgesMaterial = new THREE.LineBasicMaterial({
      color: 0x666560,
      transparent: true,
      opacity: 0.45,
    })
    const coreEdges = new THREE.LineSegments(coreEdgesGeometry, coreEdgesMaterial)
    coreEdges.scale.setScalar(1.006)
    coreMesh.add(coreEdges)

    // 3. Outer architectural wireframe lattice
    const cageGeometry = new THREE.IcosahedronGeometry(1.68, 1)
    const cageEdgesGeometry = new THREE.EdgesGeometry(cageGeometry)
    const cageMaterial = new THREE.LineBasicMaterial({
      color: 0x111111,
      transparent: true,
      opacity: 0.2,
    })
    const cageMesh = new THREE.LineSegments(cageEdgesGeometry, cageMaterial)
    sculpture.add(cageMesh)

    // 4. Primary International Vermilion precision ring
    const ring1Geometry = new THREE.TorusGeometry(2.05, 0.015, 16, 128)
    const ring1Material = new THREE.MeshStandardMaterial({
      color: 0xd94e28,
      metalness: 0.25,
      roughness: 0.35,
    })
    const ring1 = new THREE.Mesh(ring1Geometry, ring1Material)
    ring1.rotation.x = Math.PI * 0.36
    ring1.rotation.y = Math.PI * 0.12
    sculpture.add(ring1)

    // 5. Outer carbon orbital ring
    const ring2Geometry = new THREE.TorusGeometry(2.38, 0.01, 12, 144)
    const ring2Material = new THREE.MeshStandardMaterial({
      color: 0x333330,
      metalness: 0.5,
      roughness: 0.35,
      transparent: true,
      opacity: 0.55,
    })
    const ring2 = new THREE.Mesh(ring2Geometry, ring2Material)
    ring2.rotation.x = -Math.PI * 0.28
    ring2.rotation.y = Math.PI * 0.42
    sculpture.add(ring2)

    // 6. Vermilion orbital markers
    const nodeGeometry = new THREE.OctahedronGeometry(0.055, 0)
    const nodeMaterial = new THREE.MeshStandardMaterial({
      color: 0xd94e28,
      metalness: 0.2,
      roughness: 0.3,
    })
    const nodePositions = [
      [2.05, 0, 0],
      [-2.05, 0, 0],
      [0, 2.05, 0],
    ]
    const nodes = nodePositions.map(([x, y, z]) => {
      const node = new THREE.Mesh(nodeGeometry, nodeMaterial)
      node.position.set(x, y, z)
      ring1.add(node)
      return node
    })

    const target = { x: 0, y: 0 }
    const current = { x: 0, y: 0 }

    const onPointerMove = (e) => {
      const rect = container.getBoundingClientRect()
      const nx = ((e.clientX - rect.left) / rect.width) * 2 - 1
      const ny = ((e.clientY - rect.top) / rect.height) * 2 - 1
      target.x = THREE.MathUtils.clamp(nx, -1.4, 1.4)
      target.y = THREE.MathUtils.clamp(ny, -1.4, 1.4)
    }

    window.addEventListener('pointermove', onPointerMove, { passive: true })

    const resizeObserver = new ResizeObserver(() => {
      const next = getSize()
      camera.aspect = next.width / next.height
      camera.updateProjectionMatrix()
      renderer.setSize(next.width, next.height)
    })
    resizeObserver.observe(container)

    const clock = new THREE.Clock()
    let frameId = 0

    const renderFrame = () => {
      const elapsed = clock.getElapsedTime()

      current.x += (target.x - current.x) * 0.045
      current.y += (target.y - current.y) * 0.045

      const motionScale = prefersReducedMotion ? 0 : 1

      sculpture.rotation.y = elapsed * 0.14 * motionScale + current.x * 0.42
      sculpture.rotation.x = current.y * 0.26
      sculpture.position.y = Math.sin(elapsed * 0.65) * 0.08 * motionScale

      coreMesh.rotation.y = -elapsed * 0.18 * motionScale
      coreMesh.rotation.z = elapsed * 0.07 * motionScale

      cageMesh.rotation.y = elapsed * 0.06 * motionScale
      cageMesh.rotation.x = -elapsed * 0.04 * motionScale

      ring1.rotation.z = elapsed * 0.16 * motionScale
      ring2.rotation.z = -elapsed * 0.11 * motionScale

      nodes.forEach((node, idx) => {
        node.rotation.y = elapsed * (0.9 + idx * 0.2) * motionScale
      })

      renderer.render(scene, camera)
    }

    if (prefersReducedMotion) {
      renderFrame()
    } else {
      const animate = () => {
        frameId = window.requestAnimationFrame(animate)
        renderFrame()
      }
      animate()
    }

    return () => {
      window.cancelAnimationFrame(frameId)
      window.removeEventListener('pointermove', onPointerMove)
      resizeObserver.disconnect()

      coreGeometry.dispose()
      coreMaterial.dispose()
      coreEdgesGeometry.dispose()
      coreEdgesMaterial.dispose()
      cageGeometry.dispose()
      cageEdgesGeometry.dispose()
      cageMaterial.dispose()
      ring1Geometry.dispose()
      ring1Material.dispose()
      ring2Geometry.dispose()
      ring2Material.dispose()
      nodeGeometry.dispose()
      nodeMaterial.dispose()
      renderer.dispose()

      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement)
      }
    }
  }, [webglSupported])

  if (!webglSupported) {
    return (
      <div
        aria-hidden="true"
        className="flex h-[260px] sm:h-[300px] w-full items-center justify-center"
      >
        <div className="relative h-32 w-32 rounded-full border border-hairline-strong flex items-center justify-center">
          <div className="h-20 w-20 rotate-45 border border-vermilion/60" />
        </div>
      </div>
    )
  }

  return (
    <div
      ref={containerRef}
      className="relative h-[260px] sm:h-[300px] w-full select-none"
      aria-label="Interactive 3D geometric sculpture that responds subtly to cursor movement"
      role="img"
    />
  )
}
