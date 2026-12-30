/** Mezcla estable: la misma semilla da siempre el mismo orden (servidor y cliente). */
export function stableShuffle<T>(items: readonly T[], seed: string): T[] {
  let state = 2166136261
  for (let i = 0; i < seed.length; i++) {
    state = Math.imul(state ^ seed.charCodeAt(i), 16777619)
  }
  const next = () => {
    state = (state + 0x6d2b79f5) | 0
    let t = Math.imul(state ^ (state >>> 15), 1 | state)
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }

  const result = [...items]
  for (let i = result.length - 1; i > 0; i--) {
    const j = Math.floor(next() * (i + 1))
    const temp = result[i]
    result[i] = result[j]
    result[j] = temp
  }
  // Nunca devolver el orden original si hay forma de evitarlo.
  if (
    result.length > 2 &&
    result.every((item, index) => item === items[index])
  ) {
    result.push(result.shift() as T)
  }
  return result
}
