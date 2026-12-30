export interface DictationWord {
  text: string
  ok: boolean
}

export interface DictationResult {
  words: DictationWord[]
  perfect: boolean
}

function normalize(word: string): string {
  return word
    .toLowerCase()
    .replace(/[’‘`´]/g, "'")
    .replace(/[^a-z0-9']/g, "")
}

function toWords(sentence: string): string[] {
  return sentence.split(/\s+/).filter((w) => normalize(w) !== "")
}

/**
 * Compara lo escrito con la frase original alineando palabras (subsecuencia
 * común más larga), para que una palabra omitida no marque mal las siguientes.
 */
export function compareDictation(
  target: string,
  typed: string
): DictationResult {
  const expected = toWords(target)
  const a = expected.map(normalize)
  const b = toWords(typed).map(normalize)

  const table = Array.from({ length: a.length + 1 }, () =>
    new Array<number>(b.length + 1).fill(0)
  )
  for (let i = a.length - 1; i >= 0; i--) {
    for (let j = b.length - 1; j >= 0; j--) {
      table[i][j] =
        a[i] === b[j]
          ? table[i + 1][j + 1] + 1
          : Math.max(table[i + 1][j], table[i][j + 1])
    }
  }

  const ok = new Array<boolean>(a.length).fill(false)
  let i = 0
  let j = 0
  while (i < a.length && j < b.length) {
    if (a[i] === b[j]) {
      ok[i] = true
      i++
      j++
    } else if (table[i + 1][j] >= table[i][j + 1]) {
      i++
    } else {
      j++
    }
  }

  return {
    words: expected.map((text, idx) => ({ text, ok: ok[idx] })),
    perfect: a.length === b.length && ok.every(Boolean)
  }
}
