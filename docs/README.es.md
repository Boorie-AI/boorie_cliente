# Boorie - Cliente de Escritorio AI Avanzado para Ingenieros Hidráulicos

![Logo de Boorie](resources/icon.png)

**Boorie** es un cliente de escritorio AI especializado diseñado específicamente para ingenieros hidráulicos. Construido con tecnologías web modernas e integrado con capacidades AI avanzadas, combina chat AI multiproveedores con herramientas especializadas de ingeniería hidráulica, integración WNTR para análisis de redes de agua y funciones completas de gestión de proyectos.

## 🎯 Características Principales

### 🤖 Integración AI Multiproveedores
- **Proveedores Soportados**: OpenAI, Anthropic Claude, Google Gemini, OpenRouter, Ollama
- **Contexto Especializado**: Experiencia en el dominio de ingeniería hidráulica
- **Sistema RAG**: Recuperación de conocimiento de documentación técnica y regulaciones
- **Respuestas Conscientes del Contexto**: Procesamiento de consultas específicas de ingeniería

### 🔧 Herramientas de Ingeniería Hidráulica
- **Integración WNTR**: Análisis con Water Network Tool for Resilience
- **Análisis de Redes**: Cargar y visualizar archivos EPANET (.inp)
- **Simulaciones Hidráulicas**: Ejecutar simulaciones completas de sistemas de agua
- **Motor de Cálculo**: Dimensionado de tuberías, selección de bombas, cálculos de volumen de tanques
- **Cumplimiento Normativo**: Soporte para múltiples estándares regionales

### 📊 Analíticas Avanzadas
- **Microsoft Clarity**: Analíticas completas de comportamiento del usuario
- **Seguimiento de Rendimiento**: Seguimiento especializado para cálculos hidráulicos
- **Monitoreo de Errores**: Seguimiento y reporte de errores en tiempo real
- **Perspectivas de Uso**: Analíticas detalladas para flujos de trabajo de ingeniería

### 🌐 Visualización de Redes
- **Diagramas Interactivos**: Integración vis-network para redes hidráulicas
- **Vistas Geográficas**: Integración Mapbox para análisis espacial
- **Topología de Red**: Análisis de conectividad y componentes
- **Actualizaciones en Tiempo Real**: Visualización dinámica de resultados de simulación

### 🗂️ Gestión de Proyectos
- **Proyectos Hidráulicos**: Crear y gestionar proyectos de ingeniería
- **Gestión de Documentos**: Subir y organizar documentos técnicos
- **Colaboración en Equipo**: Soporte de proyectos multiusuario
- **Control de Versiones**: Seguimiento de cambios y historial de proyectos

## 📦 Descargar e Instalar

### 🚀 Última Versión - v1.53.1

