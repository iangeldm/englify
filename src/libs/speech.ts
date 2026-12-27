export type SpeechAccent = "en-US" | "en-GB"

export interface SpeechState {
  status: "idle" | "loading" | "playing" | "error"
  text: string | null
  accent: SpeechAccent
  rate: number
  errorMessage: string | null
}

let cachedVoices: SpeechSynthesisVoice[] = []
let activeUtterance: SpeechSynthesisUtterance | null = null
let activeAudio: HTMLAudioElement | null = null
let playbackSessionId = 0
let errorClearTimer: number | null = null

let currentState: SpeechState = {
  status: "idle",
  text: null,
  accent: "en-US",
  rate: 1,
  errorMessage: null
}

const listeners = new Set<(state: SpeechState) => void>()

function emitState(next: Partial<SpeechState>): void {
  currentState = { ...currentState, ...next }
  listeners.forEach((fn) => fn(currentState))
}

export function getSpeechState(): SpeechState {
  return currentState
}

export function subscribeSpeechState(
  cb: (state: SpeechState) => void
): () => void {
  listeners.add(cb)
  cb(currentState)
  return () => {
    listeners.delete(cb)
  }
}

const SPANISH_OR_NON_EN_NAME =
  /spanish|español|helena|sabina|pablo|laura|raul|dalia|jorge|elena|tomas|paloma|monica|diego|paulina|carlos|juan|soledad|carmen|francais|french|german|deutsch|italian|portuguese/i

const HIGH_QUALITY_EN_PATTERNS: Record<SpeechAccent, RegExp[]> = {
  "en-US": [
    /google us english/i,
    /microsoft aria/i,
    /microsoft guy/i,
    /microsoft jenny/i,
    /samantha/i,
    /alex/i,
    /natural/i,
    /neural/i,
    /google/i
  ],
  "en-GB": [
    /google uk english/i,
    /microsoft sonia/i,
    /microsoft ryan/i,
    /daniel/i,
    /serena/i,
    /natural/i,
    /neural/i,
    /google/i
  ]
}

function normalizeLang(lang: string): string {
  return lang.replace(/_/g, "-").trim().toLowerCase()
}

function isStrictEnglishVoice(voice: SpeechSynthesisVoice): boolean {
  const lang = normalizeLang(voice.lang)
  if (!(lang === "en" || lang.startsWith("en-"))) return false
  if (SPANISH_OR_NON_EN_NAME.test(voice.name)) return false
  return true
}

function refreshVoices(): SpeechSynthesisVoice[] {
  if (typeof window === "undefined" || !("speechSynthesis" in window)) {
    return []
  }
  const voices = window.speechSynthesis.getVoices()
  if (voices.length > 0) {
    cachedVoices = voices
  }
  return cachedVoices
}

if (typeof window !== "undefined" && "speechSynthesis" in window) {
  refreshVoices()
  window.speechSynthesis.addEventListener("voiceschanged", () => {
    refreshVoices()
  })
}

export function isSpeechSupported(): boolean {
  return typeof window !== "undefined"
}

export function getEnglishVoices(): SpeechSynthesisVoice[] {
  return refreshVoices().filter(isStrictEnglishVoice)
}

export function pickBestEnglishVoice(
  accent: SpeechAccent
): SpeechSynthesisVoice | null {
  const pool = getEnglishVoices()
  if (pool.length === 0) return null

  const target = normalizeLang(accent)
  const patterns = HIGH_QUALITY_EN_PATTERNS[accent]

  let best: SpeechSynthesisVoice | null = null
  let bestScore = -Infinity

  for (const voice of pool) {
    const lang = normalizeLang(voice.lang)
    let score = lang === target ? 100 : 40
    for (let i = 0; i < patterns.length; i++) {
      if (patterns[i].test(voice.name)) {
        score += 60 - i * 3
        break
      }
    }
    if (score > bestScore) {
      bestScore = score
      best = voice
    }
  }
  return best
}

export function getSpeechEngineLabel(accent: SpeechAccent): string {
  return accent === "en-GB"
    ? "Inglés Nativo UK (en-GB)"
    : "Inglés Nativo US (en-US)"
}

function splitIntoChunks(text: string, maxLen = 175): string[] {
  const normalized = text.replace(/\s+/g, " ").trim()
  if (normalized.length <= maxLen) return [normalized]

  const sentences = normalized.split(/(?<=[.!?—;:])\s+/)
  const chunks: string[] = []
  let buffer = ""

  for (const part of sentences) {
    if ((buffer + " " + part).trim().length <= maxLen) {
      buffer = (buffer + " " + part).trim()
    } else {
      if (buffer) chunks.push(buffer)
      if (part.length <= maxLen) {
        buffer = part
      } else {
        const words = part.split(" ")
        let sub = ""
        for (const w of words) {
          if ((sub + " " + w).trim().length <= maxLen) {
            sub = (sub + " " + w).trim()
          } else {
            if (sub) chunks.push(sub)
            sub = w
          }
        }
        buffer = sub
      }
    }
  }
  if (buffer) chunks.push(buffer)
  return chunks
}

function googleTtsUrl(chunk: string, accent: SpeechAccent): string {
  const lang = accent === "en-GB" ? "en-GB" : "en-US"
  return `https://translate.googleapis.com/translate_tts?client=gtx&ie=UTF-8&tl=${lang}&q=${encodeURIComponent(chunk)}`
}

