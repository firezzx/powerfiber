/** La palabra POWER (sola o como POWERFIBER, POWERLAN...) va con la tipografía Beyonders en los títulos. */
/**
 * Beyonders tiene las mayúsculas muy altas (1,25 em contra ~0,73 em de la tipografía de texto): a 0,62 em queda apenas
 * más alta que el resto del título y no separa los renglones. El interlineado de 1,45 hace que la caja de la palabra
 * cubra las letras enteras; si no, el degradé (que se pinta solo dentro de la caja) las recorta arriba y abajo.
 */
export const CLASE_POWER = 'font-power text-[0.62em] leading-[1.45] tracking-[0.03em]'

export const esPower = (palabra: string) => /^POWER[A-Z]*[.,:;!?]*$/.test(palabra)
