# Íconos animados

Íconos de [lucide-animated](https://lucide-animated.com) (Lucide + Motion), copiados del repositorio oficial
`pqoqubbw/icons` (carpeta `icons/`), como hace su instalador `npx shadcn add https://lucide-animated.com/r/<nombre>`.

**Regla del proyecto: todos los íconos del sitio son íconos animados de Lucide.**

Para agregar uno:

1. Buscar el nombre en https://lucide-animated.com.
2. Copiar `https://raw.githubusercontent.com/pqoqubbw/icons/main/icons/<nombre>.tsx` a esta carpeta.
3. Registrarlo en `src/components/Icono.tsx` y usarlo con `<Icono nombre="..." />`.

No se editan estos archivos: así se pueden actualizar copiándolos de nuevo.
