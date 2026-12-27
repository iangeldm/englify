import gsap from "gsap"
import { Box, CheckCircle2, RotateCw, Volume2, XCircle } from "lucide-preact"
import { useEffect, useMemo, useRef, useState } from "preact/hooks"
import * as THREE from "three"
import { THEME_CHANGE_EVENT } from "@/components/dashboard/TopbarControls"
import { type SpeechAccent, speakEnglish } from "@/libs/speech"
import { loadProgress, subscribeProgress } from "@/libs/storage"

interface SpatialItem {
  key: string
  label: string
  category: "preposition" | "particle"
  pos: [number, number, number]
  startPos?: [number, number, number]
  rule: string
  example: string
  exampleEs: string
}

const SPATIAL_ITEMS: SpatialItem[] = [
  {
    key: "in",
    label: "IN",
    category: "preposition",
    pos: [0, 0, 0],
    rule: "Volumen 3D / interior cerrado (habitación, caja, carro, ciudad, mes, año).",
    example: "The keys are in the box / I'm in the car.",
    exampleEs: "Las llaves están dentro de la caja / Estoy en el carro."
  },
  {
    key: "on",
    label: "ON",
    category: "preposition",
    pos: [0, 1.05, 0],
    rule: "Contacto directo sobre una superficie 2D (mesa, pared, pantalla, bus, día exacto).",
    example: "Your laptop is on the desk / I'm on the bus.",
    exampleEs: "Tu portátil está sobre el escritorio / Voy en el bus."
  },
  {
    key: "at",
    label: "AT",
    category: "preposition",
    pos: [0.95, -0.7, 0.95],
    rule: "Punto exacto / coordenada 0D (entrada, esquina, hora exacta de reloj).",
    example: "Meet me at the corner at 7:00 PM.",
    exampleEs: "Encuéntrame en la esquina a las 7:00 PM."
  },
  {
    key: "into",
    label: "INTO",
    category: "preposition",
    startPos: [-2.1, 0.2, 0.6],
    pos: [0, 0, 0],
    rule: "Movimiento cruzando el límite desde afuera hacia adentro del volumen.",
    example: "She walked into the room with her coffee.",
    exampleEs: "Ella entró a la habitación con su café."
  },
  {
    key: "onto",
    label: "ONTO",
    category: "preposition",
    startPos: [-1.8, 1.9, 0],
    pos: [0, 1.05, 0],
    rule: "Movimiento aterrizando sobre una superficie superior.",
    example: "The cat jumped onto the table.",
    exampleEs: "El gato saltó sobre la mesa."
  },
  {
    key: "out-of",
    label: "OUT OF",
    category: "preposition",
    startPos: [0, 0, 0],
    pos: [2.1, 0.2, 0.5],
    rule: "Movimiento saliendo desde el interior hacia afuera (o agotamiento: run out of).",
    example: "He stepped out of the taxi.",
    exampleEs: "Él salió del taxi."
  },
  {
    key: "over",
    label: "OVER",
    category: "preposition",
    startPos: [-1.8, 1.2, 0],
    pos: [1.8, 1.5, 0],
    rule: "Por encima sin tocar (arco superior) o superando un obstáculo (get over).",
    example: "The plane flew over the mountains.",
    exampleEs: "El avión voló por encima de las montañas."
  },
  {
    key: "under",
    label: "UNDER",
    category: "preposition",
    pos: [0, -1.25, 0],
    rule: "Directamente debajo cubierto por el objeto superior.",
    example: "Your notebook is under the chair.",
    exampleEs: "Tu cuaderno está debajo de la silla."
  },
  {
    key: "through",
    label: "THROUGH",
    category: "preposition",
    startPos: [-2.2, 0, 0],
    pos: [2.2, 0, 0],
    rule: "Atravesando el interior de un extremo al otro (túnel, proceso, etapa difícil).",
    example: "Let's go through these exercises together.",
    exampleEs: "Revisemos estos ejercicios de principio a fin."
  },
  {
    key: "up",
    label: "UP",
    category: "particle",
    startPos: [0, -0.7, 0],
    pos: [0, 1.75, 0],
    rule: "Elevar, aparecer o completar al 100% (pick up, wake up, wrap up, give up).",
    example: "Pick it up and don't give up!",
    exampleEs: "¡Recógelo y no te rindas!"
  },
  {
    key: "down",
    label: "DOWN",
    category: "particle",
    startPos: [0, 1.6, 0],
    pos: [0, -1.15, 0],
    rule: "Reducir intensidad, anotar en papel o colapsar (calm down, write down, break down).",
    example: "Slow down and write it down.",
    exampleEs: "Ve más despacio y anótalo."
  },
  {
    key: "off",
    label: "OFF",
    category: "particle",
    startPos: [0, 1.05, 0],
    pos: [1.9, 1.75, -0.4],
    rule: "Despegarse de una superficie, apagar o cancelar (take off, turn off, call off, put off).",
    example: "The plane took off after they turned off the lights.",
    exampleEs: "El avión despegó después de que apagaron las luces."
  },
  {
    key: "on-p",
    label: "ON (partícula)",
    category: "particle",
    startPos: [-1.4, 1.05, 0],
    pos: [1.2, 1.05, 0],
    rule: "Contacto activo, encender o continuar sin detenerse (put on, turn on, carry on, move on).",
    example: "Put on your headphones and carry on studying.",
    exampleEs: "Ponte los auriculares y sigue estudiando."
  },
  {
    key: "in-p",
    label: "IN (partícula)",
    category: "particle",
    startPos: [-2.0, 0, 0],
    pos: [0, 0, 0],
    rule: "Entrar en un espacio/sistema, rellenar o asimilar (check in, fill in, sink in, give in).",
    example: "Give the new pattern a day to sink in.",
    exampleEs: "Dale un día al nuevo patrón para que se asimile."
  },
  {
    key: "out-p",
    label: "OUT (partícula)",
    category: "particle",
    startPos: [0, 0, 0],
    pos: [2.1, 0.3, 0.4],
    rule: "Sacar a la luz / resolver o agotar hasta cero (figure out, find out, work out, run out of).",
    example: "I finally figured it out!",
    exampleEs: "¡Por fin lo descifré!"
  },
  {
    key: "back",
    label: "BACK",
    category: "particle",
    startPos: [1.9, 0.1, 0],
    pos: [-1.5, 0.1, 0],
    rule: "Retorno al origen, responder o contener (get back, look back, hold back).",
    example: "I'll check and get back to you tonight.",
    exampleEs: "Reviso y te respondo esta noche."
  },
  {
    key: "away",
    label: "AWAY",
    category: "particle",
    startPos: [0.3, 0.3, 0],
    pos: [2.35, 1.1, -1.2],
    rule: "Alejarse a distancia o retirar de la vista (put away, give away, get away with).",
    example: "Put away your phone while practicing.",
    exampleEs: "Guarda tu teléfono mientras practicas."
  }
]

