# Novenas de la Corraleja

Aplicación web para rezar en familia la Novena de Aguinaldos, del 16 al 24 de diciembre, desde el celular.

## El problema

Cada año hay que buscar papeles distintos, desordenados y con versiones que no coinciden. Además, no siempre todos saben a quién le toca la novena, dónde ni a qué hora.

## El objetivo

Un solo lugar, confiable y reutilizable cada año: **abrir la app, ubicarse en el día y leer todo en orden**, sin equivocarse.

## Para quién

La familia. Hoy lee principalmente una persona y los demás responden y cantan, pero cualquier adulto debe poder tomar la lectura sin explicación previa.

## Qué hace hoy

- **Al entrar:** entre el 16 y el 24 de diciembre detecta la fecha del celular y abre directamente la lectura de ese día, sin quedar en un día guardado anteriormente. El botón **Hoy** muestra el turno (casa y hora); el resto del año indica que la novena aún no comienza.
- **Leer:** toda la novena seguida, con un estribillo escrito después de cada gozo.
- **Turnos:** los nueve días en una lista.
- **Velas:** nueve botones para cambiar de día.
- **Accesibilidad:** letra ajustable (A− y A+), que se recuerda en cada celular, y modo oscuro según el ajuste del teléfono.
- **Contadores** para los rezos que se repiten tres veces.
- **Pantalla encendida** durante la lectura, si el navegador lo permite.
- **Sin internet**, después de haberla abierto una vez con señal desde el enlace publicado.

## Orden de la novena

1. Oración del día (consideración)
2. Oración para todos los días, y tres Glorias
3. Oración a la Santísima Virgen, y tres Avemarías
4. Oración a San José, y Padrenuestro, Avemaría y Gloria
5. Gozos, con estribillo
6. Oración al Niño Jesús
7. Villancico

En los rezos, la parte en negrita con borde dorado la responden todos.

## Arquitectura

Sitio **estático** en HTML, CSS y JavaScript, instalable como PWA. No usa framework, servidor, base de datos ni cuentas de usuario.

```
datos/textos.js ─┐
                 ├─> app.js ─> index.html + estilos.css ─> celular
datos/turnos.js ─┘
                        sw.js guarda una copia para usar sin señal
```

| Decisión | Atributo de calidad | Costo que aceptamos |
|---|---|---|
| Sitio estático | Rendimiento y simplicidad | Para cambiar un dato hay que volver a publicar |
| Service worker | Disponibilidad sin internet | La primera apertura necesita señal |
| Datos separados del diseño | Modificabilidad | Hay que respetar comillas y comas al editar |
| Cada rezo escrito una sola vez | Consistencia | Los nueve días comparten la misma estructura |

El service worker intenta primero traer la versión nueva y, si no hay señal o tarda más de 2,5 segundos, usa la copia guardada.

## Estructura

| Archivo | Qué contiene | ¿Se edita cada año? |
|---|---|---|
| `datos/turnos.js` | Día, hora, casa y dirección | Sí |
| `datos/textos.js` | Consideraciones, oraciones, gozos, estribillos y villancicos | Solo para corregir o agregar |
| `index.html` | Estructura de la página | No |
| `estilos.css` | Colores, letra y distribución | Solo para rediseñar |
| `app.js` | Lógica de pantallas y orden de lectura | Solo para cambiar funciones |
| `sw.js` | Modo sin internet | Solo si se agregan archivos |
| `manifest.json`, `icono.svg` | Nombre e ícono de instalación | No |

## Cómo editar

Turnos, en `datos/turnos.js`:

```js
{ dia: 17, hora: "7:00 p. m.", lugar: "Novena de Edilia", direccion: "" },
```

Consideraciones, en `datos/textos.js`: pegar cada texto entre las comillas invertidas de su día. Una línea en blanco separa párrafos.

Si se agrega un archivo nuevo (por ejemplo, una foto), hay que incluirlo en la lista `ARCHIVOS` de `sw.js` y cambiar el nombre de la caché (`novena-v1` a `novena-v2`).

## Publicar en Vercel

1. Crear una cuenta en [Vercel](https://vercel.com/) y entrar con GitHub.
2. Subir este repositorio a GitHub si todavía no está publicado.
3. En Vercel, seleccionar **Add New → Project**.
4. Importar `SamSof28/NovenasLaCorraleja`.
5. Configurar el proyecto:
   - Framework Preset: **Other**
   - Root Directory: `./`
   - Build Command: vacío
   - Output Directory: `./`
   - Install Command: vacío
6. Hacer clic en **Deploy**.
7. Abrir el dominio que entrega Vercel y probarlo desde el celular.
8. Si después se compra un dominio propio, configurarlo en **Project → Settings → Domains** y actualizar la meta `og:url` cuando corresponda.

No se necesita base de datos, variables de entorno ni instalación de dependencias para esta versión.

### Antes de publicar una entrega completa

- Completar las consideraciones de los días 17 al 24 en `datos/textos.js`.
- Completar los nueve turnos en `datos/turnos.js`.
- Revisar ortografía, hora, casa y dirección.
- Abrir la app desde un celular en modo privado o con caché limpia.
- Probar que instalarla como PWA funciona.
- Activar modo avión y confirmar que abre sin señal después de haberla visitado.
- Probar el enlace compartido en WhatsApp y confirmar que aparecen título, descripción e imagen.
- Compartir un enlace nuevo después de cada despliegue para evitar cachés antiguas de WhatsApp.

## Probar y publicar

```bash
python3 -m http.server 8000   # probar en http://localhost:8000
npx vercel --prod             # publicar (requiere Node.js)
```

## Lista antes de cada novena

- [ ] Los nueve turnos tienen hora y casa
- [ ] Las nueve consideraciones están completas y revisadas
- [ ] Los estribillos se alternan como los canta la familia
- [ ] Se publicó la última versión
- [ ] La app abre en modo avión en el celular de quien lee

## Estado actual

Primera versión. Falta completar los turnos, las consideraciones de los días 2 al 9 y los villancicos (opcionales). Falta probarla en celulares.

## Principios

1. Primero que funcione bien y rápido; después lo bonito.
2. Muy buena ortografía.
3. Botones grandes y claros, para cualquier edad.
4. Estilo navideño, tradicional y elegante.
5. No agregar nada que complique la lectura.

## A futuro

Se avanza por secciones:

1. **Diseño:** ajustes visuales con OpenCode.
2. **Familia:** una sección con todos sus integrantes.
3. **Imágenes:** ilustraciones navideñas de la familia hechas con IA.
4. **Recuerdos:** fotos de novenas anteriores.

Antes de subir fotos o direcciones, confirmar que la familia esté de acuerdo: quien tenga el enlace podrá verlas.

## Fuente de los textos

Basados en la [Novena de Colombia.com](https://www.colombia.com/navidad/novena/d1.aspx), con correcciones de ortografía. El orden y los estribillos son los de la familia.