| Plataforma | Arquitectura | Descarga | Tamaño |
|------------|-------------|----------|--------|
| 🍎 **macOS** | ARM64 (M1/M2/M3) | [Boorie-1.53.1-arm64.dmg](https://github.com/Boorie-AI/boorie_cliente/releases/download/v1.53.1/Boorie-1.53.1-arm64.dmg) | ~324 MB |
| 🪟 **Windows** | x64 | [Boorie-Setup-1.53.1.exe](https://github.com/Boorie-AI/boorie_cliente/releases/download/v1.53.1/Boorie-Setup-1.53.1.exe) | ~252 MB |
| 🐧 **Linux** | x64 | [Boorie-1.53.1.AppImage](https://github.com/Boorie-AI/boorie_cliente/releases/download/v1.53.1/Boorie-1.53.1.AppImage) | ~403 MB |



### 📝 Novedades en v1.53.1
- La base de conocimiento arranca una sola vez. En la primera apertura, con la carpeta de datos vacía, Boorie preparaba Milvus dos veces a la vez: cada colección se creaba por partida doble, el registro se llenaba de errores «File exists» y la de conversaciones podía no cargarse. Ahora se prepara una sola vez.
- Ver las [notas completas de la release](https://github.com/Boorie-AI/boorie_cliente/releases/tag/v1.53.1).

### 📝 Novedades en v1.53.0
- La curva de fragilidad sísmica acepta la Intensidad de Mercalli Modificada (IMM), para las zonas que solo tienen mapas de intensidad y no PGA ni PGV. Cada grado se convierte a velocidad del suelo (PGV) con Worden et al. (2012) y la curva se calcula ahí; el eje va en números romanos, cada punto muestra su PGV equivalente y el CSV lo lleva. La conversión está ajustada con sismos de California y es aproximada, y la metodología lo dice.
- Con la curva en PGV se lee arriba la IMM equivalente, y los textos y el CSV de la curva siguen el idioma de la aplicación.
- Ver las [notas completas de la release](https://github.com/Boorie-AI/boorie_cliente/releases/tag/v1.53.0).

### 📝 Novedades en v1.52.0
- WNTR vuelve a instalarse en equipos nuevos: desde el 1 de noviembre una de sus dependencias dejó de traer un paquete que WNTR necesita sin declararlo, y en una instalación nueva la red hidráulica no funcionaba. Ahora Boorie lo instala aparte.
- En Mac, Boorie avisa de que hay una versión nueva, con un enlace para descargarla. Y al salir se pide la encuesta de uso, con un aviso de que la aplicación no usa las respuestas; se vuelve a pedir en cada salida hasta que se publica.
- Ver las [notas completas de la release](https://github.com/Boorie-AI/boorie_cliente/releases/tag/v1.52.0).

### 📝 Novedades en v1.51.0
- Boorie pasa a Electron 45, con parches de seguridad hasta la primavera de 2027 (la 42 ya no los recibe), y deja de confiar en unos certificados de eMudhra comprometidos. **En Mac hace falta macOS 13 (Ventura) o posterior.**
- Los diálogos de abrir y guardar recuerdan la última carpeta, y las sesiones de Google y Microsoft se guardan cifradas con el llavero del sistema también en Windows y Linux.
- Ver las [notas completas de la release](https://github.com/Boorie-AI/boorie_cliente/releases/tag/v1.51.0).

### 📝 Novedades en v1.50.1
- En una instalación nueva, los proveedores de IA aparecen desde el primer arranque. De vez en cuando, la primera vez que se abría Boorie, «Configuración de IA» salía sin ningún proveedor y no había dónde poner una clave; se arreglaba al volver a abrirla.
- Ver las [notas completas de la release](https://github.com/Boorie-AI/boorie_cliente/releases/tag/v1.50.1).

### 📝 Novedades en v1.50.0
- Las redes guardadas por EPANET en Windows con acentos ya cargan, y las que usan Darcy-Weisbach o tienen válvulas PBV o GPV se simulan como son, con EPANET.
- Un sistema de coordenadas equivocado ya no bloquea el mapa, el sistema se puede declarar una vez por proyecto y cambiar desde el visor, y el aviso de red fuera del país ya salta.
- Boorie pregunta antes de cerrarse, el panel derecho del visor se vuelve a abrir y las flechas de caudal se ven en el mapa y en el esquema, del tamaño del nudo.
- Boorie se ve entera en pantallas pequeñas, la calculadora se adapta a la ventana y hay un solo formulario para crear proyectos.
- En Windows, la base de conocimiento ya no se queda en «Milvus unavailable» tras un cierre desafortunado.
- Ver las [notas completas de la release](https://github.com/Boorie-AI/boorie_cliente/releases/tag/v1.50.0).

### 📝 Novedades en v1.49.0
- Con el servicio en la nube saturado, la pantalla dice que se está esperando —por ejemplo «NVIDIA está saturado; se vuelve a intentar en 8 s (2 de 4)», con cuenta atrás— en vez de sólo «pensando».
- El idioma de Configuración y el de la aplicación ya no se contradicen: manda siempre el elegido en Configuración, y la primera vez se toma el del sistema si es castellano, catalán o inglés.
- Un enlace en una respuesta o en un documento ya no puede sacar a Boorie de la aplicación: las páginas web y el correo se abren en el navegador y el cliente de correo del sistema, y lo demás se bloquea.
- El informe de «Ayuda y comentarios» ya no se llena de avisos de arranque que no son fallos.
- Ver las [notas completas de la release](https://github.com/Boorie-AI/boorie_cliente/releases/tag/v1.49.0).

### 📝 Novedades en v1.48.0
- Con los modelos en la nube, la respuesta se ve mientras se escribe, como con el modelo local, y también con un proyecto abierto. El texto llega ya limpio, y el «Revisando…» va debajo de la respuesta en vez de taparla.
- La búsqueda en tus documentos también puede hacerse en NVIDIA: Configuración → Configuración de IA → «Dónde se procesa la búsqueda», con la clave que ya usa el chat y tras dar el consentimiento. Con NVIDIA, las preguntas en castellano encuentran lo que buscan en un libro en inglés.
- Una respuesta cortada por largo o por tiempo conserva lo que llegó con un aviso; un error a mitad ya no pasa por una respuesta completa; y con el servicio en la nube saturado, Boorie espera y vuelve a pedirla en vez de perderla.
- A cada modelo en la nube se le pide el largo que admite, así que los antiguos ya no rechazan la pregunta; sin adjunto, las fuentes de la base de conocimiento se recortan para caber en el modelo; y con el modelo local ya no se pierden trozos de la respuesta.
- Ver las [notas completas de la release](https://github.com/Boorie-AI/boorie_cliente/releases/tag/v1.48.0).

### 📝 Novedades en v1.47.0
- Copiar la conversación entera de un clic para pegarla en Word o en el Bloc de notas. El botón está en la cabecera del chat y dice «Copiado». En Word se pega con negritas, listas, tablas con bordes y las fórmulas en texto legible; en el Bloc de notas, como texto limpio.
- Los autores van como «Usuario» y «Asistente» en el idioma de la aplicación; de un documento adjunto sólo va el nombre, y al final el mismo aviso que lleva la exportación.
- Con NVIDIA, una respuesta que se corta a mitad ya no se pierde: se muestra lo que llegó con un aviso de que quedó incompleta, en vez de tirarlo y repetir la pregunta desde cero.
- Los proveedores en la nube sólo quedan activos con una clave que funciona: cada uno sale una sola vez y queda apagado hasta que «Probar» acepta su clave. Al abrir esta versión se apagan solos los que no tienen clave.
- Anthropic, OpenAI, OpenRouter y Google redactan como NVIDIA: «Probar» distingue una clave no válida de la falta de crédito, de red o de un servicio caído, los modelos salen de tu cuenta y las respuestas largas llegan enteras.
- Ver las [notas completas de la release](https://github.com/Boorie-AI/boorie_cliente/releases/tag/v1.47.0).

### 📝 Novedades en v1.46.0
- Las claves de los proveedores en la nube se guardan cifradas con el llavero del sistema (Windows, macOS y, en Linux, GNOME Keyring o KWallet), y las que ya había se cifran solas la primera vez que se abre esta versión. Configuración ya no enseña la clave: sólo si hay una y sus cuatro últimos caracteres.
- Nada sale a un modelo externo sin tu consentimiento. La primera vez que eliges un modelo en la nube, Boorie dice qué datos le enviará —la pregunta, el historial, el adjunto, fragmentos de tus documentos y el contexto de la red y del proyecto— y a quién. Si no lo aceptas, sigue respondiendo el modelo local.
- Con NVIDIA responde Nemotron Ultra y cita lo que de verdad ha leído: cada fragmento de un libro adjunto lleva su página impresa, las citas que no están en lo leído se marcan y una segunda revisión comprueba la respuesta contra el documento.
- Las respuestas largas ya no se quedan a medias, con NVIDIA ya no se cortan por un tiempo fijo, y «Probar» comprueba de verdad la clave de NVIDIA.
- Ver las [notas completas de la release](https://github.com/Boorie-AI/boorie_cliente/releases/tag/v1.46.0).

### 📝 Novedades en v1.45.0
- Reportar un problema o sugerir una mejora desde la propia aplicación. «Ayuda y comentarios» está al pie de la barra lateral, en cualquier pantalla, y en Configuración → Acerca de. El formulario se abre encima de lo que estés haciendo, sin perderlo. «Abrir en GitHub» deja el issue redactado con la plantilla del equipo, y «Copiar informe» lo copia para quien no tenga cuenta de GitHub.
- Si marcas «Incluir información técnica», el reporte añade la versión, el sistema, Python, la pantalla en la que estabas y los últimos avisos de la aplicación, sin rutas personales ni correos, y antes de enviarlo puedes ver exactamente qué se mandará.
- En Acerca de aparecen el sistema y la versión de Python que usa Boorie, y el historial de versiones muestra la fecha correcta —en América salía el día anterior— y sin los asteriscos del formato.
- Ver las [notas completas de la release](https://github.com/Boorie-AI/boorie_cliente/releases/tag/v1.45.0).

### 📝 Novedades en v1.44.0
- «Instalar dependencias» vuelve a funcionar en el primer arranque. La ventana «Preparando Boorie» salía a la vez que el aviso «Antes de empezar» y se pintaba encima, pero el aviso seguía abierto debajo y se quedaba con los clics: el botón no hacía nada, no salía progreso y `pymilvus` seguía pendiente, así que la base de conocimiento no podía indexar. Ahora el aviso sale primero y la ventana de Python aparece al aceptarlo.
- Si la instalación termina y algo sigue sin cargar, la ventana dice qué falta, por qué y dónde está el registro, y el botón pasa a «Reintentar». La barra de progreso ya no se vacía con cada línea de pip.
- En Linux, el dock muestra el logo de Boorie y no una rueda dentada.
- Ver las [notas completas de la release](https://github.com/Boorie-AI/boorie_cliente/releases/tag/v1.44.0).

### 📝 Novedades en v1.43.0
- Con un documento adjunto y el modelo local, llega al modelo mucho más del documento. Ollama cargaba cualquier modelo con 4096 tokens de contexto: con qwen2.5:7b, de un libro de 216 páginas se leían 9 de sus 621 fragmentos, y ninguno útil. Ahora cada modelo recibe el contexto que admite, hasta 8192: con qwen2.5, 23 fragmentos.
- Una pregunta en castellano sobre un documento en inglés se busca con los términos del documento. Un glosario de hidrogeología e hidráulica traduce los conceptos —«prueba a caudal variable» es un *step drawdown test*— y, si no basta, el propio modelo escribe consultas en el idioma del documento. Cada parte de la pregunta trae sus fragmentos y el modelo los recibe agrupados.
- Ver las [notas completas de la release](https://github.com/Boorie-AI/boorie_cliente/releases/tag/v1.43.0).

### 📝 Novedades en v1.42.2
- «¿De qué habla el capítulo 4?» sobre un documento adjunto lee el capítulo 4. Leía la portada: el documento estaba en inglés, las palabras de la pregunta no aparecían en él y el «4» no se buscaba.
- Ahora se buscan capítulos, secciones, tablas, figuras y anexos por su número —en castellano, catalán e inglés, también «capítulo IV» o «capítulo cinco»—, y se distinguen del índice, de los números de página y de las tablas.
- Las partes de un documento adjunto se eligen también por significado: una pregunta por la «pérdida de carga» encuentra lo que el libro llama «well loss». El documento se prepara una vez al adjuntarlo, con el progreso a la vista, y se guarda para después.
- Ver las [notas completas de la release](https://github.com/Boorie-AI/boorie_cliente/releases/tag/v1.42.2).

### 📝 Novedades en v1.42.1
- Con un documento adjunto al chat, el documento va antes que la documentación. Las fuentes de la base de conocimiento entraban primero y el adjunto se quedaba con lo que sobraba: con el modelo local, de un escaneado de 5 páginas solo se leía 1 de sus 41 fragmentos.
- Ahora el documento reserva su sitio primero —en la misma prueba, 9 fragmentos— y las fuentes entran en lo que quede, empezando por las más relevantes. Si alguna se queda fuera, bajo la respuesta se dice cuántas.
- Ver las [notas completas de la release](https://github.com/Boorie-AI/boorie_cliente/releases/tag/v1.42.1).

### 📝 Novedades en v1.42.0
- Un documento largo adjunto al chat ya no se recorta sin avisar. Se pegaba entero en el mensaje, y con el modelo local un PDF de 76 páginas llegaba recortado a menos del 2 %, mientras la respuesta parecía haberlo leído entero.
- Ahora, si el documento no cabe, el modelo lee los fragmentos más relacionados con la pregunta, la respuesta dice cuántos ha podido leer y se puede seguir preguntando sin volver a adjuntarlo. El mensaje muestra la pregunta con una ficha del archivo, y la documentación se consulta con la pregunta, no con el documento.
- Los PDF escaneados se leen con OCR, sin conexión, en el chat y en la base de conocimiento. Si el escaneo es tan malo que no se puede fiar de sus cifras, no se usa y se dice por qué.
- Ver las [notas completas de la release](https://github.com/Boorie-AI/boorie_cliente/releases/tag/v1.42.0).

### 📝 Novedades en v1.41.0
- Con la base de conocimiento activa, el chat ya no se rinde a los 15 segundos de buscar en la documentación. Con el equipo justo de memoria la búsqueda se cortaba y la pregunta salía sólo con el conocimiento general del modelo, mientras la respuesta decía «no se encontró información relevante».
- Ahora la búsqueda se reintenta durante un par de minutos antes de rendirse; si aun así no responde, la respuesta dice que no se pudo consultar la documentación. Cuando la búsqueda va mal, la respuesta puede tardar algo más.
- Con el tema claro, «Mis Proyectos» y el visor de la red ya no se quedan en modo oscuro.
- Ver las [notas completas de la release](https://github.com/Boorie-AI/boorie_cliente/releases/tag/v1.41.0).

### 📝 Novedades en v1.40.0
- Las fórmulas de las respuestas del chat se leen como fórmulas. El modelo las escribe en LaTeX y el chat las mostraba tal cual —`\( t_c = \frac{2L}{a} \)`, con las barras y las llaves a la vista y los subíndices en cursiva—.
- Ahora se dibujan con fracciones, subíndices, exponentes y letras griegas, en línea con el texto o centradas en su propia línea, y funciona sin conexión. Un importe como «de $50 a $100» se sigue viendo como texto.
- Las tablas de las respuestas, como el cálculo paso a paso, se ven como tablas: con su cabecera y su cuadrícula, respetando la alineación de cada columna, y con las fórmulas y la negrita funcionando dentro de las celdas.
- Ver las [notas completas de la release](https://github.com/Boorie-AI/boorie_cliente/releases/tag/v1.40.0).

### 📝 Novedades en v1.39.0
- El modelo que redacta las respuestas del chat se puede elegir. Estaba fijo —`nemotron-mini`, en este equipo— y sólo se cambiaba con variables de entorno; y ese modelo no da para una respuesta técnica larga.
- En Configuración → Configuración de IA, arriba, se elige entre el automático, un modelo de este equipo (Ollama) o uno de un proveedor externo con clave. Con uno externo, la aplicación avisa de que su pregunta y los fragmentos de sus documentos salen del equipo.
- La búsqueda en sus documentos y la evaluación de las fuentes se siguen haciendo en local.
- Ver las [notas completas de la release](https://github.com/Boorie-AI/boorie_cliente/releases/tag/v1.39.0).

### 📝 Novedades en v1.38.2
- Con la v1.38.1, cada vez que se abría la aplicación se volvía a reorganizar la base vectorial entera: la comprobación de si estaba vacía llegaba antes de que terminara de cargarse. Con una base de 298.072 fragmentos eran unos 11 minutos sin búsqueda en cada apertura. No se perdía nada, solo tiempo.
- Ahora la aplicación espera a que la base vectorial esté cargada antes de mirarla, y si no puede saber si está vacía, no la toca. Lo que dejó a medias la 1.38.1 se retira solo al arrancar.
- Abrir la Base de Conocimiento durante la reorganización la cortaba, y la búsqueda se quedaba sin fuentes hasta reiniciar. Ahora la reorganización espera y reintenta, y sigue hasta el final.
- Ver las [notas completas de la release](https://github.com/Boorie-AI/boorie_cliente/releases/tag/v1.38.2).

### 📝 Novedades en v1.38.1
- La reorganización de la base vectorial que trajo la v1.38.0 empieza de verdad al abrir la aplicación. Se le daban unos 7 segundos a la base vectorial para arrancar; si tardaba más, la reorganización esperaba a la primera pregunta al chat y, hasta entonces, la Base de Conocimiento no encontraba nada. Ahora espera hasta cinco minutos.
- El aviso de progreso ya no dice «0 de 0 fragmentos» mientras todavía los está contando.
- El asistente decía ser GPT-4 corriendo en Ollama: un modelo no sabe cómo se llama y, si se le pide decirlo, se lo inventa. Ahora la aplicación le dice con qué modelo redacta y con qué modelo de embeddings se buscaron las fuentes.
- Ver las [notas completas de la release](https://github.com/Boorie-AI/boorie_cliente/releases/tag/v1.38.1).

### 📝 Novedades en v1.38.0
- Buscar en una base de conocimiento grande se comía la memoria del equipo. En una base real de 298.072 fragmentos, cada búsqueda tardaba unos dos minutos y medio, se daba por fallida y dejaba el proceso en 11 GB: en un equipo de 16 GB, eso bastaba para que el sistema cerrara la sesión entera. Ahora tarda unos 2 segundos y se queda por debajo de 3 GB.
- La primera vez que usted abra esta versión, la base vectorial se reorganiza sola, una vez, copiando los vectores que ya tiene: en esa base son unos 11 minutos. La Base de Conocimiento dice cuánto lleva, y si cierra la aplicación sigue por donde iba.
- El modelo de embeddings por defecto pasa a `granite-embedding:278m`: recupera mejor y reindexa tres veces más rápido. Hay que reindexar una vez, y si falta el modelo, la aplicación lo pide y lo descarga.
- Y una serie de arreglos por los que el RAG no encontraba nada sin decirlo: la comprobación de salud miraba un solo fragmento, al modelo local no le llegaba el prompt de sistema, y el troceado dejaba la mayor parte de cada fragmento fuera de la búsqueda.
- Ver las [notas completas de la release](https://github.com/Boorie-AI/boorie_cliente/releases/tag/v1.38.0).

### 📝 Novedades en v1.37.1
- Un solo documento ilegible impedía reindexar, buscar y revisar la base entera. Si quedaba un documento cuyo texto no es UTF-8 válido —algo que dejaban las extracciones de PDF de versiones anteriores—, el reindexado moría antes de empezar y el error ni decía de qué documento hablaba.
- Ahora lo legible funciona con normalidad y lo ilegible se nombra, para que usted sepa cuál borrar.
- Ver las [notas completas de la release](https://github.com/Boorie-AI/boorie_cliente/releases/tag/v1.37.1).

### 📝 Novedades en v1.37.0
- El asistente respondía preguntas que no son suyas inventándose la respuesta: preguntado cuántas hamburguesas salen de un kilo de carne, contestaba «40». Ahora avisa de que eso queda fuera de lo que sabe, al instante, y obedece a los interruptores de Configuración → Guardrails.
- Un PDF del que no se podía sacar texto se indexaba igual, con una frase inventada dentro. Ahora no se indexa y se dice por qué; si es un escaneado, hay que pasarle OCR. Los que ya estaban así se detectan y se nombran.
- La base de conocimiento venía apagada sin advertirlo, así que usted subía documentos y el asistente respondía sin mirarlos. Ahora arranca encendida cuando hay documentos indexados, y si usted la apaga se queda apagada.
- Ver las [notas completas de la release](https://github.com/Boorie-AI/boorie_cliente/releases/tag/v1.37.0).

### 📝 Novedades en v1.36.0
- El asistente no encontraba la documentación técnica en inglés cuando se le preguntaba en castellano: el modelo que convierte el texto en vectores era monolingüe. Medido con diez preguntas de hidrología, el libro aparecía entre los tres primeros 1 de 30 veces; ahora, 30 de 30.
- Y responde en el idioma que usted tiene puesto en la aplicación, no en el de los documentos. Cuando cita un texto en otro idioma, lo dice.
- Los informes que Boorie escribe al simular tapaban la documentación en las búsquedas, y se acumulaba uno nuevo por cada ejecución con el mismo nombre que el anterior. Ahora cada cosa tiene su sitio y el informe se sustituye en lugar de apilarse.
- El centro de conocimiento enseña ya los resultados de la búsqueda por significado, que antes se pedían y se tiraban.
- Al actualizar hay que reindexar la documentación una sola vez: el centro de conocimiento lo avisa y trae el botón. No se hace solo.
- Ver las [notas completas de la release](https://github.com/Boorie-AI/boorie_cliente/releases/tag/v1.36.0).

### 📝 Novedades en v1.35.0
- El visor ofrecía recorrer una simulación que no se había hecho: con sólo abrir una red, la barra de tiempo aparecía ya con todos los pasos que declara el fichero —en una red de una semana, 673 pasos y 168 horas—.
- Recorrerlos no cambiaba nada: las tuberías no daban caudal ni velocidad, los nudos no daban presión y repetían la demanda base del fichero en todos los pasos, porque detrás no había ninguna simulación.
- La barra sólo aparece ahora cuando hay resultados de verdad que recorrer.
- Ver las [notas completas de la release](https://github.com/Boorie-AI/boorie_cliente/releases/tag/v1.35.0).

### 📝 Novedades en v1.34.0
- La propuesta de ahorro energético del asistente seguía midiendo el primer día: aunque la red declarase una semana, y aunque el panel de al lado estuviera puesto en otra cosa, el chat simulaba veinticuatro horas fijas. El mismo bombeo salía con dos cifras distintas según por dónde se preguntara.
- Ahora, cuando nadie pide un periodo concreto, se usa el que declara el fichero de la red.
- Y el texto del asistente decía «al día» sobre cifras que no eran de un día —el consumo, el ahorro de cada medida y el motivo por el que se proponía—, así que la frase contradecía al número que tenía al lado. Las tres dicen ahora el periodo que se simuló.
- Ver las [notas completas de la release](https://github.com/Boorie-AI/boorie_cliente/releases/tag/v1.34.0).

### 📝 Novedades en v1.33.0
- El índice de Todini salía con dos valores distintos según dónde se mirara: 0,4027 en la tarjeta de análisis y 0,3841 en el panel de indicadores, para la misma red. Ninguno de los dos estaba mal —el índice se calcula en cada instante de la simulación y sube y baja con el consumo del día y el nivel de los depósitos, así que lo que se ve es un promedio— pero cada pantalla promediaba un periodo distinto.
- Ahora el periodo se elige una sola vez y viene dicho al lado de la cifra: 1 día, 3 días, 1 semana o la duración del fichero de la red, que es la opción de partida. Sustituye al campo «Duración simulación (h)».
- El análisis energético medía siempre el primer día, durase lo que durase la red. Pasa al mismo periodo que el resto, y dice cuál ha usado.
- Los embalses aparecían como los nudos más críticos de la red: su presión es cero por definición, así que desplazaban a los nudos de consumo que sí tenían un problema real.
- «Nivel de servicio» aparecía siempre vacío, con cualquier red. Ya se calcula, con el mismo criterio que el panel de indicadores.
- Ver las [notas completas de la release](https://github.com/Boorie-AI/boorie_cliente/releases/tag/v1.33.0).

### 📝 Novedades en v1.32.0
- Abrir el centro de conocimiento con muchos documentos se llevaba por delante la aplicación. Para escribir «90 fragmentos» al lado de cada título se cargaba en memoria el vector de cada fragmento —unos 29 KB cada uno— y los contaba ahí: en una base de 1,1 GB eso es pedir cerca de un gigabyte cada vez que se abre el panel, y otra vez después de cada subida. Ahora esas cuentas las hace la base de datos.
- Un documento podía quedar indexado sobre el papel y ausente de la búsqueda. La base vectorial se creaba siempre con el tamaño del modelo local, así que lo indexado con OpenAI se rechazaba en cada inserción sin decir nada, y la búsqueda semántica no lo encontraba nunca.
- El desplegable de modelos de indexación ya no ofrece opciones que no pueden funcionar —OpenAI sin clave, o modelos de Ollama que no están instalados—, y cuando no hay ninguno disponible explica qué instalar.
- El contador de la carga por carpeta deja de enseñar números que no corresponden: contaba los documentos que salían bien en vez de por cuál iba.
- Ver las [notas completas de la release](https://github.com/Boorie-AI/boorie_cliente/releases/tag/v1.32.0).

### 📝 Novedades en v1.31.0
- El asistente hacía los análisis a medias: leía la red y ahí se acababa, así que había que ejecutar el panel a mano y volver a contarle al chat los números que se acababan de ver. Ahora ejecuta él la curva de fragilidad y la calculadora, y propone —para que usted los confirme— los análisis que exigen simular la red entera, que en una red grande pasan de diez minutos.
- Cada afirmación que sale de la documentación viene con su fuente, y la fuente se puede resolver: la respuesta lleva una marca y debajo está la lista numerada con el documento, la sección y la página. Y si lo que pregunta no está en los documentos indexados, se lo dice en vez de completarlo de memoria: una cifra normativa sin fuente no se distingue de una inventada.
- Las reglas que impiden al asistente inventarse cifras dependían de una pantalla de configuración. En una instalación recién hecha no existían, y respondía sin ninguna: ni las de unidades, ni la de no dar cifras de impacto sin simular. Ahora van siempre, y lo que usted escriba en Ajustes se añade a ellas en vez de sustituirlas.
- La calculadora rechazaba un diámetro de 300 mm y daba por bueno uno de 20 metros. Lo primero porque comprobaba el rango antes de convertir la unidad, y lo segundo porque el motor que resuelve el panel no lo comprobaba en absoluto. Ahora el rango se comprueba después de convertir y siempre, el rótulo bajo cada campo lo dice en la unidad que usted tiene elegida, y el aviso sale en el idioma en que se está leyendo.
- Ver las [notas completas de la release](https://github.com/Boorie-AI/boorie_cliente/releases/tag/v1.31.0).

### 📝 Novedades en v1.30.0
- La curva en aceleración salía casi igual que la de velocidad, y hacía dudar de un cálculo que estaba bien: con los topes que traía cada eje —100 cm/s y 1 g— y la clase de suelo que viene puesta, las dos coincidían punto por punto con dos puntos porcentuales de diferencia. Las cifras eran y son las mismas; era una coincidencia entre dos valores por defecto. El tope en aceleración pasa a 1,2 g y desaparece.
- Las tres clases de suelo se dibujan juntas cuando la curva se lee en aceleración, que es donde el suelo cambia el resultado: a 0,30 g, la probabilidad de que una tubería falle es del 68 % en roca, del 87 % en suelo firme y del 93 % en blando, con la misma red y el mismo material. Antes había que generar la curva tres veces para comparar. La clase elegida va en trazo grueso, porque es la que llevan la tabla por diámetros y el fichero exportado, que ahora trae una columna por clase.
- Ver las [notas completas de la release](https://github.com/Boorie-AI/boorie_cliente/releases/tag/v1.30.0).

### 📝 Novedades en v1.29.0
- La aplicación avisaba de sus límites sólo en algunas pantallas: la curva de fragilidad decía que necesita la validación de un experto, y el chat, la calculadora y las simulaciones no decían nada, aunque son las que pueden llevar a decidir dónde reforzar una red o cuánto presupuestar una reparación. Ahora hay un descargo de responsabilidad que se acepta una vez al empezar, y un aviso al pie de cada cifra. El texto está revisado por el Dr. Luis E. Mora M. y puede consultarse entero en «Acerca de».
- El aviso viaja dentro de lo que se exporta: un CSV, un informe o una conversación se reenvían por correo sin la aplicación alrededor, y nadie vuelve a la pantalla original a leer la advertencia.
- Los ficheros exportados se llamaban como si fueran otra cosa. El de la curva de fragilidad salía como «curva_fragilidad_PVC_Net3 2.inp.csv», y en Windows —que oculta las extensiones conocidas— se leía «…Net3 2.inp»: un archivo que decía ser una red cuando era una tabla. Ahora el nombre no arrastra la extensión de la red.
- Ver las [notas completas de la release](https://github.com/Boorie-AI/boorie_cliente/releases/tag/v1.29.0).

### 📝 Novedades en v1.28.0
- La interfaz mezclaba idiomas: cientos de textos estaban escritos a mano dentro del código, fuera del sistema de traducción, así que la aplicación en inglés seguía enseñando frases en castellano. Los tres idiomas están ya completos en ajustes, proyectos, calculadora, chat, visor de red y resiliencia, y también en lo que escribe el motor de cálculo.
- El **Wisdom Center** pasa a llamarse **Base de Conocimiento**, y «Base de Coneixement» en catalán.
- La ventana abre maximizada y el botón de restaurar funciona. Abría a 1200x800 en pantallas mucho mayores, y restaurar no hacía nada.
- El daño de un sismo se reparte por diámetro, con las tuberías y los kilómetros afectados de cada grupo, para poder presupuestar una reparación. Dos diámetros pueden tener una tubería cada uno y dieciocho veces distinta longitud, y por eso hacen falta las dos columnas.
- La curva de fragilidad se puede leer en aceleración del suelo (PGA), que es lo que dan las normativas, con la conversión y su margen declarados en pantalla. Los depósitos y las bombas tienen su propia curva con los coeficientes que usted aporte.
- Las medianas por material vienen ya de las tablas publicadas de FEMA/HAZUS-MH (2003) y ALA (2001), en vez de valores genéricos sin fuente. Esto cambia cifras que ya se mostraban.
- El tamaño de nudo no hacía nada en la vista de esquema: moverlo de 2 a 20 dibujaba lo mismo. El grosor de tramo y la opacidad estaban igual. El control escala el tamaño de cada tipo, no los iguala.
- Las pestañas del grafo de vectores aparecían pegadas unas a otras.
- Cuatro vulnerabilidades de dependencias, dos de severidad alta, quedan corregidas.
- Ver las [notas completas de la release](https://github.com/Boorie-AI/boorie_cliente/releases/tag/v1.28.0).

### 📝 Novedades en v1.27.0
- El panel de energía daba el caudal en metros cúbicos por segundo mientras el visor y la comparación de simulaciones lo daban en litros por segundo: una bomba de 824 l/s aparecía como «0.8242 m³/s». Ahora dice «824,179 l/s».
- La calculadora ofrece l/s por defecto en los campos de caudal y devuelve en l/s el resultado de la ecuación de continuidad y del flujo por orificio. No se pierde ninguna opción, y la conversión aparece como un paso más del cálculo.
- El nivel de servicio por presión se enseña en porcentaje en los dos sitios donde aparece; salía como «98,1 %» en uno y «0.9812» en el otro.
- Ver las [notas completas de la release](https://github.com/Boorie-AI/boorie_cliente/releases/tag/v1.27.0).

### 📝 Novedades en v1.26.0
- Los pasos de la calculadora ya dicen en qué unidad están. El resultado final siempre llevaba la suya, pero los pasos que lo justifican salían como números sueltos. Y la unidad no es la del resultado: en un golpe de ariete, el primer paso está en pascales, el segundo en bares y el tercero en metros.
- El resultado de la calculadora se muestra con cifras significativas en vez de cuatro decimales fijos, que dejaban un caudal en metros cúbicos por segundo con dos cifras útiles.
- La curva de fragilidad sísmica dice qué mide su eje vertical: «Probabilidad de fallo (0–1)».
- El botón «Calculate» de la calculadora ya no flota sobre los campos: se quedaba pegado abajo y tapaba el último parámetro mientras se rellenaba.
- Se retira la fila «Diameter» del panel de topología, que salía siempre vacía y cuyo nombre confundía con el diámetro de una tubería.
- Ver las [notas completas de la release](https://github.com/Boorie-AI/boorie_cliente/releases/tag/v1.26.0).

### 📝 Novedades en v1.25.0
- Al comparar dos simulaciones, el caudal y la demanda salían mil veces más pequeños de lo que decía su unidad: se rotulaban en litros por segundo y los números iban en metros cúbicos por segundo. Comparando la simulación normal de la red de ejemplo con la de una tubería cerrada, el caudal aparecía como 0,82 l/s cuando eran 824,87.
- Afectaba también a lo que el chat sabe de tus simulaciones, porque esas cifras se guardan para que las pueda consultar.
- El propio resumen se contradecía: en un párrafo daba el caudal en metros cúbicos por segundo y en otro, sobre los mismos datos, en litros por segundo. Ahora todo el resumen habla en litros por segundo.
- Ver las [notas completas de la release](https://github.com/Boorie-AI/boorie_cliente/releases/tag/v1.25.0).

### 📝 Novedades en v1.24.0
- La simulación de calidad del agua no simulaba nada: rellenaba la edad del agua con una recta de cero a la duración, la misma en todos los nudos, y ceros para el trazador y la sustancia. En Net3 daba 83,9 horas de media cuando la real es 6,1. Ahora la resuelve el motor de EPANET.
- Si la calidad no se puede simular, se dice, en lugar de enseñar un número. Las otras dos simulaciones del ciclo se guardan igual.
- Se puede elegir qué seguir: la edad del agua, un trazador desde el embalse o el depósito que elijas, o la sustancia que declare tu fichero.
- Las cifras llevan su unidad: horas, por ciento o mg/L según lo que se siga.
- Tus simulaciones de calidad anteriores siguen ahí, marcadas como «sin simular» en el historial de la red. No se borra nada.
- Ver las [notas completas de la release](https://github.com/Boorie-AI/boorie_cliente/releases/tag/v1.24.0).

### 📝 Novedades en v1.23.1
- Después de parar la reproducción, el botón de reproducir no volvía a arrancarla: se pulsaba «stop», la barra volvía al primer paso y a partir de ahí «play» ya no hacía nada, había que volver a cargar la red.
- Le pasaba lo mismo, aunque costaba más darse cuenta, después de ir al principio, ir al final o arrastrar la barra con el ratón: cualquier forma de mover el paso a mano dejaba la reproducción muerta.
- Ver las [notas completas de la release](https://github.com/Boorie-AI/boorie_cliente/releases/tag/v1.23.1).

### 📝 Novedades en v1.23.0
- La curva de demanda del sistema salía plana y pegada al eje: sumaba la demanda de todos los nudos, y los depósitos y los embalses también la traen —en negativo, porque es lo que aportan—, así que se cancelaba con la de los nudos de consumo. En la red de ejemplo Net3 valía 0,0000000149 en vez de los 680 l/s que consume la red de verdad, de ahí la escala vertical en notación exponencial.
- Ahora suma sólo los nudos de consumo y la curva va de 500 a 900 l/s, con la forma del consumo a lo largo del día.
- Las dos gráficas dicen en qué unidad están, en el título y en el eje vertical: «Curva de Demanda (l/s)» y «Caudal de Bombas (l/s)».
- El caudal de las bombas estaba sin convertir: una bomba de 800 l/s aparecía como 0,8. Ahora va en l/s, como promete su rótulo.
- Ver las [notas completas de la release](https://github.com/Boorie-AI/boorie_cliente/releases/tag/v1.23.0).

### 📝 Novedades en v1.22.0
- El escenario de denegación de servicio enseñaba impactos en negativo: «−118 habitantes afectados» no es una cifra que se pueda leer, porque nadie recupera un servicio que no había perdido. Ningún indicador de impacto baja ya de cero, y cuando se recorta el panel lo dice para que un cero no se confunda con una medida.
- La presión residual y el caudal siguen pudiendo ser negativos: ahí el signo es información, no un error de cuenta.
- Los campos del escenario ya no aceptan valores negativos, y avisan antes de lanzar la simulación en lugar de después de esperar un minuto.
- Las cifras del visor llevan su unidad: la etiqueta de un nudo decía `Demanda: 0.001743182126532` y ahora dice `Demanda: 1,74318 l/s`. Caudales y demandas en litros por segundo, diámetros en milímetros.
- La leyenda de colores mentía sobre el caudal: rotulaba «L/s» sobre valores en metros cúbicos por segundo, así que una red con 830 l/s de punta se leía «0.83». Le pasaba lo mismo al resumen de la simulación y a la gráfica de demanda total.
- La demanda de un nudo no cambiaba con el control temporal: se enseñaba la del fichero, que es un valor fijo. Con una simulación cargada es ahora la de ese instante; sin ella, la etiqueta dice «Demanda base».
- Importar una red no importaba nada: creaba un proyecto vacío y pedía volver a elegir el mismo fichero desde dentro. Ahora crea el proyecto, carga la red y la deja abierta en el visor, y el botón se parte en «Importar red (.inp)» e «Importar proyecto (.json)».
- El resumen del visor dice «Tuberías» en vez de «Enlaces» —y cuenta tuberías: antes sumaba también bombas y válvulas—.
- Ver las [notas completas de la release](https://github.com/Boorie-AI/boorie_cliente/releases/tag/v1.22.0).

### 📝 Novedades en v1.21.1
- Simular justo después de abrir una red guardada fallaba: la red aparecía al instante pero prepararla para simular tarda un poco más, y en ese hueco la aplicación decía que no había ningún fichero cargado. Ya espera lo que tenga que esperar.
- Si preparar la red falla, ahora se dice: antes no había forma de saber que podías verla pero no simularla.
- Mientras simulaba se dibujaban dos barras de progreso en lugar de una.
- Corregidas las instrucciones de instalación de este README, que mandaban descargar la versión 1.15.0.
- Ver las [notas completas de la release](https://github.com/Boorie-AI/boorie_cliente/releases/tag/v1.21.1).

### 📝 Novedades en v1.21.0
- El cuadro con las cifras de un nudo o una tubería ya sigue al control temporal: antes se quedaba con las del momento en que lo abriste, así que podían no tener nada que ver con el instante que estabas mirando.
- La ficha de una tubería en el mapa enseña además la velocidad, que ya se calculaba y no se mostraba.
- El botón «Simulate» del visor calculaba y no se veía el resultado: no llegaba a la barra de tiempo, ni a los colores de la red, ni al panel de resultados. Ya llega, y calcula la simulación completa en el tiempo en lugar de sólo el instante inicial.
- Se retira el botón de cargar un fichero `.inp` de la cabecera del visor: estaba junto a la red que ya se está viendo y sólo llevaba a confusión. Cuando no hay ninguna red cargada, el visor sigue ofreciendo cargarla en el centro.
- Corregido un consumo de memoria del mapa: acumulaba una copia más de sus detectores de clic con cada cambio de paso o de ajustes.
- Ver las [notas completas de la release](https://github.com/Boorie-AI/boorie_cliente/releases/tag/v1.21.0).

### 📝 Novedades en v1.20.2
- En Linux la aplicación abría sin base de datos: no aparecían los proyectos, ni las redes, ni las conversaciones. Ya está arreglado.
- El paquete elegía un componente compilado para Alpine, que no se puede cargar en Ubuntu, Debian ni Fedora; ahora elige el que corresponde a tu sistema y lo comprueba antes de usarlo.
- Si usabas el AppImage y no veías tus datos, no se habían perdido: nunca se llegó a abrir el fichero.
- El instalador ya no lleva bases de datos dentro: se empaqueta sólo la definición de las tablas.
- Ver las [notas completas de la release](https://github.com/Boorie-AI/boorie_cliente/releases/tag/v1.20.2).

### 📝 Novedades en v1.20.1
- Mantenimiento de seguridad: no cambia nada de lo que ves, no hay funciones nuevas ni cambios de comportamiento.
- Se actualizan las dependencias con vulnerabilidades conocidas: 23 a cero, dos de ellas críticas.
- Electron pasa a 42.9.3, que trae los parches de seguridad de Chromium.
- Antes de publicarla se comprobó que la actualización automática desde la 1.20.0 sigue funcionando y que la aplicación arranca, carga una red y simula igual que antes.
- Ver las [notas completas de la release](https://github.com/Boorie-AI/boorie_cliente/releases/tag/v1.20.1).

### 📝 Novedades en v1.20.0
- Cada medida de eficiencia energética se puede marcar como útil o incorrecta, en el panel y en el chat.
- Al marcarla como incorrecta puedes explicar por qué, y esa explicación es lo más valioso que se guarda.
- Lo que valoras queda guardado junto a la simulación que respaldó la cifra, así que la valoración se puede leer entera.
- Al volver al panel, las medidas ya valoradas aparecen marcadas en vez de preguntártelo otra vez.
- Ver las [notas completas de la release](https://github.com/Boorie-AI/boorie_cliente/releases/tag/v1.20.0).

### 📝 Novedades en v1.19.0
- Pregúntale «¿cómo puedo reducir el consumo energético del bombeo?» y te propone medidas, simulando cada una antes de darte una cifra.
- Cada ahorro cita la simulación que lo respalda, guardada en el historial del proyecto.
- También te dice lo que cuesta tener una bomba fuera de su punto óptimo, simulando la misma red con esa bomba en el mejor punto de su curva.
- Las medidas que no funcionan también se muestran con su cifra: parar el bombeo en horas caras consume más en algunas redes.
- Corregido un fallo de los escenarios de la v1.18.0: en una red cuyos automatismos gobiernan el bombeo, parar una bomba no surtía efecto y el escenario decía que no pasaba nada. Si lo simulaste, vuelve a lanzarlo.
- Ver las [notas completas de la release](https://github.com/Boorie-AI/boorie_cliente/releases/tag/v1.19.0).

### 📝 Novedades en v1.18.0
- Escenarios de interrupción del servicio: rotura de tubería, bomba fuera de servicio, pérdida del control de los automatismos, sobredemanda por incendio o sequía en el origen, combinables entre sí.
- Pregúntaselo al chat: «¿cuántos clientes quedan sin servicio si se pierde el control de las bombas 4 horas?». Boorie propone el escenario, lo enseña entero y espera tu confirmación: nada se simula sin tu visto bueno.
- Las cifras salen de la simulación y la respuesta cita la ejecución que las respalda, así que puedes ir a ella en el historial del proyecto.
- El impacto se mide contra tu red sin el evento: el déficit que ya arrastraba no se le atribuye al escenario.
- Consumo y coste de bombeo por bomba, con el reparto entre horas punta y valle según la tarifa de tu proyecto.
- Boorie señala la bomba que trabaja fuera de su punto óptimo, comparando con la curva de eficiencia de tu propio archivo.
- Y puedes comprobar si una medida ahorra de verdad: se simula la red con ella y se resta, con lo que le cuesta al servicio.
- Ver las [notas completas de la release](https://github.com/Boorie-AI/boorie_cliente/releases/tag/v1.18.0).

### 📝 Novedades en v1.17.1
- Si preguntabas por tus simulaciones y Boorie contestaba «no hay datos», ya está resuelto: la búsqueda tarda una sexta parte y el chat cita los documentos de los que saca cada dato.
- La búsqueda del Wisdom Center ya no dice «no encontré información» cuando sí la encontró: si no termina de redactar a tiempo, lo dice y enumera las fuentes localizadas.
- El «Max Results» del selector de conocimiento por fin hace algo, y viene en 3.
- La comprobación de seguridad sobre lo recuperado vuelve a funcionar: antes se quedaba a medias por falta de tiempo y rechazaba documentos que sí respondían.
- Boorie espera lo que hace falta para responder: hasta tres minutos por las fuentes y ocho para la respuesta completa.
- Ver las [notas completas de la release](https://github.com/Boorie-AI/boorie_cliente/releases/tag/v1.17.1).

### 📝 Novedades en v1.17.0
- El desplegable de modelos desaparece del chat: las respuestas las escribe siempre el modelo que Boorie tiene fijado para ingeniería hidráulica.
- Dos papeles, cada uno con su modelo: uno razona sobre lo recuperado y redacta; otro, más rápido, reformula la pregunta y decide qué documentos sirven.
- Si el modelo principal no está disponible responde el auxiliar, y la respuesta lo dice, en vez de quedarse sin contestar.
- Debajo de cada respuesta ya no aparece el nombre del modelo: queda registrado para diagnóstico.
- La primera instalación descarga 2,7 GB en vez de 24 GB, y una respuesta que tardaba unos 45 minutos en un equipo sin tarjeta gráfica dedicada sale ahora en dos y medio.
- Ver las [notas completas de la release](https://github.com/Boorie-AI/boorie_cliente/releases/tag/v1.17.0).

### 📝 Novedades en v1.16.0
- Los ajustes de indexación de simulaciones se pueden fijar por proyecto, no sólo para todo Boorie: en Ajustes → General eliges si tocas los generales o los del proyecto activo.
- Útil cuando un proyecto se rige por una normativa distinta o está en una etapa de ajuste fino.
- Un proyecto hereda hasta que lo tocas: mientras no cambies nada en su ámbito, sigue los ajustes generales.
- «Volver a heredar» deshace esa separación y devuelve el proyecto a los ajustes generales.
- Ver las [notas completas de la release](https://github.com/Boorie-AI/boorie_cliente/releases/tag/v1.16.0).

### 📝 Novedades en v1.15.1
- Si Boorie no te dejaba abrir ni listar las redes de un proyecto, ya está resuelto: a las instalaciones les faltaban tres columnas que la aplicación daba por hechas desde la v1.6.0.
- Tus datos nunca se perdieron: las redes, sus versiones y sus simulaciones seguían guardadas y se reparan solas al abrir esta versión.
- Afectaba a quien instalara de cero y a quien actualizara desde una versión anterior a la v1.6.0.
- La pestaña de guardrails vuelve a poder listar las violaciones registradas.
- Ver las [notas completas de la release](https://github.com/Boorie-AI/boorie_cliente/releases/tag/v1.15.1).

### 📝 Novedades en v1.15.0
- Cada simulación deja constancia en el conocimiento del proyecto: resumen de la ejecución, estadísticas, elementos fuera de umbral y en qué cambió respecto a la anterior.
- Pregúntale al chat «¿qué problemas encontró la última simulación?» y responde con las anomalías reales, citando la corrida de la que salen.
- No se juzga la presión de embalses ni depósitos, que por definición no la tienen.
- Los umbrales son ajustables —14 a 70 m de presión y 3 m/s de velocidad por defecto— porque la referencia normativa cambia con el país.
- La simulación no espera a la indexación: si falla, la corrida sigue siendo válida y se reintenta desde el historial de la red.
- Al podar una versión de red se van también sus documentos indexados.
- El agente vuelve a citar el conocimiento indexado: se corrigieron cuatro fallos que dejaban la búsqueda en cero sin decirlo.
- El historial de red y los ajustes que faltaban ya están en inglés y catalán, con las fechas en el formato de cada idioma.
- Ver las [notas completas de la release](https://github.com/Boorie-AI/boorie_cliente/releases/tag/v1.15.0).

### 📝 Novedades en v1.14.0
- El Wisdom Center distingue el ámbito **general** —normativa y buenas prácticas, compartidas— del **ámbito del proyecto**, con sus documentos internos.
- Un documento de un proyecto no aparece en las búsquedas de otro, en ningún modo.
- Desde un proyecto sigues viendo la normativa general: la herencia va en un solo sentido.
- Cada documento dice de dónde viene, para no confundir una norma con un documento interno de tu cliente.
- Subir al ámbito de un proyecto es una decisión explícita, no un descuido.
- Tus documentos actuales quedan en el ámbito general sin perder nada ni reindexar.
- Ver las [notas completas de la release](https://github.com/Boorie-AI/boorie_cliente/releases/tag/v1.14.0).

### 📝 Novedades en v1.13.0
- Reimportar un `.inp` corregido ya no destruye lo anterior: Boorie congela el estado que había y lo deja en el historial.
- Cada red tiene su historial de versiones, con nota, hitos, comparación con la anterior y restauración. Restaurar guarda antes el estado actual.
- Instantáneas del proyecto entero, para volver al estado de una entrega.
- Cada simulación queda atada a la versión con la que se corrió, y puedes comparar dos ejecuciones.
- Puedes exportar una versión o una instantánea a un fichero y abrirla en otra instalación de Boorie; el paquete se comprueba al importarlo.
- La limpieza del historial se configura en Configuración → General.
- Ver las [notas completas de la release](https://github.com/Boorie-AI/boorie_cliente/releases/tag/v1.13.0).

### 📝 Novedades en v1.12.0
- El control temporal marca el tiempo real de tu simulación: si tu modelo reporta cada 15 minutos, el reloj avanza 15 minutos por paso. Antes sumaba una hora fija y la fecha no salía de ningún dato.
- Sin hora declarada en el `.inp`, el tiempo se muestra transcurrido (`+04:15:00`) en vez de fingir una hora del día.
- Mover la barra repinta el mapa; antes los colores se quedaban en el primer paso.
- Puedes colorear la red por presión, demanda, caudal o velocidad, con la leyenda del rango real de tu red.
- Puedes encender y apagar la red por tipo de elemento, con el contador de cada uno.
- Al pulsar «Simulaciones» sin red, Boorie te dice que hace falta una y te da el botón para importarla.
- Ver las [notas completas de la release](https://github.com/Boorie-AI/boorie_cliente/releases/tag/v1.12.0).

### 📝 Novedades en v1.11.0
- Tu red se puede ver como **esquema** aunque no se pueda situar en el mapa: una red sin coordenadas, o con un sistema que nadie ha declarado, ya no se queda sin ninguna vista.
- Si tu `.inp` trae coordenadas de dibujo en vez de coordenadas reales, Boorie te lo dice en vez de invitarte a declarar un EPSG que plantaría tu red en otro continente.
- Todos los ajustes del mapa están en un solo panel. Antes estaban en tres sitios y la mayoría no llegaba al dibujo.
- La vista de satélite vuelve: estaba desactivada para todos los equipos y el mensaje culpaba a tu sistema sin haberlo mirado.
- Cambiar el mapa base ya no borra tu red, y con la ventana maximizada ya no se corta la fila de botones.
- El botón «Abrir» de la lista de proyectos abre el proyecto.
- Ver las [notas completas de la release](https://github.com/Boorie-AI/boorie_cliente/releases/tag/v1.11.0).

### 📝 Novedades en v1.10.0
- Boorie ya no adivina el sistema de coordenadas de tu red: te lo pregunta. Un selector nuevo te deja declarar el EPSG —los 120 husos UTM, MAGNA-SIRGAS de Colombia, ETRS89 y ED50 de España, ITRF2008 de México, o cualquier código que escribas— y te enseña dónde va a caer el centro de la red antes de que aceptes.
- Una red sin sistema declarado ya no se dibuja en un sitio inventado: el mapa te dice que falta declararlo y te da el botón. Antes, cualquier red que no encajara en los rangos con los que se programó acababa pintada en el Caribe colombiano sin avisar.
- Cambiar el EPSG recoloca la red al instante, sin volver a cargar el `.inp`.
- Si la red reproyectada cae fuera del país de tu proyecto, Boorie te avisa: es la forma de cazar un huso equivocado antes de trabajar sobre una ubicación falsa.
- Las coordenadas de tu `.inp` no se tocan nunca: la reproyección existe sólo para pintar el mapa.
- Ver las [notas completas de la release](https://github.com/Boorie-AI/boorie_cliente/releases/tag/v1.10.0).

### 📝 Novedades en v1.9.0
- El menú se organiza en tres bloques: lo que pertenece al proyecto activo, las herramientas que funcionan sin él y lo del sistema. Antes era una lista plana donde «Red WNTR» estaba al mismo nivel que «Configuración».
- El nombre del proyecto en el que trabajas está siempre a la vista, y de él cuelgan su red, sus simulaciones y su chat. Sin proyecto activo esos ítems no aparecen y el menú lo dice.
- «Proyectos» te enseña siempre tu lista, con el activo marcado. Antes, con un proyecto abierto, esa pantalla mostraba lo mismo que «Red WNTR» y no había forma de volver a la lista sin cerrar el proyecto.
- El chat general y el chat del proyecto son dos entradas distintas, cada una con sus conversaciones.
- Sin proyecto activo, Boorie abre en Proyectos; con proyecto, sigue abriendo donde lo dejaste.
- Ver las [notas completas de la release](https://github.com/Boorie-AI/boorie_cliente/releases/tag/v1.9.0).

### 📝 Novedades en v1.8.0
- El agente recibe los datos reales de la red cargada —nudos, depósitos, tuberías, longitud total, demanda y rango de diámetros— en lugar de un escueto «hay una red cargada». Antes, a «¿cómo mejoro el flujo en el nudo J3?» respondía consejos genéricos sobre limpiar una junta mecánica, sin enterarse de que J3 es un nudo de tu red.
- Puede consultar un nudo o un tramo concreto cuando se lo preguntas, en vez de responder con cifras aproximadas. En una red de 92 nudos el resumen no cabe entero en la conversación, así que mira sólo lo que necesita para responderte.
- La cabecera del chat indica qué red está viendo el agente. Si no ve ninguna, lo dice y te explica que cargues un archivo .inp en el proyecto.
- Sin proyecto abierto, el chat responde con conocimiento general de ingeniería hidráulica y con tu base de conocimiento, pero ya no describe redes que no tiene delante ni suelta ejemplos numéricos que puedan confundirse con la tuya.
- Cuando el modelo que usas no admite consultas a la red, el agente lo sabe y te dice que no puede mirarlo, en lugar de estimarlo.
- Ver las [notas completas de la release](https://github.com/Boorie-AI/boorie_cliente/releases/tag/v1.8.0).

### 📝 Novedades en v1.7.0
- Si entras en la red hidráulica sin un proyecto activo, Boorie te lo dice y te ofrece elegir uno. Antes te cambiaba la pantalla por la lista de proyectos sin explicar por qué.
- Los ítems del menú que necesitan algo aparecen atenuados y con un candado, y te dicen qué les falta. Siguen pudiéndose pulsar, para que llegues a la pantalla que te lo resuelve.
- El tutorial de primer uso te lleva ahora a crear un proyecto y cargar tu red, en vez de terminar en la calculadora.
- La calculadora sigue funcionando sola, sin pedirte ningún proyecto.
- Los nombres del menú ya salen en tu idioma: «Projects», «Calculator» y «WNTR Network» estaban en inglés.
- Ver las [notas completas de la release](https://github.com/Boorie-AI/boorie_cliente/releases/tag/v1.7.0).

### 📝 Novedades en v1.6.0
- La simulación de interrupción del servicio dice ahora a cuánta gente deja sin agua: habitantes afectados, en qué nudos, cuánto dura el déficit y cuánta agua no llega a entregarse.
- Sale todo de la misma ejecución: no hay que lanzar una segunda simulación ni volver a describir la avería.
- Puedes ajustar el módulo de demanda de tu zona en litros por habitante y día, y el resultado se recalcula.
- Si indicas cuántos habitantes tiene una acometida, Boorie traduce la población a número de clientes afectados.
- Boorie separa lo que causa la avería de lo que la red ya tenía mal, y muestra ambas cifras.
- Las simulaciones de interrupción pasan a calcularse con demanda dependiente de la presión, lo correcto cuando falta agua: antes un nudo con muy poca presión se daba por bien servido y el impacto salía en cero.
- **Fix**: las horas fuera de servicio podían superar la duración de la propia simulación.
- Ver las [notas completas de la release](https://github.com/Boorie-AI/boorie_cliente/releases/tag/v1.6.0).

### 📝 Novedades en v1.5.2
- Un único proyecto activo para toda la aplicación: el chat, la red y el Wisdom Center trabajan sobre el mismo contexto.
- Al cerrar y reabrir Boorie se recupera el último proyecto en el que estabas.
- Si abres una conversación de otro proyecto, Boorie avisa y te deja elegir, para que el asistente no responda con el contexto equivocado.
- Tus redes y cálculos se guardan en el proyecto y no solo en este equipo. Al actualizar se trasladan solos, conservando los datos anteriores.
- Una red guardada se abre aunque hayas movido o borrado el archivo .inp original.
- Los escenarios derivados de una red pueden guardarse colgando de ella, con su propia carpeta de resultados. Se sigue pudiendo guardarlos como proyecto aparte.
- **Fix**: al analizar o simular podía usarse una red distinta de la mostrada en pantalla.
- Ver las [notas completas de la release](https://github.com/Boorie-AI/boorie_cliente/releases/tag/v1.5.2).

<details>
<summary>Novedades en v1.5.1</summary>

- El arranque de Python/WNTR en Windows sobrevive a un reinicio: la ruta del entorno virtual se conserva entre sesiones.
- El asistente de preparación explica **por qué** falla una instalación, en vez de limitarse a «verification-failed», e indica qué paquete falta.
- Rango soportado acotado a **Python 3.10 – 3.13**: WNTR 1.5 no publica rueda para la 3.14. Un entorno fuera de rango se conserva y se recrea.
- **Fix**: «Reindexar» en el Wisdom Center borraba los fragmentos del documento y reportaba éxito sin recrearlos.
- Los indicadores de resiliencia se presentan en tabla con encabezados, distinguiendo el escenario anterior del posterior a la interrupción simulada.
- Los nudos afectados por una interrupción del servicio se resaltan sobre el mapa.
- La curva de fragilidad y los indicadores de resiliencia se pueden exportar a CSV.
- Nueva sección **Acerca de** en Configuración, con la versión instalada y el historial de versiones (#30).
- Ver las [notas completas de la release](https://github.com/Boorie-AI/boorie_cliente/releases/tag/v1.5.1).
</details>

<details>
<summary>Novedades en v1.5.0</summary>

- Nuevas rutinas de resiliencia en el módulo WNTR Network: esqueletización de redes, simulación de interrupción del servicio, indicadores de resiliencia (índice de Todini, entropía de red, redundancia hidráulica) y curvas de fragilidad sísmica.
- **Fix #16**: la interfaz se congelaba al cambiar el modelo de IA de indexación en el Wisdom Center.
- **Fix #17**: el selector de proyecto del Chat no aplicaba la selección, y el LLM no recibía contexto del proyecto hidráulico vinculado.
- Ver las [notas completas de la release](https://github.com/Boorie-AI/boorie_cliente/releases/tag/v1.5.0).
</details>

<details>
<summary>Novedades en v1.4.3</summary>

- **Fix #15**: los proyectos no aparecían en el selector de proyectos del Chat (un solo proyecto con datos corruptos vaciaba silenciosamente toda la lista).
- **Fix #14**: documentos del Wisdom Center atascados en "Not Indexed" en Windows (URL de Ollama hardcodeada a una IP de LAN en vez de `localhost`).
- Refactor del logger de backend y actualización de dependencias.
- Ver las [notas completas de la release](https://github.com/Boorie-AI/boorie_cliente/releases/tag/v1.4.3).
</details>

📖 Documentación completa: [GitHub Wiki](https://github.com/Boorie-AI/boorie_cliente/wiki)

### Instrucciones de Instalación

#### macOS
Necesita macOS 13 (Ventura) o posterior.

1. Descarga el archivo DMG del enlace anterior
2. Abre el archivo DMG descargado
3. Arrastra Boorie.app a tu carpeta Aplicaciones
4. Ejecuta Boorie desde Aplicaciones

#### Linux
1. Descarga `Boorie-1.53.1.AppImage` del enlace anterior
2. Dale permisos de ejecución: `chmod +x Boorie-1.53.1.AppImage`
3. Ejecuta: `./Boorie-1.53.1.AppImage`

#### Windows
1. Descarga `Boorie-Setup-1.53.1.exe` del enlace anterior
2. Ejecuta el instalador y sigue el asistente
3. Inicia Boorie desde el Menú Inicio o el acceso directo del Escritorio

### 🔗 Todas las Versiones
Ver todas las versiones disponibles: [**GitHub Releases**](https://github.com/Boorie-AI/boorie_cliente/releases)

## 🛠️ Configuración de Desarrollo

### Requisitos Previos
- Node.js 18+ y npm
- Python 3.10 – 3.13 con pip (la 3.14 no sirve todavía: WNTR no publica paquete para ella)
- Git

### Instalación

1. **Clonar el repositorio**
   ```bash
   git clone https://github.com/your-username/boorie_cliente.git
   cd boorie_cliente
   ```

2. **Instalar dependencias**
   ```bash
   npm install
   ```

3. **Configurar entorno Python para WNTR**
   ```bash
   ./setup-python-wntr.sh
   ```

4. **Configurar variables de entorno**
   ```bash
   cp .env.example .env
   # Editar .env con tu configuración
   ```

5. **Inicializar base de datos**
   ```bash
   npm run db:generate
   npm run db:push
   ```

6. **Iniciar entorno de desarrollo**
   ```bash
   npm run dev
   ```

## 🛠️ Desarrollo

### Scripts Disponibles

| Comando | Descripción |
|---------|-------------|
| `npm run dev` | Iniciar entorno de desarrollo completo |
| `npm run dev:vite` | Solo frontend (http://localhost:3000) |
| `npm run dev:electron` | Solo Electron |
| `npm run build` | Construir frontend y Electron |
| `npm run build:app` | Crear paquetes distribuibles |
| `npm run dist` | Crear paquetes distribuibles (DMG/NSIS/AppImage) |
| `npm run lint` | Ejecutar verificaciones ESLint |
| `npm run lint:fix` | Auto-corregir problemas ESLint |
| `npm run typecheck` | Verificación de tipos TypeScript |

### Comandos de Base de Datos

| Comando | Descripción |
|---------|-------------|
| `npm run db:generate` | Generar cliente Prisma |
| `npm run db:push` | Enviar cambios de esquema |
| `npm run db:migrate` | Ejecutar migraciones de base de datos |

### Comandos Python/WNTR

| Comando | Descripción |
|---------|-------------|
| `./setup-python-wntr.sh` | Configuración inicial entorno WNTR |
| `./activate-wntr.sh` | Activar entorno WNTR |
| `./run-with-wntr.sh` | Ejecutar comandos en entorno WNTR |
| `./check-python-wntr.js` | Verificar instalación WNTR |

## 🏗️ Arquitectura

### Stack Tecnológico
- **Frontend**: React 18 + TypeScript + Vite + TailwindCSS
- **Gestión de Estado**: Zustand + React Context
- **Componentes UI**: Primitivos Radix UI
- **Backend**: Electron 45 + TypeScript + Prisma ORM
- **Base de Datos**: SQLite con soporte de encriptación
- **Analíticas**: Integración Microsoft Clarity
- **Hidráulica**: Integración Python WNTR
- **Visualización**: vis-network + Mapbox
- **Build**: Vite + scripts de build Electron personalizados

### Estructura del Proyecto
```
boorie_cliente/
├── backend/              # Lógica de negocio backend
│   ├── models/           # Modelos de datos
│   └── services/         # Servicios principales
│       └── hydraulic/    # Servicios específicos hidráulicos
├── electron/             # Proceso principal Electron
│   ├── handlers/         # Manejadores IPC por dominio
│   └── services/         # Servicios del sistema
├── src/                  # Frontend React
│   ├── components/       # Componentes UI
│   │   ├── hydraulic/    # Componentes ingeniería hidráulica
│   │   └── ui/           # Componentes UI reutilizables
│   ├── services/         # Servicios frontend
│   ├── stores/           # Gestión estado Zustand
│   └── types/            # Definiciones TypeScript
├── prisma/               # Esquema base de datos
├── rag-knowledge/        # Base de conocimiento hidráulico
│   ├── hydraulics/       # Documentación técnica
│   ├── regulations/      # Estándares regionales
│   └── best-practices/   # Guías de industria
└── venv-wntr/           # Entorno Python WNTR
```

## 🔧 Configuración

### Variables de Entorno

Crear un archivo `.env` en el directorio raíz:

```env
# Analíticas Microsoft Clarity
VITE_CLARITY_PROJECT_ID=tu_proyecto_clarity_id
VITE_CLARITY_ENABLED=true

# Configuración Mapbox
VITE_MAPBOX_ACCESS_TOKEN=tu_token_mapbox
VITE_DEFAULT_MAP_LNG=-70.9
VITE_DEFAULT_MAP_LAT=42.35
VITE_DEFAULT_MAP_ZOOM=9

# Configuración Python
PYTHON_PATH=/ruta/a/python/con/wntr

# Configuración OAuth (Opcional)
MS_CLIENT_ID=tu_microsoft_client_id
GOOGLE_CLIENT_ID=tu_google_client_id
GOOGLE_CLIENT_SECRET=tu_google_secret
```

### Configuración Proveedores AI

Configura tus proveedores AI en los ajustes de la aplicación:

1. **OpenAI**: Requiere clave API
2. **Anthropic Claude**: Requiere clave API
3. **Google Gemini**: Requiere clave API
4. **OpenRouter**: Requiere clave API
5. **Ollama**: Requiere instalación local

## 🌊 Características de Ingeniería Hidráulica

### Integración WNTR
- **Soporte de Archivos**: Importar/exportar archivos EPANET (.inp)
- **Tipos de Simulación**: Análisis hidráulico y de calidad de agua
- **Análisis de Red**: Topología, conectividad y análisis de componentes
- **Exportación de Resultados**: Formato JSON con datos completos

### Motor de Cálculo
- **Dimensionado de Tuberías**: Ecuaciones Darcy-Weisbach y Hazen-Williams
- **Análisis de Bombas**: Análisis de curvas y herramientas de selección
- **Cálculos de Tanques**: Cómputos de volumen y dimensionado
- **Pérdida de Carga**: Cálculos completos de pérdida por fricción

### Estándares Regionales
- **México**: Normas NOM y regulaciones
- **Colombia**: Estándares técnicos y mejores prácticas
- **España**: Normas UNE y regulaciones
- **Internacional**: ISO y otros estándares globales

## 📊 Analíticas y Monitoreo

### Integración Microsoft Clarity
- **Comportamiento del Usuario**: Seguimiento completo de interacciones
- **Métricas de Rendimiento**: Monitoreo de rendimiento de aplicación
- **Seguimiento de Errores**: Detección y reporte de errores en tiempo real
- **Eventos Personalizados**: Seguimiento especializado para operaciones hidráulicas

### Eventos Rastreados
- Cálculos y simulaciones hidráulicas
- Operaciones de análisis WNTR
- Importaciones y exportaciones de archivos
- Actividades de gestión de proyectos
- Interacciones de chat AI
- Ocurrencias de errores y problemas del sistema

## 🔒 Características de Seguridad

- **Aislamiento de Contexto**: Arquitectura Electron segura
- **Almacenamiento Encriptado**: Encriptación de claves API y datos sensibles
- **Integración OAuth**: Autenticación segura con proveedores principales
- **Política de Seguridad de Contenido**: CSP estricta para seguridad web
- **Seguridad IPC**: Comunicación inter-proceso tipo-segura

## 🌍 Internacionalización

Soporte para múltiples idiomas:
- **Inglés** (predeterminado)
- **Español (ES)**
- **Catalán (CA)**

La terminología técnica está localizada para los estándares de ingeniería de cada región.

## 🧪 Pruebas

### Archivos de Prueba
- Archivos de prueba WNTR en `test-files/`
- Guías de pruebas visuales incluidas
- Redes de ejemplo para validación

### Ejecutar Pruebas
```bash
# Pruebas de funcionalidad WNTR
python test-files/test-wntr-complete.py

# Con entorno WNTR
./run-with-wntr.sh python test-files/test-wntr-complete.py
```

## 📦 Construcción y Distribución

### Build de Desarrollo
```bash
npm run build
```

### Distribución de Producción
```bash
npm run dist
```

### Builds Específicos por Plataforma
- **macOS**: Instalador DMG
- **Windows**: Instalador NSIS  
- **Linux**: AppImage

## 🤝 Contribuir

1. Hacer fork del repositorio
2. Crear rama de característica (`git checkout -b feature/caracteristica-increible`)
3. Commit de cambios (`git commit -m 'Añadir característica increíble'`)
4. Push a la rama (`git push origin feature/caracteristica-increible`)
5. Abrir Pull Request

### Guías de Desarrollo
- Seguir mejores prácticas TypeScript
- Usar componentes UI existentes de Radix UI
- Mantener mejores prácticas de seguridad Electron
- Añadir pruebas para nuevos cálculos hidráulicos
- Actualizar documentación para nuevas características

## 📄 Licencia

Este proyecto está licenciado bajo la Licencia MIT - ver el archivo [LICENSE](LICENSE) para detalles.

## 🙏 Reconocimientos

- **Equipo WNTR**: Water Network Tool for Resilience
- **Equipo Electron**: Aplicaciones de escritorio multiplataforma
- **Equipo React**: Biblioteca de interfaz de usuario
- **Comunidad de Ingeniería Hidráulica**: Experiencia del dominio y retroalimentación

## 📞 Soporte

Para soporte y preguntas:
- 📧 Email: support@boorie.com
- 💬 Discord: [Comunidad Boorie](https://discord.gg/boorie)
- 📖 Documentación: [GitHub Wiki](https://github.com/your-username/boorie_cliente/wiki)
- 🐛 Problemas: [GitHub Issues](https://github.com/your-username/boorie_cliente/issues)

## 📚 Documentación Adicional

### Wiki Multiidioma
- 🇺🇸 [English Documentation](docs/wiki/en/Home.md)
- 🇪🇸 [Documentación en Español](docs/wiki/es/Home.md)
- 🏴󠁥󠁳󠁣󠁴󠁿 [Documentació en Català](docs/wiki/ca/Home.md)

---

**Hecho con ❤️ para Ingenieros Hidráulicos**