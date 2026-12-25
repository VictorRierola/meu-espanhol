# Meu Espanhol

**Web: https://victorrierola.github.io/meu-espanhol/**

Curso de español para brasileños, del A1 al C2, con preparación para DELE, SIELE y CCSE. La interfaz está en portugués de Brasil y funciona en cualquier navegador, en móvil y en ordenador.

- **Mi ruta de aprendizaje**: 93 módulos ordenados del A1 al C2, con explicación, ejemplos, errores frecuentes, vocabulario, verbos, ejercicios con solución, práctica de las cuatro destrezas y evaluación. Cada nivel tiene su evaluación final. La matriz está en [docs/COBERTURA.md](docs/COBERTURA.md).
- Prueba de nivel con gramática, vocabulario, verbos, lectura, escucha y uso.
- Camino guiado de 28 unidades: teoría, ejercicios, lectura, escucha y conversaciones.
- 1.478 palabras con repetición espaciada, y conjugación de verbos en contexto.
- Sección de exámenes: información con fuentes oficiales y simulacros. Los ejercicios son originales, no oficiales.
- El progreso se guarda en el navegador y se puede exportar e importar. La versión con cuentas, que lo sincroniza entre dispositivos, está programada pero aún no publicada.

## Tecnología

React 18, Tailwind CSS 3 y esbuild. Cuentas con Firebase Authentication y datos en Cloud Firestore. La web pública es estática y se aloja en GitHub Pages, sin cuentas. No hay servidor propio.

## Instalar y desarrollar

Hace falta Node.js 22 o posterior.

```bash
npm ci
npm run build        # dist/meu-espanhol.html: un solo archivo, sin cuentas, se abre con doble clic
npm run dev          # lo mismo, y recompila al guardar
npm run validate     # comprueba todo el contenido
```

## Versión web con cuentas

1. Crea un proyecto en [Firebase](https://console.firebase.google.com) (plan Spark, gratuito), con una app web, una base de Firestore y el acceso por correo y contraseña activado.
2. Copia `.env.example` como `.env` y rellénalo.
3. Activa el acceso y publica las reglas de la base: `npx firebase-tools@16 deploy --only auth,firestore:rules --project TU_PROYECTO`.
4. `npm run build:web` genera `dist-web/`. Si falta alguna variable, se detiene.

| Variable | Qué es |
| --- | --- |
| `FIREBASE_API_KEY` | Clave web del proyecto |
| `FIREBASE_AUTH_DOMAIN` | `<proyecto>.firebaseapp.com` |
| `FIREBASE_PROJECT_ID` | Identificador del proyecto |
| `FIREBASE_APP_ID` | Identificador de la app web |

La clave web de Firebase viaja al navegador: identifica el proyecto y no da acceso a los datos. El acceso lo decide `firestore.rules`: cada persona solo puede leer y escribir su propio documento.

## Publicar en GitHub Pages

`npm run publicar` valida el contenido, compila `dist-pages/` y la sube a la rama `gh-pages`, desde la que se sirve la web. En el repositorio, Settings > Pages debe apuntar a esa rama.

## Publicar la versión con cuentas en Vercel

```bash
npx vercel link
npx vercel build --prod
npx vercel deploy --prebuilt --prod
```

`vercel.json` define las rutas, la caché y las cabeceras de seguridad. Para publicarla también en cada `git push`, conecta el repositorio en Vercel y añade allí las cuatro variables.

## Pruebas

Las de navegador usan el Chrome instalado. Con 8 GB de memoria, no más de tres a la vez.

```bash
npm run build
node tests/screens.mjs 375                 # todas las pantallas; también 768 y 1280
node tests/flows.mjs sessoes               # inicio, nivelamento, sessoes, dados, prova, paginas, contraste
node tests/exames-telas.mjs 375
node tests/exames-fluxos.mjs gabaritos     # o resto
node tests/juntar.mjs                      # fusión del progreso entre dispositivos
node tests/ruta.mjs A1 A2                  # recorre los módulos como alumno; también geral
node tests/nivelamento.mjs                 # prueba de nivel
npm run cobertura                          # rehace docs/COBERTURA.md
```

### Probar las cuentas

Necesita Java 11 o posterior. Todo ocurre en el emulador local, con usuarios inventados.

```bash
node scripts/build-web.mjs --emulador
npx firebase-tools@14 emulators:exec --project demo-meu-espanhol "node tests/contas.mjs percurso"
```

Grupos: `regras` (aislamiento entre usuarios), `percurso`, `aparelhos`, `conta` y `largura`.

## Estructura

- `src/data/`: contenido. `src/data/c2.js` es la etapa C2.
- `src/logic/`: sesiones, repetición espaciada, progreso y conjugación.
- `src/exames/`: sección de exámenes oficiales.
- `src/ruta/`: ruta de aprendizaje A1–C2.
- `src/cloud/`: cuentas, sincronización y fusión del progreso.
- `src/pages/`, `src/ui/`, `src/views/`: pantallas y componentes.