interface Props {
  initialMode?: "preposition" | "particle"
  compact?: boolean
  startInQuiz?: boolean
}

export default function SpatialSandbox3D({
  initialMode = "preposition",
  compact = false,
  startInQuiz = false
}: Props) {
  const [mode, setMode] = useState<"preposition" | "particle">(initialMode)
  const [quizMode, setQuizMode] = useState(startInQuiz)
  const [activeKey, setActiveKey] = useState<string>(() => {
    const initialPool = SPATIAL_ITEMS.filter((i) => i.category === initialMode)
    if (startInQuiz && initialPool.length > 0) {
      return initialPool[Math.floor(Math.random() * initialPool.length)].key
    }
    return initialMode === "particle" ? "up" : "in"
  })
  const [quizGuess, setQuizGuess] = useState<string | null>(null)
  const [quizScore, setQuizScore] = useState(0)
  const [quizAttempts, setQuizAttempts] = useState(0)
  const [webglError, setWebglError] = useState(false)
  const [accent, setAccent] = useState<SpeechAccent>("en-US")
  const [themeKey, setThemeKey] = useState(0)

  const mountRef = useRef<HTMLDivElement>(null)
  const sphereRef = useRef<THREE.Mesh | null>(null)
  const trailRef = useRef<THREE.Line | null>(null)
  const targetRotYRef = useRef(0.35)

  const items = useMemo(
    () => SPATIAL_ITEMS.filter((i) => i.category === mode),
    [mode]
  )

  const activeItem = items.find((i) => i.key === activeKey) ?? items[0]

  useEffect(() => {
    setAccent(loadProgress().preferences.accent)
    const unsub = subscribeProgress((p) => setAccent(p.preferences.accent))
    const onTheme = () => setThemeKey((k) => k + 1)
    window.addEventListener(THEME_CHANGE_EVENT, onTheme)
    return () => {
      unsub()
      window.removeEventListener(THEME_CHANGE_EVENT, onTheme)
    }
  }, [])

  useEffect(() => {
    if (!items.some((i) => i.key === activeKey)) {
      setActiveKey(items[0].key)
      setQuizGuess(null)
    }
  }, [mode, items, activeKey])

  // Escena 3D sincronizada con el tema actual (oscuro carbón / papel claro)
  useEffect(() => {
    const container = mountRef.current
    if (!container) return

    let renderer: THREE.WebGLRenderer
    try {
      renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true })
    } catch {
      setWebglError(true)
      return
    }

    const scene = new THREE.Scene()
    const camera = new THREE.PerspectiveCamera(
      42,
      container.clientWidth / Math.max(container.clientHeight, 1),
      0.1,
      100
    )
    camera.position.set(3.6, 2.6, 4.3)
    camera.lookAt(0, 0, 0)

    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
    renderer.setSize(container.clientWidth, container.clientHeight)
    container.innerHTML = ""
    container.appendChild(renderer.domElement)

    const isLight =
      document.documentElement.getAttribute("data-theme") === "light"

    const cubeGeo = new THREE.BoxGeometry(1.6, 1.6, 1.6)
    const cubeMat = new THREE.MeshStandardMaterial({
      color: isLight ? 0x34343f : 0xf2f2f7,
      transparent: true,
      opacity: isLight ? 0.08 : 0.07,
      roughness: 0.4
    })
    const cube = new THREE.Mesh(cubeGeo, cubeMat)
    scene.add(cube)

    const edgesGeo = new THREE.EdgesGeometry(cubeGeo)
    const edgesMat = new THREE.LineBasicMaterial({
      color: isLight ? 0x555566 : 0x858598,
      transparent: true,
      opacity: 0.72
    })
    const wireframe = new THREE.LineSegments(edgesGeo, edgesMat)
    scene.add(wireframe)

    const grid = new THREE.GridHelper(
      6,
      12,
      isLight ? 0xc9c9d6 : 0x3b3b49,
      isLight ? 0xe0e0e9 : 0x2a2a35
    )
    grid.position.y = -1.55
    scene.add(grid)

    const sphereGeo = new THREE.SphereGeometry(0.28, 32, 32)
    const sphereMat = new THREE.MeshStandardMaterial({
      color: isLight ? 0x5b3fd1 : 0xb49cff,
      emissive: isLight ? 0x3d27a3 : 0x6d4aff,
      emissiveIntensity: isLight ? 0.25 : 0.38,
      roughness: 0.25,
      metalness: 0.1
    })
    const sphere = new THREE.Mesh(sphereGeo, sphereMat)
    scene.add(sphere)
    sphereRef.current = sphere

    const lineGeo = new THREE.BufferGeometry().setFromPoints([
      new THREE.Vector3(0, 0, 0),
      new THREE.Vector3(0, 0, 0)
    ])
    const lineMat = new THREE.LineDashedMaterial({
      color: isLight ? 0x5b3fd1 : 0xb49cff,
      dashSize: 0.14,
      gapSize: 0.08
    })
    const trail = new THREE.Line(lineGeo, lineMat)
    scene.add(trail)
    trailRef.current = trail

    const ambient = new THREE.AmbientLight(0xffffff, 0.85)
    scene.add(ambient)
    const dir = new THREE.DirectionalLight(0xffffff, 1.1)
    dir.position.set(5, 8, 5)
    scene.add(dir)

    let dragging = false
    let prevX = 0
    let currentRotY = targetRotYRef.current

    const onPointerDown = (e: PointerEvent) => {
      dragging = true
      prevX = e.clientX
    }
    const onPointerMove = (e: PointerEvent) => {
      if (!dragging) return
      const dx = e.clientX - prevX
      prevX = e.clientX
      targetRotYRef.current += dx * 0.01
    }
    const onPointerUp = () => {
      dragging = false
    }

    renderer.domElement.addEventListener("pointerdown", onPointerDown)
    window.addEventListener("pointermove", onPointerMove)
    window.addEventListener("pointerup", onPointerUp)

    const resizeObs = new ResizeObserver(() => {
      if (!container) return
      const w = container.clientWidth
      const h = Math.max(container.clientHeight, 1)
      camera.aspect = w / h
      camera.updateProjectionMatrix()
      renderer.setSize(w, h)
    })
    resizeObs.observe(container)

    let visible = true
    const intObs = new IntersectionObserver((entries) => {
      visible = entries[0]?.isIntersecting ?? true
    })
    intObs.observe(container)

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches

    let rafId = 0
    const tick = () => {
      rafId = requestAnimationFrame(tick)
      if (!visible) return
      if (!dragging && !reducedMotion) {
        targetRotYRef.current += 0.0022
      }
      currentRotY += (targetRotYRef.current - currentRotY) * 0.08
      scene.rotation.y = currentRotY
      renderer.render(scene, camera)
    }
    tick()

    return () => {
      cancelAnimationFrame(rafId)
      resizeObs.disconnect()
      intObs.disconnect()
      renderer.domElement.removeEventListener("pointerdown", onPointerDown)
      window.removeEventListener("pointermove", onPointerMove)
      window.removeEventListener("pointerup", onPointerUp)
      cubeGeo.dispose()
      cubeMat.dispose()
      edgesGeo.dispose()
      edgesMat.dispose()
      grid.geometry.dispose()
      if (Array.isArray(grid.material)) {
        grid.material.forEach((m) => m.dispose())
      } else {
        grid.material.dispose()
      }
      sphereGeo.dispose()
      sphereMat.dispose()
      lineGeo.dispose()
      lineMat.dispose()
      renderer.dispose()
    }
  }, [themeKey])

  useEffect(() => {
    const sphere = sphereRef.current
    const trail = trailRef.current
    if (!sphere || !trail || !activeItem) return

    gsap.killTweensOf(sphere.position)
    const [tx, ty, tz] = activeItem.pos
    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches

    if (activeItem.startPos) {
      const [sx, sy, sz] = activeItem.startPos
      trail.geometry.setFromPoints([
        new THREE.Vector3(sx, sy, sz),
        new THREE.Vector3(tx, ty, tz)
      ])
      trail.computeLineDistances()
      trail.visible = true

      if (reducedMotion) {
        sphere.position.set(tx, ty, tz)
      } else {
        sphere.position.set(sx, sy, sz)
        gsap.to(sphere.position, {
          x: tx,
          y: ty,
          z: tz,
          duration: 1.1,
          ease: "power2.inOut",
          repeat: -1,
          repeatDelay: 0.7
        })
      }
    } else {
      trail.visible = false
      if (reducedMotion) {
        sphere.position.set(tx, ty, tz)
      } else {
        gsap.to(sphere.position, {
          x: tx,
          y: ty,
          z: tz,
          duration: 0.55,
          ease: "power3.out"
        })
      }
    }

    return () => {
      gsap.killTweensOf(sphere.position)
    }
  }, [activeItem, themeKey])

  const startNextQuiz = () => {
    const pool = items.filter((i) => i.key !== activeKey)
    const next = pool[Math.floor(Math.random() * pool.length)] ?? items[0]
    setActiveKey(next.key)
    setQuizGuess(null)
  }

  const handleOptionClick = (key: string) => {
    if (quizMode) {
      if (quizGuess !== null) return
      setQuizGuess(key)
      setQuizAttempts((a) => a + 1)
      if (key === activeItem.key) {
        setQuizScore((s) => s + 1)
      }
    } else {
      setActiveKey(key)
    }
  }

  const prepositionGroups = useMemo(() => {
    if (mode !== "preposition") return null
    return [
      {
        label: "Posición fija",
        list: items.filter((i) => !i.startPos)
      },
      {
        label: "Movimiento y trayectoria",
        list: items.filter((i) => Boolean(i.startPos))
      }
    ]
  }, [mode, items])

  const renderChip = (item: SpatialItem) => {
    const isSelected = quizMode
      ? quizGuess === item.key
      : activeItem.key === item.key
    const isRight = quizMode && quizGuess && item.key === activeItem.key
    const isWrong =
      quizMode && quizGuess === item.key && item.key !== activeItem.key
    let cls = "chip font-mono text-xs"
    if (isRight) {
      cls = "chip callout-ok font-mono text-xs text-ok font-semibold"
    } else if (isWrong) {
      cls = "chip callout-err font-mono text-xs text-err"
    } else if (isSelected) {
      cls = "chip chip-active font-mono text-xs"
    }

    return (
      <button
        key={item.key}
        type="button"
        disabled={quizMode && quizGuess !== null}
        aria-pressed={isSelected}
        onClick={() => handleOptionClick(item.key)}
        class={`${cls} disabled:opacity-75`}
      >
        {item.label}
      </button>
    )
  }

  return (
    <section class="panel-xl overflow-hidden">
      <div class="panel-chrome flex-wrap">
        <span class="panel-chrome-title">
          <Box class="h-4 w-4 text-info" />
          Laboratorio Espacial 3D
          {quizMode && quizAttempts > 0 && (
            <span class="ml-2 font-mono text-xs text-ok">
              {quizScore}/{quizAttempts} aciertos
            </span>
          )}
        </span>

        <div class="flex flex-wrap items-center gap-1.5">
          <button
            type="button"
            aria-pressed={mode === "preposition"}
            onClick={() => {
              setMode("preposition")
              setQuizGuess(null)
            }}
            class={`chip text-xs ${mode === "preposition" ? "chip-active" : ""}`}
          >
            Preposiciones
          </button>
          <button
            type="button"
            aria-pressed={mode === "particle"}
            onClick={() => {
              setMode("particle")
              setQuizGuess(null)
            }}
            class={`chip text-xs ${mode === "particle" ? "chip-active" : ""}`}
          >
            Partículas
          </button>
          <button
            type="button"
            aria-pressed={quizMode}
            onClick={() => {
              const nextQuiz = !quizMode
              setQuizMode(nextQuiz)
              setQuizGuess(null)
              if (nextQuiz) {
                setQuizScore(0)
                setQuizAttempts(0)
                startNextQuiz()
              }
            }}
            class={`btn btn-sm ${quizMode ? "btn-primary" : "btn-outline"}`}
          >
            {quizMode ? "Salir del Quiz 3D" : "Probar Quiz 3D"}
          </button>
        </div>
      </div>

      <div class="grid gap-5 p-5 lg:grid-cols-12">
        <div class="relative overflow-hidden rounded-lg border border-line bg-code lg:col-span-7">
          {webglError ? (
            <div class="flex h-64 flex-col items-center justify-center p-6 text-center text-xs text-muted">
              <p class="font-semibold text-strong">
                Vista 3D no disponible en este navegador
              </p>
              <p class="mt-1">
                Usa los botones de la derecha para estudiar la regla espacial y
                escuchar los ejemplos.
              </p>
            </div>
          ) : (
            <div
              ref={mountRef}
              role="img"
              aria-label={
                quizMode && !quizGuess
                  ? "Escena 3D interactiva mostrando una trayectoria o posición respecto a un cubo de referencia"
                  : `Visualización 3D de ${activeItem.label}: ${activeItem.rule}`
              }
              style={{ touchAction: "none" }}
              class={`${compact ? "h-64" : "h-80"} w-full cursor-grab active:cursor-grabbing`}
            />
          )}

          <div class="flex flex-wrap items-center justify-between gap-2 border-t border-line-soft bg-panel px-3 py-2 text-[11px] text-faint">
            <span class="font-mono">
              Arrastra o usa los controles para girar la escena
            </span>
            <div class="flex items-center gap-1">
              <button
                type="button"
                onClick={() => {
                  targetRotYRef.current -= 0.55
                }}
                aria-label="Girar vista 3D a la izquierda"
                class="btn btn-ghost btn-sm h-7 px-2 text-xs"
              >
                ↺ Izq
              </button>
              <button
                type="button"
                onClick={() => {
                  targetRotYRef.current = 0.35
                }}
                aria-label="Centrar vista 3D"
                class="btn btn-ghost btn-sm h-7 px-2 text-xs"
              >
                Centrar
              </button>
              <button
                type="button"
                onClick={() => {
                  targetRotYRef.current += 0.55
                }}
                aria-label="Girar vista 3D a la derecha"
                class="btn btn-ghost btn-sm h-7 px-2 text-xs"
              >
                Der ↻
              </button>
            </div>
          </div>
        </div>

        <div class="flex flex-col justify-between gap-4 lg:col-span-5">
          <div class="space-y-3">
            <p class="text-xs font-medium text-muted">
              {quizMode
                ? "¿Qué preposición o partícula representa el movimiento 3D?"
                : "Selecciona para animar en 3D:"}
            </p>
            {prepositionGroups ? (
              <div class="space-y-3">
                {prepositionGroups.map((g) => (
                  <div key={g.label}>
                    <p class="mb-1.5 text-[11px] font-medium text-faint">
                      {g.label}
                    </p>
                    <div class="flex flex-wrap gap-1.5">
                      {g.list.map(renderChip)}
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div class="flex flex-wrap gap-1.5">{items.map(renderChip)}</div>
            )}
          </div>

          {(!quizMode || quizGuess) && (
            <div
              role="status"
              aria-live="polite"
              class="rounded-lg border border-line bg-bg p-4"
            >
              <div class="flex items-center justify-between gap-2">
                <div class="flex items-center gap-2">
                  {quizMode &&
                    quizGuess &&
                    (quizGuess === activeItem.key ? (
                      <CheckCircle2 class="h-4 w-4 text-ok" />
                    ) : (
                      <XCircle class="h-4 w-4 text-err" />
                    ))}
                  <span class="font-mono text-base font-semibold text-accent">
                    {activeItem.label}
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => speakEnglish(activeItem.example, { accent })}
                  aria-label={`Escuchar ejemplo de ${activeItem.label}`}
                  class="btn-icon"
                >
                  <Volume2 class="h-3.5 w-3.5 text-accent" />
                </button>
              </div>
              <p class="mt-2 text-[0.84rem] leading-relaxed text-muted">
                {activeItem.rule}
              </p>
              <p class="mt-3 text-[0.875rem] font-semibold text-strong">
                {activeItem.example}
              </p>
              <p class="mt-0.5 text-xs text-muted">{activeItem.exampleEs}</p>
              {quizMode && (
                <button
                  type="button"
                  onClick={startNextQuiz}
                  class="btn btn-primary btn-sm mt-4"
                >
                  <RotateCw class="h-3.5 w-3.5" />
                  Siguiente reto 3D
                </button>
              )}
            </div>
          )}
        </div>
      </div>
    </section>
  )
}
