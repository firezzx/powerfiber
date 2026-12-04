/** La palabra POWER (sola o como POWERFIBER, POWERLAN...) va con la tipografía Beyonders en los títulos. */
export const esPower = (palabra: string) => /^POWER[A-Z]*[.,:;!?]*$/.test(palabra)
