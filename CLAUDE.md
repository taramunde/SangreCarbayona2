# Sangre Carbayona 2 — normas para Claude

- Responde siempre en español y sin tecnicismos innecesarios.
- La guía del proyecto es `LEEME.md`: consúltala antes de tocar datos.

## Antes de guardar en git o subir

1. Ejecuta `npm run revisar` y mira también si tus cambios afectan a otras
   partes de la web.
2. Si hay fallos, **no los arregles todavía**. Explica cada uno: qué
   sucede, a qué afecta y cuál es la mejor solución (con alternativas si
   las hay). Espera a que Taramunde lo apruebe.
3. Arregla solo lo aprobado y repite la revisión hasta que no quede nada
   grave. Si aparece un fallo nuevo, vuelve al paso 2.
4. Sube con `npm run subir`, nunca con `git push` directo ni con
   `npm run forzar`. No uses `--sin-revisar` salvo que Taramunde lo pida.

Lo único que se corrige sin preguntar es lo que ya hace solo
`npm run subir` (`revisar-partidos --aplicar` y ordenar jugadores).

## Datos

- No inventes ni cambies un dato (goles, minutos, fechas, dorsales…) sin una
  fuente. Si algo no cuadra, avisa.
- En los porteros, `goles` son los goles encajados.
- No edites a mano `fichas/` ni `partidos/`: se generan solas.
