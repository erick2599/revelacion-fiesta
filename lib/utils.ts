/** Une clases condicionales sin dependencias externas. */
export function cn(...clases: Array<string | false | null | undefined>): string {
  return clases.filter(Boolean).join(' ');
}

/**
 * Normaliza nombres y apellidos:
 *  - elimina espacios al inicio/final y colapsa espacios repetidos,
 *  - pasa todo a minúsculas y capitaliza la primera letra de cada palabra.
 *
 * Ejemplos: "  jUAN   carlos " → "Juan Carlos", "maría-josé" → "María-José".
 */
export function capitalizarNombre(valor: string): string {
  return valor
    .trim()
    .replace(/\s+/g, ' ')
    .toLocaleLowerCase('es')
    .replace(/(^|[\s-])(\p{L})/gu, (_coincidencia, separador: string, letra: string) => {
      return `${separador}${letra.toLocaleUpperCase('es')}`;
    });
}

/** Nombre completo normalizado. */
export function nombreCompleto(nombre: string, apellido: string): string {
  return `${capitalizarNombre(nombre)} ${capitalizarNombre(apellido)}`.trim();
}
