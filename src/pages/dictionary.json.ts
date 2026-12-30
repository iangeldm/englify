import type { APIRoute } from "astro"
import { getUnifiedDictionary } from "@/libs/catalog"

/** Diccionario completo como recurso aparte: se descarga solo al buscar. */
export const GET: APIRoute = () =>
  new Response(JSON.stringify(getUnifiedDictionary()), {
    headers: { "Content-Type": "application/json; charset=utf-8" }
  })
