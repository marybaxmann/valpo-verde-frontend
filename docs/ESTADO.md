# Estado actual — frontend SIVU

> **Leer esto primero.** Es lo único que una sesión nueva necesita para empezar. Todo lo demás se consulta **por sección** cuando la tarea lo pide (tabla «Qué leer y cuándo»). Al terminar un trabajo, actualiza este archivo: es corto a propósito (máximo ~100 líneas); el detalle va en la bitácora.
>
> Última actualización: 2026-11-20.

## Qué es

Frontend productivo de **SIVU** (gestión del arbolado urbano de Valparaíso; antes «Valpo Verde»). React + Vite + TypeScript, ArcGIS para el mapa, Supabase solo para la sesión. Todos los datos vienen de la API del backend (`valpo-verde-backend`). El frontend **no calcula metodología**: representa lo que entrega la API.

## Ramas y despliegue

| Qué | Dónde |
|---|---|
| Rama que despliega Vercel (**integración**) | `feature/fase7-maqueta-lab` → https://sivu-plataforma.vercel.app |
| `main` | Atrasada; no se usa para trabajar. |
| API publicada | https://sivu-api.vercel.app (backend `release/demo`), base de **pruebas** `gmlbmyreoxgoqrolhyxo` |
| Referencia visual aprobada | Maqueta SIVU Lab: rama `prototype/sivu-maqueta-lab`, worktree `../valpo-verde-frontend-maqueta` |

Las ramas de trabajo salen de `feature/fase7-maqueta-lab` y vuelven a ella por PR.

## Trabajo en curso

