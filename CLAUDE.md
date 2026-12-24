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

## Cómo revisar el código

Al revisar código, porque Taramunde lo pida o antes de subir cambios, busca
por este orden:

1. Errores reales y casos límite: datos vacíos, cargas que fallan, `codigo`
   que no existe, jugadores distintos con el mismo apodo.
2. Datos que no coinciden entre archivos, páginas sin regenerar y enlaces
   rotos.
3. Seguridad: textos metidos con `innerHTML` sin limpiar y claves o datos
   privados a la vista.
4. Textos sin traducir en `i18n.js`.
5. Velocidad, vista en móvil y accesibilidad.

De cada fallo indica la gravedad (alta, media o baja), el archivo y la
línea, y ordénalos de más a menos grave. Omite los apartados sin fallos y no
comentes el estilo salvo que dificulte el mantenimiento. Distingue lo que has
comprobado ejecutándolo de lo que solo has leído y, si dudas, dilo.

## Datos

- No inventes ni cambies un dato (goles, minutos, fechas, dorsales…) sin una
  fuente. Si algo no cuadra, avisa.
- En los porteros, `goles` son los goles encajados.
- No edites a mano `fichas/` ni `partidos/`: se generan solas.