function emitPlaybackError(sessionId: number, accent: SpeechAccent): void {
  if (sessionId !== playbackSessionId) return
  if (errorClearTimer !== null) window.clearTimeout(errorClearTimer)
  emitState({
    status: "error",
    text: null,
    accent,
    errorMessage:
      "No se pudo reproducir audio en inglés. Revisa tu conexión o instala una voz en-US / en-GB en tu sistema."
  })
  errorClearTimer = window.setTimeout(() => {
    if (currentState.status === "error") {
      emitState({ status: "idle", errorMessage: null })
    }
  }, 5500)
}

function speakOfflineEnglishVoice(
  text: string,
  accent: SpeechAccent,
  rate: number,
  sessionId: number
): void {
  if (typeof window === "undefined" || !("speechSynthesis" in window)) {
    emitPlaybackError(sessionId, accent)
    return
  }
  const voice = pickBestEnglishVoice(accent)
  // Solo usar síntesis local si hay una voz verificada en inglés (nunca en español).
  if (!voice) {
    emitPlaybackError(sessionId, accent)
    return
  }

  const synth = window.speechSynthesis
  const wasActive = synth.speaking || synth.pending

  const dispatch = () => {
    if (sessionId !== playbackSessionId) return
    const utterance = new SpeechSynthesisUtterance(text)
    utterance.voice = voice
    utterance.lang = voice.lang
    utterance.rate = rate
    utterance.pitch = 1
    activeUtterance = utterance
    utterance.onstart = () => {
      if (sessionId === playbackSessionId) {
        emitState({ status: "playing", text, accent, rate, errorMessage: null })
      }
    }
    utterance.onend = () => {
      if (activeUtterance === utterance) activeUtterance = null
      if (sessionId === playbackSessionId) {
        emitState({ status: "idle", text: null, errorMessage: null })
      }
    }
    utterance.onerror = () => {
      if (activeUtterance === utterance) activeUtterance = null
      emitPlaybackError(sessionId, accent)
    }
    synth.speak(utterance)
  }

  if (wasActive) {
    synth.cancel()
    window.setTimeout(dispatch, 60)
  } else {
    dispatch()
  }
}

export function stopSpeaking(): void {
  playbackSessionId += 1
  if (errorClearTimer !== null) {
    window.clearTimeout(errorClearTimer)
    errorClearTimer = null
  }
  if (activeAudio) {
    try {
      activeAudio.onplaying = null
      activeAudio.onended = null
      activeAudio.onerror = null
      activeAudio.pause()
      activeAudio.currentTime = 0
    } catch {
      // ignore
    }
    activeAudio = null
  }
  if (typeof window !== "undefined" && "speechSynthesis" in window) {
    try {
      const synth = window.speechSynthesis
      if (synth.speaking || synth.pending) {
        synth.cancel()
      }
    } catch {
      // ignore
    }
  }
  activeUtterance = null
  emitState({ status: "idle", text: null, errorMessage: null })
}

export function speakEnglish(
  text: string,
  options?: { accent?: SpeechAccent; rate?: number }
): void {
  const cleanText = text.trim()
  if (!isSpeechSupported() || !cleanText) return

  const accent = options?.accent ?? "en-US"
  const rate = options?.rate ?? 1

  // Si el usuario vuelve a pulsar la misma frase mientras suena, la detiene.
  if (
    (currentState.status === "playing" || currentState.status === "loading") &&
    currentState.text === cleanText &&
    currentState.rate === rate
  ) {
    stopSpeaking()
    return
  }

  stopSpeaking()
  const sessionId = playbackSessionId
  const chunks = splitIntoChunks(cleanText, 175)

  emitState({
    status: "loading",
    text: cleanText,
    accent,
    rate,
    errorMessage: null
  })

  const playChunkAt = (idx: number) => {
    if (sessionId !== playbackSessionId) return
    if (idx >= chunks.length) {
      emitState({ status: "idle", text: null, errorMessage: null })
      return
    }

    const url = googleTtsUrl(chunks[idx], accent)
    const audio = new Audio(url)
    audio.playbackRate = Math.min(Math.max(rate, 0.5), 1.5)
    activeAudio = audio

    audio.onplaying = () => {
      if (sessionId === playbackSessionId) {
        emitState({
          status: "playing",
          text: cleanText,
          accent,
          rate,
          errorMessage: null
        })
      }
    }

    audio.onended = () => {
      if (activeAudio === audio) activeAudio = null
      playChunkAt(idx + 1)
    }

    audio.onerror = () => {
      if (activeAudio === audio) activeAudio = null
      if (sessionId === playbackSessionId && idx === 0) {
        speakOfflineEnglishVoice(cleanText, accent, rate, sessionId)
      } else if (sessionId === playbackSessionId) {
        emitState({ status: "idle", text: null, errorMessage: null })
      }
    }

    audio.play().catch(() => {
      if (activeAudio === audio) activeAudio = null
      if (sessionId === playbackSessionId && idx === 0) {
        speakOfflineEnglishVoice(cleanText, accent, rate, sessionId)
      }
    })
  }

  playChunkAt(0)
}
