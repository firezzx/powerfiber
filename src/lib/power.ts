/** La palabra POWER (sola o como POWERFIBER, POWERLAN...) va con la tipografía Beyonders en los títulos. */
/**
 * Beyonders tiene las mayúsculas muy altas (1,25 em contra ~0,73 em de la tipografía de texto): a 0,62 em queda apenas
 * más alta que el resto del título y no separa los renglones.
 */
export const CLASE_POWER = 'font-power text-[0.62em] tracking-[0.03em]'

export const esPower = (palabra: string) => /^POWER[A-Z]*[.,:;!?]*$/.test(palabra)