| Qué | Estado (2026-11-19) |
|---|---|
| **D-27 (CC-077), cierre con dos fotos** | **Publicado en sivu.cl:** #19 (porcentajes de copa) y #20 (dos fotos sin etiquetas) fusionados; el backend y las migraciones 040 y 041 también están publicados. Falta la prueba de cierre real con un Inspector y una OT de prueba. |
| **Infraestructura gris** (antes «Infraestructura») | **Rediseñado el 2026-11-24** (pedido de Valej): panel por preguntas («Qué hacer y dónde»: prioridad de intervención M05 con su orientación de gestión; «Qué está dañando»: componentes con barra de severidad y aviso de lo que falta evaluar); mapa coloreado por prioridad con paleta propia, lo urgente más grande y los árboles sin evaluación tenues; ficha con «Qué hacer» (riesgo × afectación, backend #120), daño en una frase con chips y detalle por componente simple. Se quitan la rueda, el pin «reloj» y la escalera de niveles. Pendiente: fotos por componente (requiere CC). **2026-11-27:** el módulo y su clasificación se llaman «Infraestructura gris»; las casillas del panel muestran la cantidad por clasificación de prioridad (Crítica, Alta, Media, Baja) y son el único filtro (se quitó la barra inferior); «Ver los N sin evaluar» en el pie del panel. |
| **Dashboard** | **Publicado en sivu.cl** el 2026-11-19 (PR #23 y #24): sin avisos «pendiente»; compacto como la maqueta SIVU Lab (seis indicadores, filas de una línea, agenda de 3 fechas) y panel de indicadores biométricos (B19) en lugar de «Módulos». |
| **Inventario: mapa a la vista y ficha sin pendientes** (publicado en sivu.cl el 2026-11-19, PR #30, `ddf5525`) | El mapa queda arriba al abrir un árbol (antes bajaba al final de la tabla) y fijo al recorrer la tabla; columnas DAP y Altura (B1); sin el panel Especies (la composición está en el Dashboard e Indicadores); ficha: «Medición» con medidas vigentes e historial, e incidencias del árbol en «Gestión» (B2). Pedido de la responsable, 2026-11-19. |
| **Indicadores biométricos: vista compacta, secuestro anual y ficha 3D** (PR #34 y #35; publicado en sivu.cl el 2026-11-20 con autorización de la responsable) | Proyecto: 6 indicadores, bloque de carbono y secuestro bajo ellos (simulaciones contadas, nunca sumadas; motivos de no estimación) y paneles 10-20-30, tamaños y origen. Ficha: selector con búsqueda (nombre común, científico o código), árbol 3D ilustrativo propio (three.js, `Arbol3D.tsx`, carga diferida) con zonas copa/tronco/raíces y partículas conceptuales de CO₂, captura anual como indicador principal (rango «Simulación exploratoria») y avisos en desplegables. Backend #90. Pendiente: decisión D (fila 15 de INDICES en el Excel); categorías de crecimiento por especie; catálogo sin origen/género/familia en varias especies. |
| **Indicadores biométricos y secuestro anual: PROPUESTA EXPERIMENTAL consolidada, no vigente** (rama `feature/indicadores-experimental`, sobre `feature/carbono-aereo-total`; PR en borrador; no fusionar ni publicar sin aprobación del equipo; propuesta en el backend: `docs/plan/propuestas/indicadores-biometricos-propuesta-experimental.md`) | Ficha: «Secuestro anual de CO₂» explicado como aumento proyectado del carbono en la madera (no captura fotosintética); sin secuestro leñoso y con carbono directo, la tarjeta muestra la «Variación anual del carbono aéreo total» rotulada «Simulación experimental»; el rótulo del carbono exploratorio indica el origen de la ecuación (general urbana, de la especie o sustituta). Proyecto: nota con los árboles que tienen variación del carbono aéreo total. Piloto: 33 simulaciones de secuestro + 4 de variación. |
| **Carbono aéreo total con hojas (quillay y peumo): PROPUESTA EXPERIMENTAL, no vigente** (rama `feature/carbono-aereo-total`, PR #37 en borrador; no fusionar ni publicar hasta que el equipo la apruebe; resumen en el backend: `docs/plan/propuestas/carbono-directo-revision-equipo.md`) | Ficha: si la especie no tiene modelo leñoso y sí de carbono directo, la tarjeta de carbono muestra «Carbono aéreo total» rotulado «Exploratorio», con CO₂e almacenado, componentes incluidos (tallo, ramas, ramillas y hojas) y excluidos (raíces), y la referencia (Cruz et al. 2015, con DOI) en «Notas del modelo de carbono». Proyecto: una nota de cobertura en la tarjeta de carbono almacenado, sin total ni suma con el leñoso. Backend `feature/carbono-directo`. Piloto: 4 árboles. |
| **Evaluación guiada por etapas** (publicada en sivu.cl el 2026-11-22, PR #40, `4be3377`; backend #101/#102) | Formulario de inspección según la maqueta aprobada por la responsable («Evaluación guiada SIVU»): panel lateral con anillo de avance y etapas (incluye «No aplica»), una etapa a la vez, Revisión antes de calcular, barra inferior con anterior, acciones y siguiente, y controles redondeados (pastillas, tarjetas, escala CLE). La fecha de terreno (#39) va en la primera etapa. Solo presentación: mismos campos, condiciones, validaciones y body. El avance es una guía; lo que falta lo dice `/calcular`. Incluye el gráfico de infraestructura contenido y sin el chip «Prototipo» en Conecta. Ayuda «i» de cada pregunta: definición del Excel (DICCIONARIO_CAMPOS, columna F), que entrega el backend publicado. Pendiente: revisión del equipo de las etiquetas en forma de pregunta (no aplicadas; solo se corrigieron abreviaturas y tildes). |
| **Especies dentro de Inventario** (publicado en sivu.cl el 2026-11-22, PR #44) | Apartado «Especies» del módulo Inventario (selector «Árboles | Especies», `mapa?vista=especies`; `/especies` redirige ahí; sin módulo nuevo en el menú): tabla con las especies que tienen árboles, lo registrado en el catálogo (CC-053: familia, origen, follaje) y una barra del riesgo vigente; al elegir una, ficha lateral con género, familia, origen, follaje, tipo de hoja y sus árboles con la clasificación vigente (B18), que abren su ficha en «Árboles». El Dashboard muestra las especies en columnas (5 principales y «Otras», paleta «Ámbar y caramelo») y enlaza al apartado. Sin cambios de backend: agrupa B1, B18 y la búsqueda del catálogo. |
| **Paleta de riesgo (CC-085)** (publicada en sivu.cl el 2026-11-22, PR #42) | Bajo verde, Moderado amarillo, Alto naranjo claro y Extremo rojo profundo, con valores propios en oscuro; Extremo con insignia sólida y anillo en el mapa. Tokens `--classification-*` y `--badge-*` en `global.css` (PR-016 v8.0). Dona del Dashboard agrandada a 230 px. |
| **Conecta: descargar todos los QR en SVG** (rama `feature/qr-svg-todos`, 2026-12-10; sin publicar) | En Placas QR, el botón del PDF pasa a «Descargar todos los QR (SVG)»: un ZIP con un SVG por árbol activo, armado en el navegador (`src/lib/zip.ts`) con el QR individual del backend. Incluye el PR #45 (sin la columna Ciclo de vida). El endpoint del PDF sigue en el backend, sin uso. |
| **Código público del árbol (CC-086)** (2026-11-22) | P-VIC-NNN / PM-NNN asignado por la base desde las coordenadas (migración 049 del backend). Se muestra solo en la plataforma: columna Código del inventario, ficha lateral del árbol y lista de Placas QR, con el `tree_code` debajo. No se muestra en la ficha pública ni en la placa impresa (decisión de la responsable). |
| **Árbol 3D por grupo morfológico** (PR propio, 2026-11-22) | La ilustración de la ficha biométrica toma la forma según la especie: araucaria (A. angustifolia y A. araucana, modelada desde la foto de A-000504), araucaria piramidal, palmera o latifoliada. Separado de la propuesta experimental (#38) sin el diagnóstico ni el carbono experimental; funciona con la API publicada. Ilustrativo, no a escala. |
| **Indicadores con lo registrado** (Valej, 2026-11-22; PR sin fusionar) | KPI «Cobertura de copa» (backend #107); origen con «Sin determinar» como categoría válida, sin «Dato incompleto»; árboles sin especie como «Especie no identificada · origen sin determinar» en la ficha y el selector. La alerta 10-20-30 se mantiene. |
| **Evaluación instrumental en el formulario** (2026-11-23, pedido de Valej) | Etapa «Evaluación instrumental» dentro de la evaluación completa, después de Tronco: reúne cavidad interna y pared residual t de raíces y tronco (D-41, D-47, D-53, D-59), sin campos nuevos. Las OT de Evaluación instrumental abren el formulario con la misma etapa, más técnica y método (D-197, D-198); sus variables vienen del esquema (`campos_evaluacion_instrumental`). La guía marca «No ensayado» el componente sin ensayar (CC-084) y, tras calcular, sigue lo que falta según el backend. |
| **Inventario con la ficha abierta** (2026-11-23, pedido de Valej) | Sin árbol elegido, tabla a la izquierda y mapa y gráfico a la derecha. Al abrir la ficha: el mapa sube sobre la tabla, el gráfico de especies baja debajo de ella y la ficha queda a la derecha, más ancha (440 px; Territorio conserva 360 px). Vale para todo ancho de escritorio (antes solo hasta 1599 px). |
| **Indicadores esenciales** (2026-11-24, pedido de Valej) | Vista del proyecto en una pantalla: Recurso arbóreo (6 indicadores con definición), Aportes ambientales (5 tarjetas con color, cifra animada y mini figura; detalle al tocar) y Composición plegada. Sin la sección Carbono repetida, el diagnóstico descriptivo ni la nota de métodos pendientes. Ficha del árbol en dos columnas: variables básicas y aportes juntos (carbono integrado desde B2). |
| Pendiente de datos | En el catálogo de especies, 9 de 15 no tienen `origen_biogeografico`: por eso el Dashboard no muestra «árboles nativos». Completarlo en el catálogo (CC-053). |
| **Conecta: ficha pública editable** (publicada en sivu.cl el 2026-11-19) | Editor en Conecta → Ficha pública: interruptores D-25/D-19/D-18/D-22/D-26, «Mi historia», foto propia y vista previa del borrador o de lo publicado (CC-078). PR #26 (`2e02adf`) con el backend #84/#85 en `release/demo`; la ficha del QR ya lee el contenido de la API. Detalle en la bitácora de `frontend-architecture.md`. Falta: probar la edición en sivu.cl con sesión de Usuario municipal y reemplazar las fotos referenciales por fotos oficiales de SIVU antes de quitar «Prototipo». |
| **Borrar incidencias** (publicado en sivu.cl el 2026-11-19) | En el detalle de una incidencia, «Borrar» solo para el Usuario municipal: confirmación con las OT que se borran y motivo obligatorio; vuelve a la bandeja con el aviso (CC-079; PR #28, backend #87/#88). |
| Avisos «pendiente» viejos | Quedan en `WorkOrdersBoard` y `SpeciesCatalogPage`: revisar si ya tienen endpoint. Los de `TreeSheet` e `InventoryPage` se resolvieron (PR #30, publicado). |

## Cómo correrlo y probarlo

- `npm run dev` (o `preview_start` con `frontend` desde `C:\Users\usuario\code\.claude\launch.json`, puerto 5173).
- **Ojo:** `.env.development.local` apunta a la **API publicada** (`sivu-api.vercel.app`) con cuentas reales. Para probar con datos hay que iniciar sesión; el agente no ingresa credenciales: se le pide a la persona que entre en el navegador.
- Proyecto con datos para probar: **Piloto Valparaíso** (`18b647e8-7b5e-44a4-ac02-a5a6a2b4f7d8`).
- Antes de entregar: `npx tsc -b`, `npm run build` (el aviso de bloques > 500 kB es conocido) y prueba en el navegador. El lint es `npm run lint` (oxlint; no hay ESLint).

## Mapa del código

| Módulo (ruta) | Página → componente principal | Datos (API) |
|---|---|---|
| Dashboard (`dashboard`) | `ProjectDashboard` | B7 resumen |
| Inventario (`mapa`) | `InventoryPage` + `TreeSheet` | B1, B2 |
| Riesgo Arbóreo (`inspeccion`) | `RiskPage` → `DiagnosisModule` | B18 diagnósticos |
| Infraestructura (`infraestructura`) | `InfrastructurePage` → `InfrastructureModule` + `InfraSheet` | B8 |
| Mantención / OT de inspección | `MaintenancePage`, `InspectionOrdersPage`, `InspectionFormPage` | B3, B16, borradores |
| Incidencias, Conecta, Indicadores | `IncidentsPage`, `ConectaPage`, `IndicesPage` | B9, Conecta, B19 |

- Pantallas con mapa: `TerritorialModule` (lugar y resumen a la izquierda, leyenda abajo, ficha a la derecha) + `ProjectMapView` (ArcGIS, solo representa).
- Estilos por módulo en `src/styles/*.css`, importados en `src/main.tsx`. Tokens y tema claro/oscuro en `global.css` y `shell.css` (`data-theme`).
- Navegación (grupos Dashboard, Inventario, Operación, Ciudadanía): `src/lib/navigation.ts` (CC-072).
- Clientes de la API: `src/api/*.ts`; tipos: `src/types/*.ts`.

## Personas y decisiones

- **Valej**: metodología, evaluación y medidas; aprueba los cambios de diseño de los módulos técnicos.
- **Mari**: Valpo Verde Conecta y fichas públicas.
- Las decisiones metodológicas se registran como CC en el backend (`docs/registro-cambios.md`). Nunca se inventa un dato, un endpoint ni una regla.

## Qué leer y cuándo

| Necesito… | Leer (solo la sección indicada) |
|---|---|
| Reglas de trabajo del frontend | `CLAUDE.md` (ya cargado) |
| Estado del backend, bases de datos, migraciones | `../valpo-verde-backend/docs/ESTADO.md` (rama `feature/fase6-backend-api`) |
| Historia de un módulo o fase | `docs/frontend-architecture.md` — buscar el título con `grep -n "^### " docs/frontend-architecture.md` y leer solo esa sección |
| Endpoints que consume el frontend | `docs/frontend-architecture.md` §7 |
| Contrato de un endpoint | `src/routes/` y el `README.md` del backend, § «Contrato para frontend» |
| Significado de un campo o catálogo | Backend `docs/methodology/00-index.md`; manda el Excel |
| Una regla vigente (PR-xxx) | Backend `docs/ESTADO.md` § «Cómo leer project-rules» (no cargar el archivo entero) |
