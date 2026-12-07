# Changelog

Todas las versiones liberadas de Boorie Cliente. El formato sigue
[Keep a Changelog](https://keepachangelog.com/es-ES/1.1.0/) y el versionado es
[SemVer](https://semver.org/lang/es/).

La entrada superior debe coincidir con la versión de `package.json`. Cómo se publica una
versión —qué ficheros hay que tocar y qué comprobar en los artefactos— está en
`docs/PROCESO_DE_RELEASE.md`; por qué el historial vive aquí, en
`docs/ACERCA_DE_HISTORIAL_VERSIONES.md`.

## [1.53.1] - 2026-12-07

Arreglo del arranque de la base de conocimiento en una instalación nueva.

- **La base de conocimiento arranca una sola vez.** En la primera apertura, con la carpeta de
  datos vacía, Boorie preparaba Milvus dos veces a la vez: cada colección se intentaba crear
  por partida doble, el registro se llenaba de errores «File exists» y la de conversaciones
  podía no cargarse. Ya se prepara una sola vez.

## [1.53.0] - 2026-12-07

La curva de fragilidad sísmica acepta la Intensidad de Mercalli Modificada (IMM), para las zonas que solo tienen mapas de intensidad.

- **Curva de fragilidad en IMM.** Hasta ahora la intensidad sísmica solo podía darse en PGV o
  en PGA, y en muchos países de América Latina y el Caribe lo único que hay son mapas de
  intensidad de Mercalli. Ahora se puede elegir «IMM (Mercalli Mod.)» y la curva va de IV a X
  por defecto, con el eje rotulado en números romanos. Cada grado se convierte a velocidad del
  suelo (PGV) con Worden et al. (2012) y la curva se calcula ahí, así que IMM VII da lo mismo
  que los ~20 cm/s a los que equivale. Al pasar por un punto se ve el grado y ese PGV, y el CSV
  lo lleva en una columna. La conversión está ajustada con sismos de California y puede
  desviarse en torno a un grado: la metodología lo dice, y la curva sigue necesitando la
  validación de un experto. En IMM no se evalúan tanques ni bombas.
- **Con la curva en PGV, arriba se lee la IMM equivalente**, para quien piensa en grados de
  Mercalli.
- **La curva de fragilidad, en el idioma de la aplicación.** El texto de presentación, los
  ejes de la gráfica y las cabeceras del CSV salían siempre en castellano, y la presentación
  decía «ALA (2001)» aunque estuviera elegido HAZUS. Ahora siguen el idioma elegido y nombran
  el modelo que se usa.
- **El asistente también entiende la IMM.** Si se le pide la curva para «intensidad VII» o
  «Mercalli», la calcula en IMM y avisa de que la conversión es aproximada.
- **Seguridad:** `i18next` 26.7.2, que corrige una vulnerabilidad moderada
  (GHSA-6jcc-5g8w-32mx).

## [1.52.0] - 2026-11-10

WNTR vuelve a instalarse en equipos nuevos, en Mac Boorie avisa de que hay una versión nueva y, al salir, se pide la encuesta de uso.

- **WNTR vuelve a instalarse en una instalación nueva.** Desde el 1 de noviembre, al preparar
  el entorno de Python en un equipo nuevo, WNTR no llegaba a cargar y la red hidráulica no
  funcionaba: una de sus dependencias dejó de traer un paquete que WNTR necesita sin
  declararlo. Ahora Boorie lo instala aparte. Los entornos que ya funcionaban no se ven
  afectados, y uno que se quedó a medias se arregla al volver a preparar el entorno.
- **En Mac, Boorie avisa de que hay una versión nueva.** Allí no se actualiza sola, y hasta
  ahora nadie se enteraba de que había otra versión. Ahora, al abrirla, sale un aviso con la
  versión nueva y un enlace a su página para descargar el `.dmg`. Si el Mac ya no puede
  instalarla —una versión que pide un macOS más reciente—, no se avisa.
- **Encuesta de uso al salir.** Al salir de Boorie se pide la encuesta de uso, con un aviso de
  que la aplicación no usa las respuestas: solo sirven para conocer a quienes la descargan. Se
  envía como issue en GitHub y se vuelve a pedir en cada salida hasta que el issue aparece
  publicado.
- **Seguridad:** `follow-redirects` 1.16.3, que corrige una vulnerabilidad alta
  (GHSA-mrwp-f3q8-3g9p).

## [1.51.0] - 2026-10-29

Boorie pasa a Electron 45, con parches de seguridad hasta la primavera de 2027, y los diálogos de abrir y guardar recuerdan la última carpeta. En Mac hace falta macOS 13 o posterior.

- **Electron 45.** La versión de Electron que llevaba Boorie, la 42, ya no recibe parches de
  seguridad. La 45 los recibirá hasta la primavera de 2027 y ya no confía en unos certificados
  de eMudhra que fueron comprometidos.
- **En Mac hace falta macOS 13 (Ventura) o posterior.** Electron 45 ya no funciona en macOS 12:
  ahí Boorie 1.50.1 sigue funcionando, pero esta versión no se puede instalar.
- **Los diálogos de abrir y guardar recuerdan la última carpeta.** Al cargar varias redes o
  documentos seguidos, cada diálogo se abre donde estaba el anterior, y lo que se exporta se
  propone en esa misma carpeta. Al abrir la aplicación empiezan en Descargas.
- **Las sesiones de Google y Microsoft se guardan cifradas con el llavero del sistema.** En
  Windows y Linux se guardaban sólo codificadas, porque Boorie preguntaba por el llavero antes
  de que estuviera disponible. Las sesiones ya iniciadas siguen valiendo y quedan cifradas la
  próxima vez que se renueven.

## [1.50.1] - 2026-10-29

En una instalación nueva, los proveedores de IA ya aparecen desde el primer arranque.

- **Los proveedores de IA aparecen desde el primer arranque.** De vez en cuando, la primera vez
  que se abría Boorie tras instalarlo, «Configuración de IA» salía sin ningún proveedor —ni
  OpenAI, ni Anthropic, ni NVIDIA, ni Ollama— y no había dónde poner una clave ni qué modelo
  elegir. Se arreglaba solo al volver a abrir la aplicación. Ahora la base de datos se prepara
  de una vez y los proveedores se crean siempre en el primer arranque. El mismo fallo podía
  hacer que, en esa primera sesión, no se guardara algún ajuste.

## [1.50.0] - 2026-10-28

Las redes guardadas por EPANET en Windows con acentos ya cargan, y las que usan Darcy-Weisbach o tienen válvulas PBV o GPV se simulan como son. Boorie pregunta antes de cerrarse, se ve entera en pantallas pequeñas y dibuja las flechas de caudal del tamaño del nudo, y en Windows la base de conocimiento ya no se queda sin servicio tras un cierre desafortunado.

- **Una red guardada por EPANET en Windows con algún acento ya carga.** Bastaba una «ó» en un
  comentario del `.inp` —«Patrón de Inyección»— para que «Cargar red hidráulica» se quedara en
  `'utf-8' codec can't decode byte 0xf3` y no se viera nada de la red. Ahora se lee en la
  codificación en que se guardó, y un nudo con «ñ» en el nombre conserva su nombre en todos los
  análisis.
- **Las redes con Darcy-Weisbach se simulan con Darcy-Weisbach.** El motor de simulación no
  admite esa fórmula, y Boorie la cambiaba por Hazen-Williams sin decirlo: en la simulación, con
  una conversión aproximada de la rugosidad; en escenarios, resiliencia y energía, leyendo la
  rugosidad en milímetros como si fuera la C de Hazen-Williams. Las presiones y caudales salían
  con éxito y no eran los de la red. Ahora esas redes se resuelven con EPANET, que sí la admite.
- **Las válvulas PBV y GPV se simulan.** Una red con una válvula rompedora de presión (PBV) no
  se podía simular, y una de propósito general (GPV) se sustituía en silencio por una tubería de
  1 m. Esas redes también van por EPANET y cada válvula hace lo que dice su consigna o su curva.
  Las PRV, PSV, FCV y TCV siguen como estaban.
- **Un sistema de coordenadas equivocado ya no bloquea el mapa.** Declarar, por ejemplo,
  EPSG:4326 sobre una red en coordenadas UTM hace que los metros se lean como grados; el mapa
  fallaba al intentar dibujarla y, como el sistema se guarda con la red, volvía a fallar cada
  vez que se abría, sin dejar llegar al selector para corregirlo. Ahora no la dibuja, avisa de
  que con ese sistema la red cae fuera del planeta y deja elegir otro.
- **El sistema de coordenadas se puede declarar una vez por proyecto.** El `.inp` no dice en qué
  sistema están sus coordenadas, y había que elegirlo red a red al abrir cada una en el mapa.
  Ahora el proyecto tiene un campo «Sistema de coordenadas de las redes»: todas sus redes se
  abren ya situadas con él, salvo las que tengan uno propio.
- **El aviso de que la red cae fuera del país del proyecto ya salta.** El proyecto guarda el
  país por su nombre y la comprobación lo buscaba por código, así que no avisaba nunca. La lista
  de países incluye ahora Ecuador, Bolivia, Brasil, Costa Rica, Guatemala, Portugal y Estados
  Unidos, y al editar el proyecto el país se elige de la lista.
- **Las listas desplegables se leen en el tema oscuro.** Las opciones salían en blanco sobre
  blanco y sólo se veían al pasar el ratón por encima.
- **Un paso hidráulico de `0:00` ya no hace eterna la simulación.** EPANET lo interpreta como
  el paso de patrones o el de informe, el menor, pero el motor de Boorie lo tomaba como un
  segundo: un día eran 86.400 pasos, y el análisis de fallo de una red de 6.700 nudos se cortaba
  a los tres minutos con «Resilience analysis timeout». Ahora se resuelve como en EPANET y tarda
  medio minuto.
- En esas redes, un escenario con **fugas** avisa de que no se puede combinar con ellas —EPANET
  no modela fugas— en lugar de dar una cifra. En los resultados de energía y de población
  afectada, la trazabilidad dice qué motor resolvió la red.
- **Boorie pregunta antes de cerrarse.** Bastaba un clic de más en la «x» de arriba a la
  derecha —o Ctrl+Q, Alt+F4 o cerrar desde la barra de tareas— para salir de golpe y perder la
  red abierta y la simulación o respuesta que estuviera en marcha. Ahora aparece «¿Salir de
  Boorie?»: «Salir» cierra como antes, y «Cancelar», Escape o pulsar fuera dejan todo como
  estaba (#278).
- **El panel derecho del visor se vuelve a abrir.** Al ocultarlo, el botón para mostrarlo de
  nuevo quedaba cortado a media luna en el borde de la ventana y no se veía, sobre todo en
  Esquema. Ahora es una pestaña «<<» entera pegada al borde, como la del panel izquierdo, y el
  mapa ocupa el hueco que deja el panel en vez de dejar una franja vacía (#279).
- **La base de conocimiento ya no se queda sin servicio en Windows tras un cierre desafortunado.**
  Al cerrar Boorie, la base vectorial (Milvus) se terminaba a la fuerza, sin acabar de escribir
  lo pendiente. Si el cierre caía a mitad de una escritura, desde entonces Milvus se caía unos
  segundos después de cada arranque y el chat avisaba de «Milvus unavailable». Ahora Boorie le
  pide que pare y espera a que termine. El asistente de instalación actualiza `milvus-lite` a la
  3.2.2, que al arrancar descarta lo que quedó a medias en vez de caerse. Si Milvus se cae de
  todos modos, Boorie lo relanza hasta dos veces y deja en el registro dónde se cayó.
- Cuando la base vectorial (Milvus) no arranca, el motivo queda en el registro de Boorie
  (`main.log`). Antes solo salía por la consola, que en la app instalada no se guarda, y el
  aviso «Milvus unavailable» no se podía diagnosticar con el registro que manda el usuario.
- **Las flechas de sentido del caudal se ven en el mapa y en el esquema, del tamaño del nudo.**
  En el mapa no había ninguna; en el esquema eran de tamaño fijo, más grandes que los nudos, y en
  una red densa tapaban tuberías y nudos. Ahora cada tramo con resultados lleva una flecha en su
  centro que mide lo que el diámetro del nudo y crece o se achica con «Tamaño de nudo». En el
  mapa, al alejar, se ocultan las que se pisan y, al acercar, aparecen todas. El esquema separa
  los nudos lo suficiente para que, al acercarse, se distingan nudos, tramos y flechas.
- La barra del reproductor de la simulación ya no monta el selector de velocidad encima del
  panel derecho, y sus botones tienen nombre para el lector de pantalla.
- **Boorie se ve entera en pantallas pequeñas.** En la ventana de 1200×800 con la que abre, el
  chat se salía por la derecha y dejaba fuera el menú ⋯ y el botón de copiar. En el visor de red,
  el panel derecho y el botón para volver a abrirlo caían fuera de la ventana. A 800×600,
  «Ayuda y comentarios» quedaba por debajo del borde. Ahora todo cabe: la cabecera del chat y la
  del visor pasan a dos líneas cuando hace falta, la barra lateral hace scroll y, por debajo de
  1100 px de ancho, el panel derecho del visor arranca plegado.
- **El mapa aparece aunque al abrir la red no hubiera sitio para él.** Con la ventana estrecha y
  los dos paneles abiertos, el mapa se quedaba en «El mapa no cabe donde está» aunque después se
  plegara un panel. Ahora se dibuja, con la red, en cuanto tiene hueco.
- **La calculadora se adapta al tamaño de la ventana.** Con tres columnas fijas, a 1200 px a los
  datos de entrada les quedaban unos 170 px y a 800 px no se veían. Ahora la letra y los
  márgenes se ajustan al ancho, y en ventanas estrechas los resultados aparecen debajo de los
  datos y se desplazan a la vista al calcular.
- **Un solo formulario para crear proyectos.** El de la vista Proyectos no pedía ni ubicación ni
  sistema de coordenadas; ahora es el mismo que el del menú del chat.
- **El sistema de coordenadas de un proyecto existente se cambia desde el visor de red.** Antes
  solo se podía elegir al crear el proyecto. Bajo el sistema de la red aparece el del proyecto,
  con «cambiar», y al reabrir el selector se ve cuál está elegido.
- **El selector de coordenadas propone los sistemas del país del proyecto.** Elegir Ecuador no
  cambiaba nada: la lista seguía empezando por Colombia y el UTM 17S había que buscarlo. Ahora
  salen primero los sistemas nacionales y los husos UTM del país.
- **El aviso al salir solo habla de la red abierta cuando hay una.** Desde el chat o la
  calculadora decía «Se cerrará la red abierta» sin ninguna red abierta.
- El botón «Aplicar» del selector de coordenadas ya se traduce al inglés y al catalán, el texto
  «Sin declarar» se lee bien en el tema claro, las unidades del fichero salen traducidas
  («pies», no «feet») y los dos botones que pliegan los paneles del visor dicen cuál pliegan.
- En el visor de red, los campos de duración, paso de tiempo y calidad del agua y los
  interruptores de capas y de etiquetas tienen nombre para el lector de pantalla, y se activan
  pulsando también su texto, no solo el control.

## [1.49.0] - 2026-10-04

Con el servicio en la nube saturado la pantalla dice que se está esperando, el idioma de Configuración y el de la aplicación ya no se contradicen, y un enlace en una respuesta ya no puede sacar a Boorie de la aplicación.

- **Con el servicio en la nube saturado, la pantalla dice que se está esperando.** Cuando
  NVIDIA, OpenAI, OpenRouter, Anthropic o Google están saturados, Boorie espera y vuelve a
  intentarlo hasta cuatro veces, y durante esa espera —de hasta medio minuto— sólo se veía «La
  IA está pensando…». Ahora debajo aparece, por ejemplo, «NVIDIA está saturado; se vuelve a
  intentar en 8 s (2 de 4)», con la cuenta atrás, y desaparece en cuanto empieza a llegar la
  respuesta.
- **El idioma de Configuración y el de la aplicación ya no se contradicen.** Podía pasar que el
  selector de idioma dijera «Català» y la aplicación saliera en castellano, o que en un equipo
  con el sistema en inglés el selector dijera «Español» y todo apareciera en inglés; además, las
  respuestas seguían el idioma del selector, no el que se veía. Ahora manda siempre el idioma
  elegido en Configuración. La primera vez que se abre Boorie se toma el idioma del sistema si es
  castellano, catalán o inglés (si no, castellano), y se queda guardado como elección.
- **Un enlace en una respuesta ya no puede sacar a Boorie de la aplicación.** Un enlace en el
  texto de una respuesta o de un documento podía llevar la ventana de Boorie a una página
  externa, o pedir al sistema que abriera un fichero local o el enlace de otra aplicación. Ahora
  las páginas web y el correo se abren en el navegador y el cliente de correo del sistema, y lo
  demás se bloquea.
- **El informe de «Ayuda y comentarios» ya no se llena de avisos que no son fallos.** Al marcar
  «Incluir información técnica», los últimos avisos de la app incluían casi siempre que el inicio
  de sesión con Microsoft o con Google no estaba configurado, algo normal porque es opcional. Esos
  avisos ocupaban el sitio de los que sí explican el problema —el informe se recorta para caber
  en el enlace de GitHub— y hacían pensar en un fallo de configuración. Ahora ya no salen como
  avisos ni entran en el informe.

## [1.48.0] - 2026-10-04

La respuesta de los modelos en la nube se ve mientras se escribe, también con un proyecto abierto; la búsqueda en tus documentos puede hacerse en NVIDIA desde Configuración, y una respuesta larga, cortada o con el servicio saturado ya no se pierde.

- **Con los modelos en la nube, la respuesta se ve mientras se escribe.** Con NVIDIA, OpenAI,
  OpenRouter, Anthropic y Google había que esperar a que terminara entera —a veces varios
  minutos— sin ver nada. Ahora el texto aparece a medida que llega, como con el modelo local, y
  ya limpio: las páginas que no respaldan las fuentes no llegan a mostrarse. Mientras se revisa
  contra el documento, la respuesta se queda en pantalla y el «Revisando…» va debajo.
- **Con un proyecto abierto, la respuesta también se ve mientras se escribe.** Con un proyecto
  y su red cargada, el modelo puede consultar la red antes de responder, y en ese caso la
  respuesta aparecía de golpe al final, aunque se usara un modelo en la nube. Ahora se ve crecer
  igual que sin proyecto: mientras el modelo consulta la red no se muestra nada a medias, y en
  cuanto empieza a responder el texto va apareciendo. Las preguntas de escenario o de ahorro de
  energía, en las que Boorie propone simular antes de dar cifras, siguen apareciendo de una vez.
- **La búsqueda en tus documentos también puede hacerse en NVIDIA, desde Configuración.** Antes
  sólo la respuesta podía escribirla un modelo en la nube: reformular la pregunta y decidir qué
  fragmentos sirven se hacía siempre en este equipo, y en un portátil sin GPU era la parte lenta
  —más de dos minutos por pregunta—. Ahora, en Configuración → Configuración de IA, «Dónde se
  procesa la búsqueda» permite elegir NVIDIA, con la misma clave que ya usa el chat y tras dar el
  consentimiento para enviarle los datos. Si falta la clave o el consentimiento, Configuración lo
  avisa y la búsqueda sigue en este equipo.
- **Con un modelo de NVIDIA, las preguntas en castellano encuentran lo que buscan en un libro en
  inglés.** Con el modelo local Boorie busca también con términos en el idioma del documento
  —«step drawdown test» para una prueba escalonada—, pero con un modelo en la nube esa ayuda no se
  usaba. Ahora también se usa con NVIDIA.
- **Con el servicio en la nube saturado, la respuesta espera en vez de perderse.** Cuando NVIDIA
  (u OpenAI, OpenRouter o Anthropic) contestaba que estaba saturado o que se habían hecho
  demasiadas peticiones, la pregunta se quedaba sin respuesta. Ahora Boorie espera unos segundos
  y vuelve a pedirla, hasta cuatro veces, igual que ya hace la búsqueda.
- **Si NVIDIA pide esperar, Boorie espera y reintenta.** Cuando la API rechaza peticiones por ir
  demasiado deprisa, la búsqueda espera lo que pide y lo vuelve a intentar; si aun así no puede
  evaluar algún fragmento, lo conserva y queda anotado en el registro.
- **Una respuesta cortada por largo o por tiempo se conserva y lo dice.** Si el modelo agotaba
  lo que puede escribir de una vez, la respuesta acababa a media frase sin ningún aviso; y si se
  pasaba el tiempo máximo con parte ya escrita, se tiraba y solo quedaba el mensaje de que había
  tardado demasiado. Ahora se guarda lo que llegó con un aviso que explica por qué está
  incompleta.
- **Un error del servicio en la nube a mitad de una respuesta ya no la da por completa.** Si
  NVIDIA, OpenAI u OpenRouter mandaban un error cuando ya habían escrito parte de la respuesta,
  lo recibido se mostraba como si estuviera entera, sin ningún aviso; con Anthropic se perdía
  todo. Ahora se ve lo que llegó con el aviso de respuesta incompleta, como cuando el modelo deja
  de responder.
- **Cada modelo en la nube responde con el largo que admite.** A todos se les pedía lo mismo, y
  los modelos antiguos que admiten menos —Claude 3 Haiku y Opus, GPT-4 Turbo, GPT-4— rechazaban
  la pregunta con un error. Ahora a cada uno se le pide lo que admite, tomado de su proveedor al
  probar la clave o, si no lo da, de una tabla. Nemotron Ultra puede escribir el doble antes de
  cortarse, así que sus respuestas largas llegan enteras más a menudo.
- **Sin documento adjunto, la documentación que se le pasa al modelo cabe en lo que admite.**
  Con muchas fuentes de la base de conocimiento y un modelo local pequeño, se le mandaban todas
  aunque no le cabían, y el modelo perdía parte de la pregunta o de las fuentes sin que se viera.
  Ahora entran las que caben, y la respuesta dice cuántas se quedaron fuera.
- **Con el modelo local, ya no se pierden trozos de la respuesta.** Si un fragmento de lo que
  enviaba Ollama llegaba partido por la red, ese texto desaparecía de la respuesta en pantalla,
  y con él alguna tilde o «ñ» partida. Ahora se recompone antes de mostrarlo.

## [1.47.0] - 2026-10-03

La conversación entera se copia de un clic para pegarla en Word o en el Bloc de notas, una respuesta de NVIDIA que se corta ya no se pierde, y los proveedores en la nube sólo quedan activos con una clave que funciona.

- **Copiar la conversación entera, para pegarla en Word.** Copiar el chat estaba escondido en el
  menú ⋯ de la cabecera, y lo que se pegaba era el markdown en bruto, con «User» y «Assistant» en
  inglés y el texto completo de los documentos adjuntos. Ahora hay un botón a la vista en la
  cabecera del chat que dice «Copiado» al pulsarlo.
  - En Word se pega con formato: negritas, listas, tablas con bordes y las fórmulas en texto
    legible, como `C = (S_n/Q_n - S_(n-1)/Q_(n-1))/(2(Q_n + Q_(n-1)))`. En el Bloc de notas, como
    texto limpio.
  - Los autores van como «Usuario» y «Asistente», en el idioma de la aplicación; de un documento
    adjunto sólo va el nombre, y al final el mismo aviso que lleva la exportación.
- **Con NVIDIA, una respuesta que se corta ya no se pierde.** Si el modelo dejaba de responder a
  mitad de una respuesta larga, se tiraba todo lo que ya había escrito y la pregunta se repetía
  desde cero, con otra espera de varios minutos. Ahora se muestra lo que llegó hasta el corte, con
  un aviso de que la respuesta quedó incompleta. Sólo se vuelve a intentar si no había llegado
  nada.
- **Los proveedores en la nube sólo quedan activos con una clave que funciona.** Configuración
  enseñaba OpenAI y Anthropic activos sin ninguna clave, y en la base cada proveedor estaba dos
  veces. Ahora cada uno sale una sola vez y queda apagado hasta que «Probar» acepta su clave; uno
  apagado no aparece en ningún selector.
  - Al abrir esta versión se corrige solo: se apagan los que no tienen clave y, si el modelo que
    redacta era de uno de ellos, vuelve a automático. NVIDIA, con su clave, sigue como estaba.
- **Anthropic, OpenAI, OpenRouter y Google redactan como NVIDIA.** «Probar» comprueba la clave
  contra su servicio y distingue una clave no válida, la falta de crédito, la falta de red y el
  servicio caído; los modelos salen de tu cuenta; las respuestas largas llegan enteras y, si el
  servicio deja de responder, se conserva lo que llegó. La búsqueda en tus documentos se sigue
  haciendo con Ollama o NVIDIA.

## [1.46.0] - 2026-10-03

Con NVIDIA responde Nemotron Ultra y cita lo que de verdad ha leído, las respuestas largas llegan enteras, las claves de la nube se guardan cifradas y nada sale a un modelo externo sin tu consentimiento.

- **Las claves de los proveedores en la nube se guardan cifradas.** Antes estaban tal cual en
  `hydraulic.db`, y cualquiera con el fichero o con una copia de la base las tenía. Ahora se
  cifran con el llavero del sistema (Windows, macOS y, en Linux, GNOME Keyring o KWallet), y
  las que ya había se cifran solas la primera vez que se abre esta versión.
  - Configuración ya no enseña la clave guardada: dice si hay una, si está cifrada y sus cuatro
    últimos caracteres. Para cambiarla se pega la nueva y se pulsa «Guardar».
  - Una base copiada de otro equipo no trae las claves utilizables: Configuración avisa y pide
    pegarlas otra vez.
  - En un Linux sin llavero, la clave se usa sólo mientras Boorie está abierto, salvo que se
    elija «Guardar sin cifrar en este equipo», que explica el riesgo antes.
- **Nada sale a un modelo externo sin tu consentimiento.** La primera vez que eliges un modelo
  de un proveedor en la nube, Boorie dice qué datos le enviará (la pregunta, el historial, el
  adjunto, los fragmentos de tus documentos y el contexto de la red y del proyecto) y a quién.
  Si ya lo tenías elegido de una versión anterior, te lo pregunta al enviar la primera pregunta.
  Si no lo aceptas, sigue respondiendo el modelo local. Se puede retirar en Configuración →
  Configuración de IA, y mientras una conversación usa la nube se ve en su cabecera y en cada
  respuesta. Vale también para el juez de guardrails de NVIDIA y los embeddings de OpenAI.
- **Una sola clave de NVIDIA.** Guardrails usa la del proveedor NVIDIA de «Proveedores API»; ya
  no hay que pegarla dos veces.

- **Con NVIDIA responde Nemotron Ultra, y cita lo que de verdad ha leído.** El modelo principal
  pasa de `nemotron-3-super` a `nemotron-3-ultra`: con la misma pregunta sobre un libro adjunto,
  super se equivocaba en las fórmulas y ultra las daba bien. Para que no invente:
  - Cada fragmento de un libro adjunto llega al modelo con su página impresa, «[p. 78]»,
    sacada de las cabeceras del propio libro. Antes el modelo la deducía y fallaba por una o por
    doce páginas.
  - Sólo se conservan las páginas citadas que están entre las que el modelo leyó, y una ecuación
    o tabla citada que no está en lo leído se marca «[no está en lo que se ha leído del
    documento]».
  - El agente tiene una regla nueva: lo que no salga del documento lo dice como práctica general,
    sin atribuírselo.
  - De un libro adjunto entra más (el tope en la nube pasa de 32 000 a 48 000 tokens) y cada
    fragmento llega con el final de su frase. Antes se quedaban fuera pasajes clave, como el
    criterio de Walton para el coeficiente de pérdida del pozo, y el modelo se inventaba el umbral.
  - Las normas citadas que no están en lo leído (un «RD 849/1986» o una «NCh 3341» puestas como
    si exigieran la prueba) se marcan igual que las ecuaciones. Los apartados de la propia
    respuesta («Fórmula 6.3») ya no se toman por fórmulas del documento, y «(páginas indicadas)»
    ya no se borra como si fuera una página inventada.
  - Con un proveedor en la nube y un documento leído, la respuesta pasa por una segunda revisión
    contra los fragmentos, y lo que encuentra se añade al final, en «Revisión contra el
    documento», con la frase literal del documento que lo demuestra. Sólo se muestra lo que trae
    esa frase y se puede comprobar: sin el filtro, la mitad de lo que señalaba el revisor era
    falso; con él pasa mucho menos, aunque no todo lo que pasa es cierto, y por eso cada punto
    lleva la frase para comprobarlo. Añade unos 10-30 s a la respuesta.
  - En Ajustes, cada modelo enseña su id debajo del nombre, y el desplegable del chat también:
    «Nemotron (principal)» no decía qué modelo había detrás.

- **Las respuestas largas ya no se quedan a medias.** Con NVIDIA, un informe extenso se cortaba a
  media frase al llegar al tope de longitud de la respuesta, y parte de ese tope lo gasta el modelo
  razonando sin que se vea. El tope de NVIDIA pasa de 4096 a 8192 tokens, que cubre las respuestas
  largas de una vez. Si aun así se corta, Boorie le cita al modelo el final de lo que escribió, le
  pide que siga desde ahí y une los trozos, hasta dos veces, sin el título de «Continuación» ni las
  palabras que el modelo repite al retomar. Vale también para OpenAI y OpenRouter.
- **Una pregunta con un documento adjunto ya no se pierde al guardarla.** Mientras se buscaba en la
  base de conocimiento, la base no admitía escrituras, y la pregunta —que lleva el documento
  dentro— esperaba 5 s y fallaba: se veía en pantalla y no quedaba guardada. La base pasa a modo
  WAL, en el que leer no impide escribir, y la espera sube a 20 s.
- **Con NVIDIA cargado, una respuesta larga ya no se corta por tiempo.** La espera tenía un
  límite fijo de 240 s, y la misma pregunta sobre un libro adjunto tardó 122 s por la mañana y
  250 s por la tarde: se cortaba a unos segundos de terminar. Ahora la respuesta llega en
  streaming y sólo se corta si NVIDIA pasa 90 s sin mandar nada. Si aun así se corta, se
  reintenta una vez y el mensaje dice que el modelo tardó demasiado, en vez de «The operation was
  aborted due to timeout».
- **Las respuestas largas se guardan en la memoria de conversaciones.** Milvus rechazaba entero
  cualquier mensaje de más de 8192 caracteres, y las respuestas largas de NVIDIA pasan de 20 000.
  Ahora se guardan en trozos por párrafos.
- **Las citas de un documento adjunto ya no salen rotas.** Con un adjunto, Boorie daba por
  inventadas todas las páginas que citaba el modelo, también las correctas, y al quitarlas dejaba
  restos como «(ca‑78)» o paréntesis sin cerrar. Ahora una página impresa en lo que el modelo
  leyó del adjunto cuenta como respaldo, los rangos «pp. 77‑78» se tratan enteros y el «p.» de
  «cap.» ya no se toma por una cita.

- **«Probar» en NVIDIA comprueba de verdad la clave.** Hasta ahora daba «conectado» con cualquier
  texto en el campo, así que una clave mal pegada o caducada sólo se descubría al ver que el chat
  no respondía. Ahora la prueba pregunta a NVIDIA y dice qué pasa: clave no válida, crédito o
  límite de peticiones agotado, sin conexión o servicio caído. Si la clave no puede usar uno de
  los modelos con los que responde Boorie, lo avisa y ese modelo deja de ofrecerse en «Modelo que
  redacta las respuestas del chat».

## [1.45.0] - 2026-10-02

Un problema o una mejora se reportan desde la propia aplicación, con «Ayuda y comentarios», y el historial de Acerca de muestra la fecha correcta.

- **Reportar un problema o sugerir una mejora desde la propia aplicación.** Hasta ahora no había
  ningún canal dentro de Boorie: los fallos llegaban por correo o mensajes, sin versión ni sistema,
  y había que volver a preguntar. Ahora hay «Ayuda y comentarios» al pie de la barra lateral,
  desde cualquier pantalla, y en Configuración → Acerca de. Abre un formulario sencillo encima de
  lo que estés haciendo, sin perderlo. Al terminar, «Abrir en GitHub» deja el issue redactado con
  la plantilla del equipo, y «Copiar informe» lo copia para enviarlo por otro canal a quien no
  tenga cuenta de GitHub. Si marcas «Incluir información técnica», el reporte añade la versión, el
  sistema, Python, la pantalla en la que estabas y los últimos avisos de la aplicación, sin rutas
  personales ni correos. Antes de enviarlo puedes ver exactamente qué se mandará. El formulario
  avisa de que el reporte será público. También puedes copiar una captura de la pantalla para
  pegarla en GitHub. En Acerca de aparece además el sistema y la versión de Python que usa Boorie.
- **El historial de versiones de Acerca de muestra la fecha correcta y sin asteriscos.** En
  América cada versión aparecía con el día anterior —la v1.44.0, del 1 de octubre, decía
  «30 sept»— porque la fecha se leía como medianoche de Greenwich. Y las notas enseñaban los `**`
  y `*` con los que se escriben, en lugar de la negrita y la cursiva.

## [1.44.0] - 2026-10-01

«Instalar dependencias» vuelve a funcionar en el primer arranque, y en Linux el dock muestra el logo de Boorie.

- **«Instalar dependencias» vuelve a funcionar en el primer arranque.** La ventana «Preparando
  Boorie» salía a la vez que el aviso de «Antes de empezar» y se pintaba encima de él, pero el
  aviso seguía abierto debajo y se quedaba con todos los clics: el botón no hacía nada, no salía
  ningún progreso y `pymilvus` seguía pendiente, con lo que el RAG no podía indexar. Ahora el
  aviso sale primero y la ventana de Python aparece al aceptarlo. Además, si la instalación
  termina y algo sigue sin cargar, la ventana dice qué falta, por qué y dónde está el log, y el
  botón pasa a «Reintentar»; antes volvía a la lista de pendientes como si no hubiera pasado
  nada. Un fallo de `pymilvus` o `milvus-lite` ya no se anuncia como inofensivo, y la barra de
  progreso ya no se vacía con cada línea de pip.
- **En Linux, el dock muestra el logo de Boorie y no una rueda dentada.** GNOME 45 en adelante
  no usa el icono que publica la ventana: lo toma de un `.desktop` instalado, y el que lleva el
  AppImage dentro solo se instala con herramientas como AppImageLauncher. Ahora el AppImage
  instala su propio `.desktop` y su icono en `~/.local/share` al arrancar, y los rehace si se
  mueve o se actualiza. Además el `.desktop` del paquete decía `StartupWMClass=Boorie` cuando la
  ventana se identifica como `boorie`, y en el paquete la ventana buscaba su icono en una ruta
  que no existía, cosa que notan KDE, XFCE y Cinnamon.

## [1.43.0] - 2026-09-30

Con un documento adjunto y el modelo local, se lee más del documento y se busca con los términos que usa.

- **Con un documento adjunto y el modelo local, se lee más del documento.** Ollama cargaba
  cualquier modelo con 4096 tokens de contexto, y con qwen2.5:7b y un libro de 216 páginas
  llegaban al modelo 9 de sus 621 fragmentos. Ahora se le pide a cada modelo lo que admite, hasta
  8192: con qwen2.5, 23 fragmentos. nemotron-mini se queda en sus 4096.
- **Una pregunta en castellano sobre un documento en inglés se busca con los términos del
  documento.** Con la pregunta de un ingeniero sobre una prueba de bombeo a caudal variable, no
  llegaba al modelo ni la tabla de tiempos ni el capítulo que respondía: sus palabras no salen en
  un libro en inglés. Ahora un glosario de hidrogeología e hidráulica traduce los conceptos
  —«prueba a caudal variable» es un *step drawdown test*— y, si no basta, el propio modelo
  escribe consultas en el idioma del documento. Cada parte de la pregunta trae sus fragmentos y
  el modelo los recibe agrupados. En la misma prueba llegan la tabla de tiempos, la de diámetros
  y el capítulo de pérdidas en el pozo.
- **Dos palabras sueltas en común con la pregunta ya no pesan como el mejor fragmento.**
  «variable» en el código de un apéndice se llevaba el sitio del capítulo que respondía.

## [1.42.2] - 2026-09-28

Las partes de un documento adjunto se eligen por el capítulo o la tabla que se pregunta, y por significado.

- **«¿De qué habla el capítulo 4?» sobre un documento adjunto lee el capítulo 4.** Leía la
  portada: el documento estaba en inglés, «capítulo» no aparecía en él y el «4» no se buscaba, así
  que no coincidía nada y el modelo recibía el principio del libro. Ahora se buscan los capítulos,
  secciones, tablas, figuras y anexos por su número —en castellano, catalán e inglés, y también
  «capítulo IV» o «capítulo cinco»—, y llega al modelo su comienzo. Se distinguen del índice, de
  los números de página y de las tablas que llevan un número suelto encima.
- **Las partes de un documento adjunto se eligen también por significado.** Se elegían solo por
  las palabras de la pregunta, así que con una pregunta en castellano sobre un documento en inglés
  casi nunca coincidía nada. Ahora, al adjuntar un documento que no cabe entero, se prepara la
  búsqueda por significado —se ve el progreso y se puede preguntar mientras tanto; con un libro de unas
  200 páginas, poco más de un minuto la primera vez— y una pregunta por la «pérdida de
  carga» encuentra lo que el libro llama «well loss». El documento no se vuelve a preparar, ni
  después de reiniciar.

## [1.42.1] - 2026-09-28

Con un documento adjunto al chat, el documento va antes que la documentación.

- **Con un documento adjunto, el documento va antes que la documentación.** Las fuentes de la
  base de conocimiento entraban primero y el adjunto se quedaba con lo que sobraba: con el modelo
  local, de un escaneado de 5 páginas solo se leía 1 de sus 41 fragmentos. Ahora el documento
  reserva su sitio primero —en la misma prueba, 9 fragmentos— y las fuentes entran en lo que
  quede, empezando por las más relevantes. Si alguna se queda fuera, bajo la respuesta se dice
  cuántas.

## [1.42.0] - 2026-09-28

Los documentos adjuntos al chat llegan al modelo en lo que cabe, sin recortes a ciegas, y los PDF escaneados se leen con OCR.

- **Un documento largo adjunto al chat ya no se recorta sin avisar.** Se pegaba entero en el
  mensaje, y con el modelo local un PDF de 76 páginas llegaba recortado a menos del 2 %: la
  respuesta salía como si lo hubiera leído entero. Ahora, si el documento no cabe, el modelo lee
  los fragmentos más relacionados con la pregunta —también el encabezado de la tabla donde está
  la fila que se busca—, y bajo la respuesta se dice cuántos ha podido leer. Se puede seguir
  preguntando por el documento sin volver a adjuntarlo.
- **La burbuja del mensaje y el título de la conversación ya no muestran el documento entero.**
  Se ve la pregunta con una ficha con el nombre del archivo, también en las conversaciones
  guardadas antes; el título sale de la pregunta.
- **Con un documento adjunto, la documentación se consulta con la pregunta, no con el
  documento.** Las fuentes que traía no tenían que ver, y la respuesta terminaba diciendo que era
  una traducción del inglés aunque saliera del adjunto, que estaba en castellano.
- **Los PDF escaneados se leen con OCR**, al adjuntarlos al chat y al subirlos a la base de
  conocimiento, sin conexión y en castellano e inglés. Se ve el progreso página a página, que
  puede llevar unos diez segundos cada una. Si el escaneo es tan malo que no se puede fiar de sus
  cifras, no se usa y se dice por qué; si se usa, la ficha del adjunto lo indica con su
  confianza, y la respuesta avisa de que las cifras salen de un escaneado. Hasta 60 páginas.
- **Adjuntar o subir un PDF del que no se saca texto dice por qué.** En el chat no pasaba nada,
  y en la base de conocimiento aparecía un aviso de error vacío.

## [1.41.0] - 2026-09-25

El chat insiste en consultar la documentación antes de responder sin ella, y el tema claro llega a «Mis Proyectos» y al visor de la red.

- **Con la base de conocimiento activa, el chat ya no se rinde a los 15 segundos de buscar en la
  documentación.** Con el equipo justo de memoria, la búsqueda tardaba más de eso, se cortaba, y
  la pregunta salía sólo con el conocimiento general del modelo; bajo la respuesta ponía «no se
  encontró información relevante», así que parecía que la documentación ni se consultaba. Ahora la
  búsqueda se reintenta durante un par de minutos antes de rendirse, y cada intento suele ir más
  rápido que el anterior. Si aun así no responde, la respuesta lo dice —«no se pudo consultar la
  documentación, ni tras reintentarlo»— en lugar de dar a entender que no había nada. Cuando la
  búsqueda va mal, la respuesta puede tardar algo más en llegar.
- **Con el tema claro, «Mis Proyectos» y el visor de la red ya no se quedan en modo oscuro.**
  La lista de proyectos, la barra superior de una red, el visor y su panel lateral —mapa base,
  opacidad, capas, resultados y bombas— tenían los colores oscuros fijados y no cambiaban con el
  tema: fondo casi negro y texto blanco en medio de una aplicación clara. Ahora siguen el tema
  elegido, como la vista del proyecto, y los acentos de color se leen también sobre blanco.

## [1.40.0] - 2026-09-25

Las fórmulas y las tablas de las respuestas del chat se leen como fórmulas y como tablas.

- **Las fórmulas de las respuestas del chat se leen como fórmulas.** El modelo las escribe en
  LaTeX y el chat las mostraba tal cual: `\( t_c = \frac{2L}{a} \)`, con las barras y las llaves
  a la vista, y los subíndices convertidos en cursiva. Ahora se dibujan con fracciones, subíndices,
  exponentes y letras griegas, en línea con el texto o centradas en su propia línea. Funciona sin
  conexión. Un importe como «de $50 a $100» se sigue viendo como texto.
- **Las tablas de las respuestas se ven como tablas.** El cálculo paso a paso que el modelo
  presenta en tabla salía como líneas de texto con barras y guiones (`| Paso | Descripción |`).
  Ahora se dibuja con su cabecera y su cuadrícula, respetando la alineación de cada columna, y
  las fórmulas y la negrita funcionan dentro de las celdas.

## [1.39.0] - 2026-09-24

El modelo que redacta las respuestas del chat se puede elegir, local o de un proveedor externo.

- **El modelo que redacta las respuestas del chat se elige en Configuración.** Estaba fijo
  —`nemotron-mini` en local— y sólo se podía cambiar con variables de entorno, algo que no se le
  puede pedir a quien usa la aplicación instalada. Y ese modelo no da para una respuesta técnica
  larga: a una pregunta sobre una prueba de bombeo escalonada contestó pidiendo que se concretara,
  con las fuentes correctas delante. Ahora, en Configuración → Configuración de IA, arriba, se elige
  entre el automático, un modelo de este equipo (Ollama) o uno de un proveedor externo con clave.
  Con uno externo se avisa de que la pregunta y los fragmentos de los documentos salen del equipo.
  La búsqueda en los documentos y la evaluación de las fuentes se siguen haciendo en local.

## [1.38.2] - 2026-09-24

Una base grande ya reorganizada deja de reorganizarse otra vez en cada arranque.

- **Con la 1.38.1, cada vez que se abría la aplicación se volvía a reorganizar la base vectorial
  entera.** Al arrancar, la comprobación de si la base vectorial estaba vacía llegaba antes de que
  terminara de cargarse, y la daba por vacía: con una base de 298.072 fragmentos eran unos 11
  minutos sin búsqueda en cada apertura. No se perdía nada —se copia de la base de datos y queda lo
  mismo—, pero se perdía el tiempo. Ahora la aplicación espera a que la base vectorial esté cargada
  antes de mirarla, y si no puede saber si está vacía, no la toca. Lo que dejó a medias la 1.38.1
  se retira solo al arrancar.
- **Abrir la Base de Conocimiento durante la reorganización la cortaba.** Su comprobación de salud
  recorre todos los vectores y, con una base grande, tiene la base de datos ocupada varios minutos:
  la reorganización no podía leer, se abortaba, y la búsqueda se quedaba sin fuentes hasta
  reiniciar la aplicación. Sin fuentes, un modelo pequeño se inventa la respuesta —preguntado por el
  golpe de ariete, lo describió como «el estado terminal de una simulación»—. Ahora la
  reorganización espera y reintenta, y sigue hasta el final.

## [1.38.1] - 2026-09-23

La reorganización de la base vectorial empieza de verdad al abrir la aplicación, y el asistente
deja de inventarse con qué modelo responde.

- **Si la base vectorial tardaba en arrancar, la reorganización de la 1.38.0 no empezaba.** Al
  abrir la aplicación se le daban unos 7 segundos para responder y, si no llegaba, se daba por
  perdida: la reorganización esperaba a la primera pregunta al chat y, mientras tanto, la Base de
  Conocimiento no encontraba nada. Pasó con una base grande en un equipo de pruebas, y en uno más
  lento es lo esperable. Ahora espera hasta cinco minutos a que arranque.
- **El aviso de la reorganización ya no dice «0 de 0 fragmentos».** Al principio tiene que contar
  cuántos hay, y con una base grande eso puede tardar medio minuto. Ahora dice que los está
  contando.
- **El asistente decía ser GPT-4 corriendo en Ollama.** Un modelo no sabe cómo se llama, así que,
  si se le pide decirlo —hay quien lo pone en sus indicaciones de Ajustes para que conste en cada
  informe—, se lo inventa: `qwen2.5:7b` y `qwen3:8b` contestaban «GPT-4». Ahora la aplicación le
  dice con qué modelo redacta y con qué modelo de embeddings se buscaron las fuentes, y le pide
  usar esos nombres. Si no los sabe, se le dice que responda que no lo sabe.

## [1.38.0] - 2026-09-23

El RAG no encontraba nada y no lo decía. Se arregla lo que lo tapaba, buscar en una base grande
deja de comerse la memoria del equipo, y reindexar deja de costar el doble.

- **Buscar en una base grande se comía la memoria hasta cerrar la sesión.** Cada pregunta
  filtraba la base vectorial por proyecto y por tipo de documento, y la base vectorial resolvía
  ese filtro convirtiendo en memoria todo lo guardado, vectores incluidos. En una base real de
  298.072 fragmentos, cada búsqueda tardaba unos dos minutos y medio, se daba por fallida antes
  de acabar y dejaba el proceso en 11 GB; en un equipo de 16 GB eso bastaba para que el sistema
  cerrara la sesión de escritorio entera. Ahora la misma búsqueda tarda unos 2 segundos y la
  base vectorial se queda en menos de 3 GB.
- **La primera vez que se abre esta versión, la base vectorial se reorganiza sola, una vez.** Hace
  falta para lo anterior, y no vuelve a calcular ningún vector: los copia de la base de datos. En
  la base de 298.072 fragmentos son unos 11 minutos. Mientras dura, la búsqueda por similitud no
  devuelve nada y la Base de Conocimiento dice cuánto lleva; si se cierra la aplicación a medias,
  sigue por donde iba la próxima vez. Si la base estaba indexada con otro modelo de embeddings —el
  caso de quien viene de la 1.37 con `bge-m3`—, no hay vectores que aprovechar: la reorganización
  termina vacía y la aplicación pide reindexar, que es lo que exige el cambio de modelo de más
  abajo.
- **Una base de datos traída de otro equipo se pone en marcha sola.** Si la base vectorial está
  vacía y la base de datos ya trae sus vectores, se rellena por la misma vía al arrancar. Antes
  esperaba a la primera pregunta al chat y avanzaba de cincuenta en cincuenta fragmentos.
- **Si la base vectorial tardaba en abrirse, el RAG se quedaba sin fuentes toda la sesión.** La
  primera vez que se toca tras arrancar, la base vectorial se lee del disco: con una base grande
  son unos 11 segundos, y con el resto de la aplicación arrancando a la vez pasaba de los 15 que
  se le daban. Se daba por caída y cada búsqueda posterior devolvía cero fuentes. Ahora tiene
  tres minutos, y un plazo vencido ya no se confunde con una base dañada, que era lo que podía
  llevar a borrarla.
- **Un reindexado cortado sigue por donde iba.** El de la base de un usuario se quedó sin memoria
  en el documento 123 de 313, tras quince horas, y relanzarlo volvía a empezar por el primero.
  Ahora cada fragmento sabe con qué modelo se vectorizó, y el reindexado se salta los documentos
  que ya están enteros.

- **Al modelo local no le llegaba ningún prompt de sistema.** Con Ollama y sin red cargada, el
  chat no pasa por el manejador IPC —va directo desde la interfaz para poder pintar la respuesta
  palabra a palabra— y esa ruta se saltaba justo a quien añade el prompt. Así que ni las
  indicaciones escritas en Ajustes ni la disciplina que impide inventar cifras llegaban al
  modelo: respondía a su aire. Ahora las dos rutas componen el mismo prompt.
- **La comprobación de salud del RAG deducía el tamaño de los vectores de un solo fragmento.**
  Con una base a medio migrar eso miente: en una base real de 102.062 fragmentos, el fragmento
  muestreado era de los 8.412 ya convertidos, así que la aplicación daba la base por correcta
  mientras los 93.650 restantes —el 92 %— seguían siendo invisibles para cualquier búsqueda. El
  aviso de reindexar no llegaba a aparecer. Ahora se cuentan todos los tamaños y el aviso dice
  cuántos fragmentos hay que rehacer, no cuántos hay.
- **Un fallo al guardar un fragmento tumbaba la migración entera.** La escritura del vector
  quedaba fuera del `try`, así que un `P1008` —un tiempo de espera agotado de la base— salía del
  bucle y abandonaba. En esa misma base paró en 8.397 de 102.062 y no volvió a arrancar. Ahora se
  anota, se sigue, y lo que no se guardó se reintenta en el siguiente arranque.
- **Y el arranque revectorizaba la base sin que nadie se lo pidiera.** La aplicación promete lo
  contrario —«No se hace solo: hasta que lo pidas, no se toca nada»—, pero la sincronización de
  arranque regeneraba vectores durante horas y competía por la tarjeta gráfica con el reindexado
  que el usuario sí había lanzado: medido, el suyo no avanzaba ni un fragmento mientras la otra
  tarea tenía la GPU. Ahora el arranque sólo rellena huecos; convertir lo que es de otro modelo
  es cosa del botón, y se avisa por el registro de cuántos quedan.
- **Vectorizar va al doble.** Se mandaba un fragmento por petición HTTP. Agrupándolos, medido con
  bge-m3 sobre fragmentos reales en una GTX 960M, se pasa de 96 a 199 fragmentos por minuto. En
  una base de cien mil fragmentos son horas de diferencia.
- **Y los lotes se usan de verdad.** La aplicación descubre en qué dirección está Ollama la
  primera vez que vectoriza, pero no se lo apuntaba, así que cada lote volvía al camino de un
  fragmento por petición. Medido en una base real con `granite-embedding:278m`: de 146 a 551
  fragmentos por minuto.
- **Cambia el modelo de embeddings a `granite-embedding:278m`, y hay que reindexar una vez.** Se
  midió contra el corpus de un usuario real —317 libros técnicos, 102.062 fragmentos— con 32
  preguntas en castellano repartidas entre 14 de esos libros y los mismos textos para todos los
  modelos: el que estaba puesto, `bge-m3`, acierta 22 de 32 en los tres primeros puestos y procesa
  184 fragmentos por minuto; `granite-embedding:278m` acierta 24 y procesa 551. Recupera mejor y
  reindexar cuesta un tercio. Al actualizar, el aviso de la Base de Conocimiento lo pide con el
  número de fragmentos que hay que rehacer; hasta que se haga, las búsquedas no devuelven nada.
  Hace falta tenerlo en Ollama: `ollama pull granite-embedding:278m`. Quien prefiera quedarse en
  el anterior puede fijarlo con `BOORIE_MODELO_EMBEDDINGS=bge-m3` y no reindexar.
- **El troceado de documentos no respetaba su propio tope, y eso dejaba la mitad del corpus sin
  indexar.** Un párrafo largo que llegaba con algo ya acumulado se guardaba entero: en la base de
  un usuario real quedaron fragmentos de 2.381 caracteres de media y hasta 12.106, contra un tope
  de 1.000. Al vectorizar se truncaban a esos 1.000, así que **86.861 de sus 102.062 fragmentos
  estaban indexados sólo por su primer cuarto** —el resto del texto no lo encontraba ninguna
  búsqueda— y con un modelo de ventana corta el indexado ni siquiera llegaba a terminar. Ahora
  ninguna pieza pasa del tope, incluidas las tablas que los PDF dejan pegadas sin espacios.
- **Los vectores se piden siempre por el endpoint nuevo de Ollama.** Se usaban los dos: los lotes
  por `/api/embed` y los textos sueltos por `/api/embeddings`, el antiguo, a través de LangChain.
  No dan el mismo resultado: con un texto que pasa de la ventana del modelo, el nuevo lo trunca y
  responde y el viejo devuelve un error 500. Con un modelo de ventana corta eso convertía cada
  fragmento largo en un fallo —y LangChain, además, reintenta por dentro con espera creciente, así
  que un solo fragmento dejaba el reindexado parado varios minutos—.
- **Un fragmento indigesto ya no arrastra a los otros cuarenta y nueve.** Al vectorizar en lotes,
  basta que uno pase de la ventana del modelo —una tabla de cifras cabe de sobra en caracteres y
  no en tokens, porque cada número son varios— para que se caiga la petición entera y el lote se
  rehiciera de uno en uno. Medido sobre una base real, eso bajaba el ritmo de 551 a 235 fragmentos
  por minuto. Ahora el lote se parte por la mitad hasta aislar al culpable, y al culpable se le
  recorta en lugar de descartarlo: media página indexada vale más que un fragmento que no existe
  para ninguna búsqueda.
- **Vuelve la barra de progreso del reindexado.** Se dibuja con el primer aviso de progreso, y al
  agrupar los fragmentos de 50 en 50 ese primero tardaba 50 fragmentos en salir —en un documento
  más corto, uno solo al final—. Ahora se avisa al empezar cada documento, que es lo que la barra
  mide de verdad.
- **Si falta el modelo de embeddings, la aplicación lo pide y lo descarga.** Antes había que
  saberlo: sin el modelo en Ollama no se puede vectorizar nada, y lo que se veía era un reindexado
  fallando documento a documento durante horas, o una búsqueda que no devolvía nada. Ahora la Base
  de Conocimiento lo comprueba, lo dice con su nombre y trae un botón que lo descarga con su
  barra de progreso. Hasta que esté, no se ofrece reindexar: sería tiempo tirado.
- **Y ahora se sabe con qué modelo está indexada la base, no sólo de qué tamaño son los vectores.**
  Hacía falta para poder cambiar de modelo con seguridad: `granite-embedding:278m` produce 768
  números y `nomic-embed-text`, el de hace cinco versiones, también. Una base indexada con aquél
  habría pasado la comprobación de tamaño sin ser del mismo espacio vectorial, y entonces la
  búsqueda no devuelve vacío sino documentos sin relación con lo que se pregunta, que es peor
  porque nada lo delata. La marca la escribe un reindexado completo, y el primer documento de una
  base vacía; si no está, se asume que la base viene de antes y se pide reindexar.
- **La lista de proyectos decía que no había ninguno mientras los cargaba.** El catálogo vacío del
  primer dibujado era indistinguible de una base sin proyectos, así que quien tenía siete veía
  «0 proyectos / no hay proyectos todavía» hasta que la consulta respondía. Ahora se distingue
  cargar de no tener.

## [1.37.1] - 2026-09-19

Las bases grandes vuelven a poder reindexarse, y revisarlas deja de costar memoria.

- **Con una base grande no se podía reindexar.** El reindexado empezaba pidiendo de una sola vez
  todos los documentos con todos sus fragmentos, y en una base de trabajo real —317 documentos y
  102.062 fragmentos— eso son más de 1,4 GB de texto que el motor de la base de datos no puede
  entregar de golpe: moría antes de empezar con un error que no decía nada («Failed to convert
  rust String into napi string»). No se perdía ningún documento; simplemente no se podía
  reindexar **ninguno**. Ahora se lee de uno en uno cuando hace falta: esa misma base reindexa
  sus 317 documentos sin despeinarse.
- **Y revisar el estado de la base consumía casi un giga de memoria.** La comprobación que avisa
  de los documentos indexados sin texto se traía el contenido de todos para medirlo. Ahora lo
  pregunta directamente a la base de datos: la misma comprobación pasa de 935 a 7 MB.
- **De paso, un documento que no se pueda leer deja de tumbar a los demás.** Si alguna vez
  apareciera uno con el texto dañado, lo legible sigue funcionando y lo dañado se nombra, en
  lugar de dejar la búsqueda y el reindexado inservibles.

## [1.37.0] - 2026-09-19

El asistente se ciñe a lo suyo, y deja de dar por indexado lo que no lo está.

- **El asistente respondía preguntas que no son suyas, y se inventaba la respuesta.** Preguntado
  cuántas hamburguesas salen de un kilo de carne, contestó «40»: una cifra inventada, dicha con
  el mismo aplomo con el que daría una presión. Boorie avisa ahora de que eso queda fuera de lo
  que sabe, al instante y sin gastar minutos pensándolo. El aviso obedece a los interruptores de
  Configuración → Guardrails: si apaga el rail de entrada no se bloquea nada, y en modo aviso se
  registra sin bloquear, que es lo que esa pantalla promete. Funciona en los tres idiomas.
- **Un PDF del que no se podía sacar texto se indexaba igual, con una frase inventada dentro.**
  Cuando la extracción fallaba o salía vacía, Boorie guardaba «(Empty content extracted)» como si
  fuera el contenido del documento: lo troceaba, lo vectorizaba y lo daba por indexado. La ficha
  aparecía en la lista igual que las demás. En una base real, de tres documentos subidos **dos
  eran esto**, y competían en cada búsqueda sin poder responder nada. Ahora el fichero que no se
  puede leer no se indexa, y se dice por qué: si es un PDF escaneado, hay que pasarle OCR antes.
  Los que ya estaban indexados así se detectan y se nombran, para que usted decida si los borra.
- **La base de conocimiento venía apagada y nada lo advertía.** Había que descubrir un
  interruptor dentro de un desplegable del chat. Hasta encontrarlo, usted subía sus documentos,
  preguntaba por ellos y recibía una respuesta del conocimiento general del modelo, sin que nada
  dijera que sus documentos no se habían mirado. Ahora arranca encendida cuando hay documentos
  indexados, y si usted la apaga se queda apagada, también al reiniciar.
- **Y la descripción de esa pantalla volvía a ser cierta.** Decía que el rail de entrada bloquea
  «temas fuera de ingeniería hidráulica» y hacía tiempo que no lo hacía.

## [1.36.0] - 2026-09-18

El asistente encuentra la documentación aunque esté en otro idioma, y responde en el suyo.

- **Las preguntas en castellano no encontraban la documentación en inglés.** El modelo que
  convierte el texto en vectores era monolingüe inglés, así que una pregunta en castellano no se
  parecía a un documento técnico en inglés por mucho que hablaran de lo mismo. Medido sobre una
  base real con diez preguntas de hidrología que el corpus responde, el libro aparecía entre los
  tres primeros resultados 1 de 30 veces; ahora, 30 de 30. Lo que sí salía antes eran los
  informes de simulación que Boorie escribe en castellano, que no tenían nada que ver con lo
  preguntado.
- **Al asistente le llegaba un solo fragmento de cada documento.** Las fuentes se agrupaban por
  título antes de dársela al modelo, y como todos los fragmentos de un documento comparten
  título, de un libro de cuatrocientos fragmentos llegaba uno. Con el contexto completo, la
  respuesta pasa de inventarse el procedimiento a citar el del texto.
- **La respuesta salía en el idioma de los documentos, no en el suyo.** El asistente responde
  ahora en el idioma que usted tiene puesto en la aplicación, y cuando cita un documento escrito
  en otro idioma lo dice en la propia cita, para que pueda contrastarla con el original.
- **Los informes de simulación tapaban la documentación.** La búsqueda no filtraba por ámbito
  dentro de la base vectorial: pedía sus candidatos a ciegas y descartaba después los que eran
  de otro proyecto. Como Boorie escribe sus informes de simulación en castellano y ya son 362 de
  los 817 fragmentos de una base real, una pregunta en castellano se los llevaba todos: de los
  dieciocho candidatos que se piden, cero eran del manual, y el primero aparecía en el puesto
  sesenta y cinco. La búsqueda contestaba «no hay documentos» con el manual indexado delante.
  Con un proyecto abierto pasaba lo mismo por otro motivo, porque ahí los dos conviven: las
  tres fuentes que le llegaban al asistente eran estadísticas de simulación y la respuesta se
  inventaba el procedimiento. Ahora el ámbito se filtra dentro de la base vectorial y cada
  corpus tiene su sitio reservado.
- **Y la puntuación mínima era la del modelo anterior.** Se descartaba todo lo que no llegara a
  0,6, un listón de `nomic-embed-text`. Con el modelo nuevo, los fragmentos que responden de
  verdad a una pregunta puntúan entre 0,36 y 0,52, así que el listón los tiraba todos. No se ha
  sustituido por otro número: el valor absoluto no ordena por pertinencia —una pregunta
  disparatada saca 0,64 y una buena 0,36—, y lo que sí ordena es el puesto dentro de una misma
  consulta.
- **La búsqueda por significado no enseñaba lo que encontraba.** El Wisdom Center pedía los
  resultados, decía cuántos eran en un aviso y los tiraba: la lista de debajo, que es el filtro
  por texto, se quedaba vacía y parecía la respuesta. Ahora los resultados salen en pantalla,
  cada uno con de dónde sale, cuánto se parece y los fragmentos que casaron.
- **El asistente se inventaba la página de una cita.** Cuando el documento recuperado no decía
  de qué página salía, la respuesta se sacaba una de la manga —«página X»—, y una página
  inventada es peor que ninguna: quien va a comprobarla no encuentra el dato justo donde la
  respuesta parecía más comprobable. Las páginas se contrastan ahora contra lo que las fuentes
  declaran, y la que no esté respaldada se cae de la cita.
- **Y cuando una cita viene de un documento en otro idioma, se dice.** Una cifra sacada de un
  texto en inglés y servida en castellano sin avisar es una cita que usted no puede contrastar:
  va al documento a buscar esas palabras y no están.
- **El asistente clasificaba mal la pregunta y descartaba la fuente que la respondía.** Al
  preguntar por la evapotranspiración **potencial**, el sistema entendía que la pregunta iba de
  la **potencia** de una bomba, y con esa idea descartaba el capítulo del manual que respondía.
  Después se quedaba con lo que hubiera, que eran informes de simulación. La palabra tenía que
  aparecer entera para contar; ahora lo hace.
- **Y la relevancia que se enseña junto a cada fuente vuelve a significar algo.** Salían las
  tres con el mismo porcentaje porque el número no venía de comparar el documento con la
  pregunta. Ahora es el parecido de verdad, así que ordena.
- **Cada simulación dejaba un informe nuevo encima del anterior, con el mismo nombre.** La
  aplicación se escribe sus propios informes al simular —resumen, estadísticas, anomalías y
  comparación— y no quitaba los de la ejecución previa, pese a que el título no distingue una
  ejecución de otra: en una base de trabajo, 298 de 301 documentos eran informes y «Comparación
  con la simulación anterior — Net3 2.inp v4» aparecía más de veinte veces. Ahora se sustituye
  el informe de esa red y versión en lugar de apilar otro. Para lo ya acumulado, el Wisdom
  Center dice cuántos sobran y trae el botón que los poda; tampoco eso se hace solo. No se
  pierde nada: se regeneran desde los resultados de la simulación, que se conservan.
- **Al actualizar hay que reindexar la documentación, una sola vez.** El cambio de modelo deja
  sin valor los vectores guardados, y mientras no coincidan las búsquedas no devuelven nada. El
  Wisdom Center lo avisa al entrar y trae el botón que lo lanza. Avisa también si los vectores
  no llevan el ámbito con el que se filtra ahora, que es el caso de quien ya había reindexado.
  No se hace solo: hasta que usted lo pida, no se toca nada.

## [1.35.0] - 2026-09-16

La barra de tiempo del visor deja de ofrecer una simulación que no se ha hecho.

- **El visor ofrecía recorrer una simulación que no se había hecho.** Al abrir una red, la barra
  de tiempo del mapa y del esquema aparecía ya con todos los pasos que declara el fichero —en
  una red de una semana, 673 pasos y 168 horas— aunque no se hubiera simulado nada. Recorrerlos
  no cambiaba nada: las tuberías no daban caudal ni velocidad, los nudos no daban presión y
  repetían la demanda base del fichero en todos los pasos. La barra sólo aparece ahora cuando
  hay resultados de verdad que recorrer.

## [1.34.0] - 2026-09-16

Lo que el asistente responde sobre energía se mide en el mismo periodo que el resto, y lo dice.

- **La propuesta de ahorro energético del asistente seguía midiendo el primer día.** La versión
  anterior dejó que el periodo de simulación se eligiera una sola vez, pero sólo en el panel:
  si usted le preguntaba al asistente cómo ahorrar luz, lo que se simulaba eran veinticuatro
  horas fijas, aunque la red declarase una semana y aunque el panel de al lado estuviera puesto
  en otra cosa. El mismo bombeo salía con dos consumos distintos según por dónde se preguntara.
  Ahora, cuando nadie pide un periodo concreto, se usa el que declara el fichero de la red.

- **Y el texto del asistente decía «al día» sobre cifras que no eran de un día.** Tanto el
  consumo como el ahorro de cada medida y el motivo por el que se proponía afirmaban un día
  entero: con una red de una semana, la frase contradecía a la cifra que tenía al lado. Las
  tres dicen ahora el periodo que se simuló de verdad.

## [1.33.0] - 2026-09-15

Las cifras de resiliencia dicen ahora sobre qué periodo están calculadas, y dejan de
contradecirse entre una pantalla y otra.

- **El índice de Todini salía con dos valores distintos según dónde se mirara.** En una red de
  ejemplo valía 0,4027 en la tarjeta de *Analizar todo* y 0,3841 en el panel de indicadores,
  sin que nada explicara la diferencia. Ninguno de los dos estaba mal: el índice se calcula en
  cada instante de la simulación y sube y baja con el consumo del día y con el nivel de los
  depósitos, así que lo que se muestra es un promedio, y cada pantalla promediaba un periodo
  distinto. Una usaba la duración escrita en el fichero de la red —una semana— y la otra se
  quedaba con el primer día.

- **Ahora el periodo se elige una sola vez, y viene dicho al lado de la cifra.** Hay un
  desplegable con 1 día, 3 días, 1 semana y la duración del fichero, y **esta última es la
  opción de partida**, porque es la que el modelo declara: recortar a un día una red pensada
  para una semana mide cómo se están llenando los depósitos, no cómo funciona la red en su
  régimen normal. Sustituye al campo «Duración simulación (h)» y lo comparten la simulación de
  interrupción, los indicadores de resiliencia y el análisis energético.

- **El análisis energético medía siempre el primer día.** Daba igual lo que durase la red: el
  consumo, las medidas verificadas y las recomendaciones se calculaban sobre veinticuatro
  horas. Pasa al mismo periodo que el resto, y tanto el botón como la línea que acompaña a los
  resultados dicen cuál se ha usado.

- **Los embalses aparecían como los nudos más críticos de la red.** El análisis de criticidad
  comparaba la presión de todos los nudos con el mínimo exigido, y en un embalse esa presión
  es cero por definición —lo que tiene es un nivel de agua, no una presión de servicio—, así
  que encabezaban la lista y desplazaban a los nudos de consumo que sí tenían un problema
  real. Ahora sólo se miran los nudos de consumo.

- **«Nivel de servicio» aparecía siempre vacío.** La tarjeta de resiliencia pedía un dato que
  ese cálculo nunca llegaba a enviar, con cualquier red y desde siempre. Se calcula ya, con el
  mismo criterio y el mismo umbral de presión que el panel de indicadores, de modo que las dos
  pantallas coinciden.

## [1.32.0] - 2026-09-14

El centro de conocimiento aguanta una base grande, y lo que falla deja de fallar en silencio.

- **Abrir el centro de conocimiento con muchos documentos se llevaba por delante la
  aplicación.** Para escribir «40 fragmentos, 30 vectorizados» al lado de cada título, el
  listado se traía el embedding de cada fragmento —unos 15 KB por fragmento— y los contaba
  en memoria; el grafo del RAG hacía lo mismo y además cargaba el texto completo de cada
  documento para dibujar unos círculos. Con ciento diez documentos eso son 490 MB de
  memoria al abrir el panel y otros 538 MB al pedir el grafo, en el mismo proceso y casi a
  la vez, y con los modelos de OpenAI el doble. Ahora esas cuentas las hace la base de
  datos: 3 MB y 1 MB. El listado, además, ya no cruza el texto entero de cada documento
  hacia la interfaz.

- **Los documentos que se subían a la base de conocimiento podían quedarse sin un solo vector, sin
  decirlo.** La base vectorial se creaba siempre con vectores de 768 números, el tamaño del
  modelo local; quien indexaba con OpenAI (1536) veía el documento aparecer en la lista y
  marcado como indexado —sus fragmentos sí se guardan en la base de datos— mientras el
  almacén vectorial rechazaba cada inserción y la búsqueda semántica no lo encontraba
  nunca. El rechazo no era un error para el programa: Milvus lo devuelve dentro de la
  respuesta, y nadie la miraba. Ahora el tamaño lo fija el modelo que se esté usando, un
  rechazo del almacén se ve, y el botón de sincronizar cuenta lo que entró de verdad en
  lugar de lo que se envió. Si el modelo cambia cuando ya hay documentos indexados, la
  subida se detiene y lo dice: rehacer la base vectorial sola tiraría los vectores de todo
  lo anterior, y regenerarlos es un reindexado completo.

- **El desplegable de modelos de indexación ofrecía opciones que no podían funcionar.** Los
  modelos de OpenAI aparecían hubiera clave o no, y si la consulta al proceso principal
  fallaba la interfaz se inventaba dos modelos de Ollama «como mínimo», estuviera Ollama
  instalado o no. En un equipo recién instalado se podía elegir cualquiera de los cuatro y
  ninguno servía: la subida fallaba después en todos los fragmentos, con un mensaje en
  inglés que no decía qué faltaba. Ahora sólo se ofrece lo que puede trabajar, lo que no
  aparece marcado y sin poder elegirse, el que queda seleccionado por defecto es uno que
  funciona, y si no hay ninguno se explica qué instalar, en el idioma de la aplicación.

- **El contador de la carga por carpeta enseñaba números que no correspondían.** Contaba los
  documentos que habían salido bien, no por cuál iba, así que en cuanto uno fallaba se
  quedaba atrás y repetía número; y el total incluía ficheros que nunca se iban a indexar.
  Con una carpeta donde fallaban varios —lo que pasa justo cuando no hay modelo de
  embeddings— la cuenta parecía aleatoria.

- **La tabla de fragmentos tiene ahora un índice por documento.** Contar cuántos fragmentos
  tiene cada documento —lo primero que se hace al abrir el centro de conocimiento— obligaba
  a recorrerla entera, y cada fila arrastra su vector: en una base de 1,1 GB eso son 4,6
  segundos, y 0,6 con el índice. Se crea solo al arrancar sobre las bases que ya existen.

## [1.31.0] - 2026-09-04

El asistente hace los análisis en vez de explicarlos, y cita de dónde sale cada cifra.

- **El asistente no podía hacer los análisis que Boorie ya sabía calcular.** Leía la
  topología de la red y ahí se acababa, así que el usuario ejecutaba el panel a mano y
  después volvía a contarle al chat los números que acababa de ver. Ahora ejecuta él la
  curva de fragilidad y la calculadora, y propone —para que las confirme el usuario— los
  análisis que exigen simular la red entera, que en una red grande pasan de diez minutos.
  El criterio de qué hace directo y qué propone no es «rápido o lento»: es si hay que
  simular.
- **Cada afirmación que sale de la documentación viene ahora con su fuente**, y la fuente
  se puede resolver: la respuesta lleva una marca y debajo está la lista numerada con el
  documento, la sección y la página. Antes el asistente no podía citar una sección porque
  nadie se la decía, y tampoco se le pedía citar. Y si lo que se pregunta no está en los
  documentos indexados, lo dice en vez de completarlo de memoria — una cifra normativa sin
  fuente no se distingue de una inventada.
- **Las reglas que impiden al asistente inventarse cifras dependían de una pantalla de
  configuración.** En una instalación recién hecha la fila no existía y el asistente
  respondía sin ninguna regla: ni las de unidades, ni la de no dar cifras de impacto sin
  simular, ni el papel de especialista en hidráulica. Ahora van siempre, y lo que se
  escriba en Ajustes se añade a ellas en vez de sustituirlas: ese texto es para el papel y
  el tono, y que una cifra lleve su unidad no es una preferencia.
- **La calculadora rechazaba un diámetro de 300 mm.** Avisaba de que estaba «fuera del
  rango [0.01, 10]» — un rango en metros, que es la unidad interna, mientras el usuario
  tenía elegidos milímetros en el desplegable. Con pulgadas pasaba lo mismo. Ahora el rango
  se comprueba después de convertir la unidad, y el rótulo que va bajo cada campo lo dice
  en la unidad que está elegida: «10 – 10000 mm» con milímetros, «0.394 – 394 in» con
  pulgadas. Además, elegir pies por segundo o centímetros cuadrados no convertía nada y el
  valor entraba al cálculo como si ya estuviera en la unidad interna.
- **El desplegable de unidades desaparece donde no había nada que elegir.** En los
  parámetros adimensionales —el factor de fricción, el coeficiente de descarga— ofrecía una
  única opción, que era un guion.
- **La calculadora daba por bueno un diámetro de 20 metros.** Devolvía un resultado, con su
  aspecto de cifra buena y su aviso de que conviene validarla, para una tubería que no existe:
  el motor que resuelve el panel no comprobaba ningún rango, y el que sí lo hacía sólo entraba
  cuando el primero fallaba. Ahora se comprueba siempre, y el aviso aparece **en el idioma en
  que se está leyendo** — antes esa frase sólo existía en inglés. Un dato que sólo es mala
  práctica y no un imposible —una velocidad de 0,05 m/s— se sigue calculando y avisando, que
  es lo que se hacía y lo que hay que hacer.
- **El rango válido de cada campo se ve donde antes no aparecía.** El diámetro y la longitud
  de la tubería no lo mostraban, así que había que calcular para descubrir que el valor no
  servía.

## [1.30.0] - 2026-09-03

La curva de fragilidad enseña las tres clases de suelo a la vez.

- **La curva en aceleración salía casi igual que la de velocidad**, y hacía dudar de un
  cálculo que estaba bien. Con los topes que traía cada eje —100 cm/s y 1 g— y la clase de
  suelo que viene puesta, las dos curvas coincidían punto por punto con dos puntos
  porcentuales de diferencia: parecía que sólo se hubiera cambiado el rótulo del eje. No
  había ningún error en las cifras, que eran y son las mismas; era una coincidencia entre
  dos valores por defecto. El tope en aceleración pasa a 1,2 g, que cubre igual el rango
  normativo, y la coincidencia desaparece.
- **Las tres clases de suelo se dibujan juntas** cuando la curva se lee en aceleración, que
  es donde el suelo cambia el resultado: a 0,30 g, la probabilidad de que una tubería falle
  es del 68 % en roca, del 87 % en suelo firme y del 93 % en blando, con la misma red y el
  mismo material. Antes se dibujaba una clase a la vez, así que comparar exigía generar la
  curva tres veces y acordarse de los números. La clase elegida en el selector va en trazo
  grueso, porque es la que llevan la tabla por diámetros y el fichero exportado, que ahora
  trae una columna por clase de suelo.

## [1.29.0] - 2026-09-03

Boorie dice dónde acaba lo que sabe.

- **La aplicación avisaba de sus límites sólo en algunas pantallas.** La curva de fragilidad
  decía que necesita la validación de un experto, y el chat, la calculadora y las simulaciones no
  decían nada, aunque son las que pueden llevar a decidir dónde reforzar una red o cuánto
  presupuestar una reparación. Ahora hay un descargo de responsabilidad que se acepta una vez al
  empezar, y un aviso al pie de cada cifra: bajo cada respuesta de la inteligencia artificial
  —que puede equivocarse aunque parezca segura—, en los resultados de simulación, de calidad del
  agua y de escenario, y en la calculadora. El texto está revisado por el Dr. Luis E. Mora M. y
  puede consultarse entero en «Acerca de».
- **El aviso viaja dentro de lo que se exporta.** Un CSV, un informe o una conversación se
  reenvían por correo sin la aplicación alrededor, y nadie vuelve a la pantalla original a leer
  la advertencia.
- **Los ficheros exportados se llamaban como si fueran otra cosa.** El de la curva de fragilidad
  salía como `curva_fragilidad_PVC_Net3 2.inp.csv`, y en Windows —que oculta las extensiones
  conocidas— se leía `curva_fragilidad_PVC_Net3 2.inp`: un archivo que decía ser una red cuando
  era una tabla. Pasaba también con los indicadores de resiliencia y con el GeoJSON del visor.
  Ahora el nombre no arrastra la extensión de la red.

## [1.28.0] - 2026-09-02

La aplicación habla un solo idioma en cada pantalla, y el daño de un sismo se puede costear.

- **La interfaz mezclaba idiomas.** Cientos de textos estaban escritos a mano dentro del código,
  fuera del sistema de traducción, así que con la aplicación en inglés seguían apareciendo frases
  en castellano, y en catalán había erratas que sólo se ven leyendo. Ahora los tres idiomas están
  completos en ajustes, proyectos, calculadora, chat, visor de red y resiliencia. También lo que
  escribe el motor de cálculo: antes decidía el idioma quien lo llamaba, y ahora devuelve la clave
  y traduce quien la enseña.
- **El «Wisdom Center» se llama ahora «Base de Conocimiento»**, y «Base de Coneixement» en catalán.
  El nombre se quedaba en inglés en medio de frases en castellano.
- **La ventana abre maximizada**, y el botón de restaurar funciona. Abría a 1200x800 en pantallas
  mucho mayores, y el botón de restaurar no hacía nada: el icono se quedaba clavado sin reflejar
  el estado de la ventana.
- **El daño de un sismo se reparte por diámetro.** La curva de fragilidad daba una sola cifra, que
  servía para saber si la red es frágil pero no para presupuestar una reparación. Ahora hay una
  tabla con las tuberías y los kilómetros afectados de cada diámetro de la red, a la intensidad que
  se elija, y se exporta entera. No es la misma cifra a otra escala: dos diámetros pueden tener una
  tubería cada uno y dieciocho veces distinta longitud.
- **La curva se puede leer en aceleración del suelo (PGA)**, que es lo que dan las normativas de
  amenaza sísmica, y no sólo en velocidad. Se declara en pantalla la conversión empleada y su
  margen. Los depósitos y las bombas, que se rigen por aceleración y no por velocidad, tienen su
  propia curva con los coeficientes que aporte quien conozca su región.
- **Las medianas por material de la curva de fragilidad ya se pueden rastrear.** Eran valores
  genéricos sin fuente; ahora son las tablas publicadas de FEMA/HAZUS-MH (2003) y ALA (2001), y se
  elige cuál usar. Esto cambia cifras que ya se mostraban.
- **El tamaño de nudo no hacía nada en la vista de esquema.** Moverlo de 2 a 20 dibujaba siempre lo
  mismo; sólo funcionaba sobre el mapa. Van también el grosor de tramo y la opacidad, que estaban
  igual. Un depósito se sigue viendo más grande que un nudo de consumo: el control escala los
  tamaños, no los iguala.
- **Las pestañas del grafo de vectores aparecían pegadas** unas a otras, con el icono de cada una
  tocando el texto de la anterior.
- **Cuatro vulnerabilidades de dependencias**, dos de severidad alta, quedan corregidas.

## [1.27.0] - 2026-08-27

El caudal se lee en litros por segundo en toda la aplicación.

- **El panel de energía daba el caudal en metros cúbicos por segundo** mientras el visor y la
  comparación de simulaciones lo daban en litros por segundo. Una bomba de 824 l/s aparecía como
  «0.8242 m³/s», y había que contar decimales para reconocerla en la otra pantalla. Ahora dice
  «824,179 l/s».
- **La calculadora ofrece l/s por defecto** en los campos de caudal, y devuelve en l/s el resultado
  de la ecuación de continuidad y del flujo por orificio. No se pierde ninguna opción: metros
  cúbicos por segundo y galones por minuto siguen en el desplegable, y la conversión aparece como
  un paso más del cálculo, para poder comprobarla a mano.
- **El nivel de servicio por presión se enseña en porcentaje en los dos sitios donde aparece.**
  Salía como «98,1 %» en el panel de indicadores y como «0.9812» en el de análisis.

## [1.26.0] - 2026-08-27

Tres cifras que no decían qué eran, en tres pantallas distintas.

- **Los pasos de la calculadora ya dicen en qué unidad están.** El resultado final siempre llevaba
  su unidad, pero los pasos que lo justifican —que son donde se comprueba un cálculo— salían como
  números sueltos. Y la unidad no es la del resultado: en un golpe de ariete, el primer paso está
  en pascales, el segundo en bares y el tercero en metros. Donde la magnitud no tiene unidad, como
  una relación entre dos longitudes, no se inventa ninguna.
- **El resultado de la calculadora se muestra con cifras significativas** en vez de cuatro
  decimales fijos, que dejaban un caudal en metros cúbicos por segundo con dos cifras útiles.
- **La curva de fragilidad sísmica dice qué mide su eje vertical.** Iba de 0 a 1 sin explicar de
  qué; ahora rotula «Probabilidad de fallo (0–1)». El eje horizontal ya estaba bien.
- **Se retira la fila «Diameter» del panel de topología**, que salía siempre vacía porque leía un
  dato que el análisis no calcula. Además el nombre confundía: en una red de agua se lee como
  diámetro de tubería, cuando se refería a una medida del grafo.
- **El botón «Calculate» de la calculadora ya no flota sobre los campos.** Se quedaba pegado al
  borde inferior de la ventana y tapaba el último parámetro mientras se rellenaba, sobre todo en
  las fórmulas con varios: pérdida de carga y bombeo. Ahora está debajo del último campo.

## [1.25.0] - 2026-08-27

Las cifras de la comparación de simulaciones estaban mil veces por debajo de lo que decían.

- **Al comparar dos simulaciones, el caudal y la demanda salían mil veces más pequeños de lo que
  decía su unidad.** Se rotulaban en litros por segundo pero los números iban en metros cúbicos por
  segundo, así que una diferencia de 50 l/s se leía «0,05 l/s». Comparando la simulación normal de
  la red de ejemplo con la de una tubería cerrada, el caudal aparecía como 0,82 l/s cuando eran
  824,87. Es el mismo fallo que se corrigió en el visor en la 1.22.0, que aquí había quedado vivo.
- **Afectaba también a lo que el chat sabe de tus simulaciones**, porque esas cifras se guardan
  para que las pueda consultar. Y el propio resumen se contradecía: en un párrafo daba el caudal en
  metros cúbicos por segundo y en otro, sobre los mismos datos, en litros por segundo. Ahora todo
  el resumen habla en litros por segundo.

## [1.24.0] - 2026-08-27

La calidad del agua se simula de verdad. Si tienes simulaciones de calidad guardadas de antes,
míralas: sus cifras no salían de ninguna simulación.

- **La simulación de calidad del agua no simulaba nada.** Calculaba el modelo hidráulico y después
  rellenaba la calidad a mano: para la edad del agua, una recta de cero a la duración de la
  simulación, **la misma en todos los nudos**; para el trazador y la sustancia, ceros. Se enseñaba
  en la misma tarjeta que las cifras reales y con el mismo «Completed», y lo único que lo advertía
  era una nota al pie, en inglés. En la red de ejemplo Net3 daba una edad media de 83,9 horas,
  cuando la real es de 6,1. Ahora la resuelve el motor de EPANET, que es el que sabe hacerlo.
- **Si la calidad no se puede simular, se dice.** El motivo por el que se rellenaba a mano era un
  problema en macOS, pero el relleno se aplicaba en los tres sistemas. Ahora se intenta siempre y,
  cuando falla, la tarjeta explica por qué en lugar de enseñar un número. Las otras dos
  simulaciones del ciclo se guardan igual.
- **Se puede elegir qué seguir**: la edad del agua, un trazador desde el embalse o el depósito que
  elijas, o la sustancia que declare tu fichero. Antes sólo se podía la edad. La sustancia avisa
  cuando el fichero no declara ninguna, en vez de devolver cero en toda la red.
- **Las cifras llevan su unidad**: horas para la edad, por ciento para el trazador, mg/L para la
  sustancia. Antes la tarjeta decía «PARAMETER: AGE» y los números iban sin unidad.
- **Tus simulaciones de calidad anteriores siguen ahí, marcadas.** No se borra nada: en el
  historial de la red aparecen con la etiqueta «sin simular», para que dentro de seis meses se
  distingan de las buenas.
- La calidad usa además la misma duración y el mismo paso que el resto de la simulación. Antes iba
  siempre a 24 horas con paso de una hora, aunque hubieras pedido otra cosa.

## [1.23.1] - 2026-08-27

Corrección. No hay funciones nuevas ni cambios en la forma de usar la aplicación.

- **Después de parar la reproducción, el botón de reproducir no volvía a arrancarla.** Se pulsaba
  «stop», la barra de tiempo volvía al primer paso —correcto— y a partir de ahí «play» ya no hacía
  nada: había que volver a cargar la red para poder reproducir otra vez. Le pasaba lo mismo, aunque
  costaba más darse cuenta, después de ir al principio, ir al final o arrastrar la barra con el
  ratón: cualquier forma de mover el paso a mano dejaba la reproducción muerta.

## [1.23.0] - 2026-08-27

La curva de demanda del panel del visor, que decía cero y no decía en qué unidad.

- **La curva de demanda del sistema salía plana y pegada al eje.** Sumaba la demanda de todos los
  nudos de la simulación, y los depósitos y los embalses también la traen —en negativo, porque es
  lo que aportan—, así que se cancelaba con la de los nudos de consumo: en la red de ejemplo Net3
  la curva valía 0,0000000149 en vez de los 680 l/s que consume la red de verdad. De ahí que la
  escala vertical apareciera en notación exponencial. Ahora suma sólo los nudos de consumo y la
  curva va de 500 a 900 l/s, con la forma del consumo a lo largo del día.
- **Las dos gráficas dicen ahora en qué unidad están**, en el título y en el eje vertical: «Curva
  de Demanda (l/s)» y «Caudal de Bombas (l/s)». La unidad ya se había añadido en la versión
  anterior, pero al nombre de la serie, que es lo único que estas gráficas no enseñan.
- **El caudal de las bombas estaba sin convertir.** Se dibujaba en metros cúbicos por segundo tal
  como sale del motor, así que una bomba de 800 l/s aparecía como 0,8. Ahora va en l/s, como
  promete su rótulo.

## [1.22.0] - 2026-08-25

Repaso de las cifras que enseña la aplicación: las del escenario de denegación de servicio y las
de las etiquetas del visor. Cambia lo que se lee en pantalla, así que conviene mirarlo antes de dar
por buena una comparación con capturas anteriores.

- **El escenario de denegación de servicio enseñaba impactos en negativo.** «−118 habitantes
  afectados» no es una cifra que se pueda leer: nadie recupera un servicio que no había perdido.
  Salía de restar la simulación de referencia a la del evento, y esa resta puede quedar por debajo
  de cero sin que nada esté mal —un corte redistribuye presiones y hay nudos que acaban mejor que
  sin él—. Ahora ningún indicador de impacto baja de cero: habitantes, nudos, volumen sin servir,
  horas de corte, caída de presión y disponibilidad. Cuando se recorta, el panel lo dice, para que
  un cero no se confunda con una medida. La presión residual y el caudal siguen pudiendo ser
  negativos: ahí el signo es información, no un error de cuenta.
- **Los campos del escenario ya no aceptan valores negativos** —una duración de −4 h o un módulo de
  demanda negativo no describen nada que se pueda simular—, y avisan antes de lanzar la simulación
  en lugar de después de esperar un minuto.
- **Las cifras del visor llevan su unidad.** La etiqueta de un nudo decía `Demanda:
  0.001743182126532`, sin decir de qué. Ahora dice `Demanda: 1,74318 l/s`. Caudales y demandas se
  enseñan en litros por segundo y los diámetros en milímetros, que es como se proyecta una red.
- **La leyenda de colores mentía sobre el caudal.** Rotulaba «L/s» sobre valores en metros cúbicos
  por segundo, así que una red con 830 l/s de punta se leía «0.83». Le pasaba lo mismo al resumen
  de la simulación y a la gráfica de demanda total.
- **La demanda de un nudo no cambiaba con el control temporal.** Se enseñaba la del fichero, que es
  un valor fijo, mientras la presión de al lado sí seguía al paso. Con una simulación cargada, la
  demanda es ahora la de ese instante; sin ella, la etiqueta dice «Demanda base» para que no se
  confundan un dato del fichero y un resultado.
- **Importar una red no importaba nada.** Creaba un proyecto vacío y pedía abrirlo y volver a elegir
  el mismo fichero desde dentro. Ahora crea el proyecto, carga la red y la deja abierta en el visor.
  El botón se parte en dos, «Importar red (.inp)» e «Importar proyecto (.json)», que eran dos cosas
  distintas bajo el mismo rótulo.
- La unidad se escribe `l/s` en toda la aplicación, y el resumen del visor dice «Tuberías» en vez de
  «Enlaces» —y cuenta tuberías: antes sumaba también bombas y válvulas—.

## [1.21.1] - 2026-08-24

Correcciones. No hay funciones nuevas ni cambios en la forma de usar la aplicación.

- **Simular justo después de abrir una red guardada fallaba.** La red aparecía en pantalla al
  instante —sus datos salen de la base—, pero prepararla para simular tarda un poco más. En ese
  hueco la red parecía lista y, al pulsar «Simulate» en el visor, la aplicación decía que no había
  ningún fichero cargado. Ya espera lo que tenga que esperar. Y si preparar la red falla, ahora se
  dice: antes no había forma de saber que podías verla pero no simularla.
- **Mientras simulaba se dibujaban dos barras de progreso** en lugar de una.
- Corregidas las instrucciones de instalación de los README en castellano y catalán, que mandaban
  descargar la versión 1.15.0.

## [1.21.0] - 2026-08-24

Arreglos en el visor de redes. El cuadro con las cifras de un nudo o una tubería ya sigue al
control temporal, y el botón de simular del visor deja de parecer que no hace nada.

- **El cuadro de un elemento se quedaba con las cifras del momento del clic.** Al pinchar un nudo o
  una tubería aparecía su ficha —presión, caudal, velocidad—, pero mover el control temporal no la
  cambiaba: seguía enseñando el paso que hubiera cuando la abriste, así que las cifras podían no
  tener nada que ver con el instante que estabas mirando. Ahora se leen del paso vigente, tanto en
  el esquema como en el mapa. La ficha de una tubería en el mapa enseña además la velocidad, que ya
  se calculaba y no se mostraba.
- **El botón «Simulate» del visor calculaba y no se veía el resultado.** La simulación corría de
  verdad, pero lo que devolvía no llegaba a la barra de tiempo, ni a los colores de la red, ni al
  panel de resultados, así que no había forma de saber que había pasado algo. Ya llega. Y calcula la
  simulación completa en el tiempo, no sólo el instante inicial: eso último nunca había funcionado
  por ese camino, aunque se pidiera.
- **Se retira el botón de cargar un fichero `.inp` de la cabecera del visor.** Estaba junto a la red
  que ya se está viendo y sólo llevaba a confusión. Cuando no hay ninguna red cargada, el visor
  sigue ofreciendo cargarla en el centro, como hasta ahora.
- Corregido de paso un consumo de memoria del mapa: cada vez que cambiabas de paso o tocabas los
  ajustes de dibujo, el mapa acumulaba una copia más de sus detectores de clic, sin límite.

## [1.20.2] - 2026-08-21

Arreglos de empaquetado. En Linux, la aplicación ya puede abrir su base de datos.

- **En Linux la aplicación abría sin base de datos**: no aparecían los proyectos, ni las redes, ni
  las conversaciones. El paquete elegía un componente compilado para Alpine, que no se puede cargar
  en Ubuntu, Debian, Fedora ni ninguna otra distribución habitual, y la aplicación no llegaba a
  conectar. Ahora elige el que corresponde a tu sistema y lo comprueba antes de usarlo. Si venías
  usando el AppImage y no veías tus datos, no se habían perdido: nunca se llegó a abrir el fichero.
- **El instalador ya no lleva bases de datos dentro.** Hasta ahora viajaba una base ajena de
  pruebas, con proveedores de IA configurados dentro, y quien generaba el instalador desde el código
  metía además la suya propia con sus proyectos. Se empaqueta sólo la definición de las tablas; cada
  instalación crea la suya al arrancar, como ya venía haciendo.

## [1.20.1] - 2026-08-21

Mantenimiento de seguridad. No cambia nada de lo que ves: no hay funciones nuevas ni cambios de
comportamiento.

- **Se actualizan las dependencias con vulnerabilidades conocidas: 23 a cero**, dos de ellas
  críticas. Entre lo que sube, Electron pasa a 42.9.3, que trae los parches de seguridad de
  Chromium que la aplicación usa para dibujar toda su interfaz.
- **Antes de publicarla se comprobó que la actualización automática desde la 1.20.0 sigue
  funcionando**, que las 464 comprobaciones automáticas siguen en verde y que la aplicación
  arranca, carga una red y simula igual que antes. Es la parte con riesgo real de una
  actualización así, porque también suben las herramientas que construyen el instalador.

## [1.20.0] - 2026-08-21

Ahora puedes decirle a Boorie si una recomendación te sirve.

- **Cada medida de eficiencia energética se puede marcar como útil o como incorrecta**, tanto en
  el panel como en el chat. Si la marcas como incorrecta puedes explicar por qué, y esa
  explicación es lo más valioso que se guarda: la cifra la pone la simulación, pero *por qué* una
  medida no vale en tu red sólo lo sabes tú.
- **Lo que valoras queda guardado con la simulación que respaldó la cifra**, así que la valoración
  se puede volver a leer entera: qué se recomendó, cuánto ahorraba, sobre qué ejecución, y qué
  dijiste tú. Al volver al panel, las medidas ya valoradas aparecen marcadas en vez de
  preguntártelo otra vez.
- **Cambiar de opinión sustituye la valoración anterior** en lugar de acumular otra.

## [1.19.0] - 2026-08-21

Boorie ya te recomienda cómo gastar menos en bombeo, y cada cifra viene de una simulación.

- **Pregúntale «¿cómo puedo reducir el consumo energético del bombeo?»** y te propone medidas
  concretas. Antes de darte una cifra las simula una por una sobre tu red, así que lo que ves es
  lo que ahorra de verdad, no una estimación. En la red de pruebas: *sacar la bomba 335 de la hora
  punta ahorra 77,4 kWh y 19,49 USD al día, sin dejar a nadie sin agua*.
- **Cada ahorro cita la simulación que lo respalda**, que queda guardada en el historial del
  proyecto: si una cifra no te cuadra, puedes ir a verla.
- **También te dice lo que cuesta tener una bomba fuera de su punto óptimo.** No es una
  estimación: se simula la misma red con esa bomba trabajando en el mejor punto de su curva y se
  resta. En la red de pruebas son 155,9 kWh al día, un 46%. Va marcado como «requiere cambiar
  equipo», para que no se confunda con mover un horario.
- **Las medidas que no funcionan también se muestran**, con su cifra. Parar el bombeo en las horas
  caras suena bien y en algunas redes consume más, porque los depósitos se vacían y hay que
  recuperarlos después. Es mejor saberlo que creerse un ahorro que no existe.
- **Corregido un fallo que afectaba a los escenarios de la versión anterior**: en una red cuyos
  automatismos gobiernan el bombeo, parar una bomba no llegaba a surtir efecto —el propio control
  la volvía a arrancar— y el escenario decía que no pasaba nada. Si simulaste un paro de bomba con
  la v1.18.0 y te salió sin impacto, vuelve a lanzarlo.
- **Nada se simula sin tu confirmación**, aquí también: cada medida son dos simulaciones y en un
  equipo sin tarjeta gráfica dedicada eso lleva su tiempo, así que se te avisa antes.

## [1.18.0] - 2026-08-21

Escenarios de interrupción del servicio, y el coste energético del bombeo.

- **Puedes plantear qué pasa si algo falla, y saber a cuánta gente deja sin agua.** Rotura de
  tubería, bomba fuera de servicio, pérdida del control de los automatismos, sobredemanda por un
  incendio o sequía en el origen: cinco tipos de evento que cubren las cuatro familias de causa
  —naturales, operativas, inducidas y de demanda— y que se pueden combinar en un mismo escenario.
- **Pregúntaselo al chat en lenguaje natural.** «¿Cuántos clientes quedan sin servicio si se pierde
  el control de las bombas 4 horas?» y Boorie te propone el escenario, te lo enseña entero y espera
  tu confirmación. **Nada se simula sin que le des el visto bueno.**
- **Las cifras salen de la simulación, no del modelo.** La respuesta cita la ejecución que la
  respalda y las cifras coinciden, al decimal, con ejecutar el motor a mano. Si algo no cuadra,
  puedes ir a esa simulación en el historial del proyecto.
- **El impacto se mide contra tu red sin el evento**, así que el déficit que ya arrastraba no se
  le atribuye al escenario: es lo que separa una cifra útil de una alarmante y falsa.
- **Ya sabes lo que te cuesta bombear.** Consumo y coste por bomba, horas en marcha, potencia, y el
  reparto entre horas punta y valle según la tarifa de tu proyecto, que se configura por proyecto
  porque el precio depende del país y de la hora.
- **Boorie te dice qué bomba trabaja fuera de su punto óptimo**, comparando con la curva de
  eficiencia que declara tu propio archivo. En la red de pruebas: tres bombas al 37,5% cuando su
  curva da 70%, con el caudal un 66,7% por debajo del óptimo.
- **Y puedes comprobar si una medida ahorra de verdad**: se simula la red con ella y se resta.
  Parar el bombeo en las horas caras ahorró 118,8 kWh y 33,80 USD en una red y **consumió 48,8 kWh
  más** en otra, porque los depósitos se vaciaban y había que recuperarlos. La medida se rechaza a
  sí misma, con su cifra, en vez de prometer un ahorro que no existe.
- Todo ahorro viene con lo que le cuesta al servicio: apagar el bombeo doce horas ahorra mucho y
  deja a la red sin agua.

## [1.17.1] - 2026-08-21

El chat vuelve a responder con lo que hay indexado, en vez de decir que no hay nada.

- **Si preguntabas por tus simulaciones y Boorie contestaba «no hay datos», ya está resuelto.**
  Buscar en el conocimiento del proyecto tardaba más de lo que el chat esperaba, así que la
  respuesta salía sin una sola fuente aunque estuvieran indexadas. Ahora la búsqueda tarda una
  sexta parte y el chat cita los documentos de los que saca cada dato.
- **La búsqueda del Wisdom Center ya no dice «no encontré información» cuando sí la encontró.**
  Cuando la redacción no termina a tiempo, lo dice tal cual y enumera las fuentes que localizó,
  para que puedas ir a ellas.
- **El «Max Results» del selector de conocimiento por fin hace algo.** Antes se movía y no
  cambiaba nada; ahora decide cuántos documentos se revisan, y viene en 3, que es lo que un
  equipo sin tarjeta gráfica dedicada revisa en un tiempo razonable.
- **La comprobación de seguridad sobre lo recuperado vuelve a funcionar.** Se quedaba siempre a
  medias por falta de tiempo —un minuto por consulta sin comprobar nada— y además rechazaba
  documentos que sí respondían a la pregunta. Ahora juzga en unos segundos y acierta.
- **Boorie espera lo que hace falta para responder**: hasta tres minutos por las fuentes y ocho
  para la respuesta completa, en lugar de cortar justo antes de tenerla.

## [1.17.0] - 2026-08-20

Boorie elige el modelo con el que te responde y deja de preguntártelo.

- **El desplegable de modelos desaparece del chat.** Las respuestas las escribe siempre el
  modelo que Boorie tiene fijado para ingeniería hidráulica, así que ya no puedes acabar
  preguntándole a uno sin validar sin saberlo: el desplegable ofrecía el catálogo entero de
  NVIDIA, con modelos que ni eran Nemotron.
- **Dos papeles, cada uno con su modelo.** Uno razona sobre lo que se recupera del conocimiento
  y redacta la respuesta; otro, más rápido, reformula tu pregunta y decide qué documentos
  sirven, que es la tarea que se repite por cada fragmento y donde se nota la espera.
- **Si el modelo principal no está disponible responde el auxiliar, y la respuesta lo dice**,
  en lugar de quedarse sin contestar sin explicar por qué.
- **Debajo de cada respuesta ya no aparece el nombre del modelo.** Sigue quedando registrado
  para diagnóstico, que es donde hace falta.
- **La primera instalación descarga 2,7 GB en vez de 24 GB.** El modelo que se descargaba antes
  no podía responder en un equipo sin tarjeta gráfica dedicada: medido, tardaba unos 45 minutos
  en una respuesta que ahora sale en dos y medio.
- Ajustes → IA sigue sirviendo para tus claves y para el catálogo de cada proveedor, y ahora
  avisa de que marcar modelos ahí no cambia quién responde en el chat.

## [1.16.0] - 2026-08-20

Cada proyecto puede tener sus propios umbrales.

- **Los ajustes de indexación de simulaciones se pueden fijar por proyecto**, no sólo para todo
  Boorie: en Ajustes → General eliges si estás tocando los generales o los del proyecto activo.
  Es útil cuando un proyecto se rige por una normativa distinta o está en una etapa de ajuste
  fino.
- **Un proyecto hereda hasta que lo tocas.** Mientras no cambies nada en su ámbito, sigue los
  ajustes generales: si mañana cambias la presión mínima para todos, ese proyecto también la
  cambia. En cuanto tocas algo, se queda con lo suyo y la pantalla te lo dice.
- **«Volver a heredar»** deshace esa separación y devuelve el proyecto a los ajustes generales.

## [1.15.1] - 2026-08-20

Corrige un fallo que dejaba las redes inaccesibles en instalaciones reales.

- **Si Boorie no te dejaba abrir ni listar las redes de un proyecto, ya está resuelto.** A las
  instalaciones les faltaban tres columnas que la aplicación daba por hechas desde la v1.6.0, y
  cualquier pantalla que tocara redes fallaba. **Tus datos nunca se perdieron**: las redes, sus
  versiones y sus simulaciones seguían guardadas, sólo que la aplicación no podía leerlas. Al
  abrir esta versión se reparan solas.
- Afectaba a quien instalara de cero y a quien actualizara desde una versión anterior a la
  v1.6.0. Quien nunca vio el error no tiene nada que hacer.
- La pestaña de guardrails vuelve a poder listar las violaciones registradas.

## [1.15.0] - 2026-08-20

Ahora puedes preguntarle a Boorie qué encontró la última simulación.

- **Cada simulación deja constancia en el conocimiento del proyecto.** Al terminar una corrida,
  Boorie escribe e indexa un resumen de la ejecución, sus estadísticas, los elementos fuera de
  umbral y en qué cambió respecto a la anterior.
- **Pregúntale al chat «¿qué problemas encontró la última simulación?»** y responde con las
  anomalías reales de esa corrida —qué nudo, qué presión, cuántas horas— citando la simulación de
  la que salen.
- **No se juzga la presión de embalses ni depósitos**, que por definición no la tienen: antes el
  informe habría abierto denunciando que la fuente de la que se abastece la red estaba en déficit.
- **Los umbrales son tuyos.** Presión entre 14 y 70 m y velocidad máxima de 3 m/s por defecto —los
  valores de uso común—, ajustables porque la norma cambia con el país.
- **La simulación no espera a la indexación.** Si algo falla, la corrida sigue siendo válida: el
  historial de la red dice cómo fue y desde ahí se reintenta.
- **Al podar una versión de red se van también sus documentos**, para que el conocimiento no
  acumule respuestas sobre redes que ya no existen.
- **Lo indexado de un proyecto no se ve desde otro**, igual que el resto de su conocimiento.
- **El agente vuelve a citar el conocimiento indexado.** La búsqueda semántica llevaba tiempo
  devolviendo cero en silencio y el graduado descartaba documentos válidos: se corrigieron cuatro
  fallos que se tapaban entre sí. Una pregunta que antes tardaba siete minutos para acabar en «no
  encontré nada» ahora se responde en dos o tres, con las fuentes delante.
- **El historial de red y los ajustes que faltaban ya hablan tu idioma**, en inglés y catalán
  además de castellano, con las fechas en el formato que corresponde.

## [1.14.0] - 2026-08-19

Los documentos de un cliente se quedan en su proyecto.

- **El Wisdom Center distingue dos ámbitos**: lo **general** —normativa, buenas prácticas, el
  catálogo, compartido por todos tus proyectos— y lo **del proyecto**, que son los documentos
  internos de ese cliente. Eliges dónde buscar: sólo general, sólo del proyecto, o ambos.
- **Un documento de un proyecto no aparece en las búsquedas de otro.** En ningún modo. Es lo que
  antes no se podía garantizar: todo vivía en un único espacio sin noción de proyecto.
- **Desde un proyecto sigues viendo la normativa general**, que es lo que no debe perderse nunca.
  La herencia va en un solo sentido.
- **Cada documento dice de dónde viene**, para que una cita de una norma no se confunda con un
  documento interno de tu cliente.
- **Subir al ámbito de un proyecto es una decisión explícita**: sólo ocurre si has elegido ese
  ámbito. Que un documento interno acabe visible para todos no puede ser un descuido.
- Tus documentos actuales quedan en el ámbito general —que es lo que son— sin perder nada ni
  reindexar.

## [1.13.0] - 2026-08-19

Tu red tiene historia, y puedes volver a cualquier punto de ella.

- **Reimportar un `.inp` corregido ya no destruye lo anterior.** Antes Boorie rechazaba el
  guardado si ya había una red con ese nombre; ahora congela el estado que había y lo deja en el
  historial.
- **Cada red tiene su historial de versiones.** Guarda una versión con una nota de qué cambió,
  márcala como hito para que no se pode nunca, compárala con la anterior —te dice qué nudos y
  tramos se añadieron, se quitaron o se modificaron— y restaura cualquiera. Restaurar guarda antes
  el estado actual, así que volver atrás no cuesta perder lo de hoy.
- **Instantáneas del proyecto entero**, para responder «¿cómo estaba esto en la entrega de
  marzo?». Anotan qué versión de cada red estaba vigente y las protegen de la limpieza automática.
- **Cada simulación queda atada a la versión de red con la que se corrió**, y puedes comparar dos
  ejecuciones: cuánto se movieron las presiones, los caudales y las velocidades, y qué elementos
  cambiaron más.
- **Puedes exportar una versión —o una instantánea entera— a un fichero y abrirla en otra
  instalación de Boorie.** El paquete se comprueba al importarlo: si llegó a medias o alguien lo
  editó, no se importa nada.
- **La limpieza del historial se configura** en Configuración → General. Se conservan siempre los
  hitos, lo que sujeta una instantánea y la versión más reciente.

## [1.12.0] - 2026-08-19

El reloj de la simulación es el de tu modelo, y puedes elegir qué miras.

- **El control temporal marca el tiempo real de tu simulación.** Si tu modelo reporta cada
  15 minutos, el reloj avanza 15 minutos por paso; antes sumaba una hora fija, así que corría
  cuatro veces más rápido, y la fecha que enseñaba —un jueves de octubre con hora australiana—
  no salía de ningún dato. Ahora te dice el momento, el paso, cada cuánto reporta el modelo y
  cuánto dura, todo leído de tu `.inp` y de los resultados de WNTR.
- **Sin hora declarada en el `.inp`, el tiempo se muestra transcurrido** (`+04:15:00`) en vez de
  fingir una hora del día. Si tu modelo declara su hora de arranque, se usa la suya.
- **Mover la barra repinta el mapa.** Antes cambiaba el reloj y los colores se quedaban en el
  primer paso.
- **Una simulación de un solo paso ya no enseña reproductor**, que no llevaba a ninguna parte.
- **Puedes colorear la red por presión, demanda, caudal o velocidad**, y la leyenda te dice el
  rango real de tu red en ese paso en lugar de un máximo fijo que saturaba en cuanto la red se
  salía de él.
- **Puedes encender y apagar la red por tipo de elemento**: nudos de consumo, depósitos, embalses,
  tuberías, bombas y válvulas, con el contador de cada uno al lado. Con miles de nudos es lo que
  permite mirar sólo las bombas, o el trazado sin la nube de acometidas.
- **Al pulsar «Simulaciones» sin una red cargada, Boorie te dice que hace falta una y te da el
  botón para importarla.** Antes te dejaba en la pantalla de importar sin explicar nada.
- **«Abrir» en la lista de proyectos abre el proyecto.** Antes sólo lo marcaba como activo, así
  que si ya lo era no ocurría nada.

## [1.11.0] - 2026-08-19

Un solo visor, y una red que se puede ver aunque no se sepa dónde está.

- Tu red se puede ver como **esquema** aunque no se pueda situar en el mapa. Una red sin
  coordenadas, o con un sistema que nadie ha declarado, ya no se queda sin ninguna vista: el
  aviso del mapa te ofrece verla como esquema, con sus depósitos, embalses y bombas, y puedes
  pinchar un nudo o un tramo para ver sus datos.
- Si tu `.inp` trae coordenadas de dibujo en vez de coordenadas reales —las que van de 19 a 335
  en lugar de rondar el millón—, Boorie te lo dice en vez de invitarte a declarar un EPSG que
  plantaría tu red en otro continente sin avisar.
- Todos los ajustes del mapa están en un solo panel: vista, mapa base, etiquetas, opacidad,
  tamaño de nudo, grosor de tramo y simbología. Antes estaban repartidos en tres sitios y la
  mayoría no llegaba al dibujo: la opacidad, los dos interruptores de presiones, los rangos y
  el «coloca tu red pinchando el mapa» no hacían nada.
- La vista de satélite vuelve. Estaba desactivada para todos los equipos y el mensaje decía
  «no compatible con su sistema» sin haber mirado el sistema.
- Cambiar el mapa base ya no borra tu red del mapa.
- Con la ventana maximizada ya no se corta la fila de botones del visor.
- El botón «Abrir» de la lista de proyectos abre el proyecto. Antes sólo lo marcaba como activo,
  así que si ya lo era no ocurría nada.
- Por dentro se retiran diez visores que no usaba nadie —unas 4.700 líneas— y queda uno solo
  documentado como canónico.

## [1.10.0] - 2026-08-19

Tu red se sitúa en el mapa donde tú digas, no donde Boorie se imagine.

- Boorie ya no adivina el sistema de coordenadas de tu red: te lo pregunta. Un selector nuevo te
  deja declarar el EPSG —los 120 husos UTM, MAGNA-SIRGAS de Colombia, ETRS89 y ED50 de España,
  ITRF2008 de México, o cualquier código que escribas— y te enseña dónde va a caer el centro de la
  red antes de que aceptes.
- Una red sin sistema declarado ya no se dibuja en un sitio inventado: el mapa te dice que falta
  declararlo y te da el botón para hacerlo. Antes, cualquier red que no encajara en los rangos con
  los que se programó acababa pintada en el Caribe colombiano sin avisar de nada.
- Cambiar el EPSG recoloca la red al instante, sin volver a cargar el `.inp`.
- Si la red reproyectada cae fuera del país de tu proyecto, Boorie te avisa. Es la forma de cazar
  un huso equivocado antes de ponerte a trabajar sobre una ubicación falsa.
- Las coordenadas de tu `.inp` no se tocan nunca: la reproyección existe sólo para pintar el mapa,
  así que el fichero que guardaste sigue siendo exactamente el tuyo.

## [1.9.0] - 2026-08-19

Boorie empieza por tus proyectos, y lo del proyecto cuelga de ahí.

- El menú se organiza en tres bloques: lo que pertenece al proyecto activo, las herramientas
  que funcionan sin él y lo del sistema. Antes era una lista plana donde «Red WNTR» —que sin
  proyecto no lleva a ninguna parte— estaba al mismo nivel que «Configuración».
- El nombre del proyecto en el que trabajas está siempre a la vista en el menú, y de él cuelgan
  su red, sus simulaciones y su chat. Sin proyecto activo, esos ítems no aparecen y el menú lo
  dice.
- «Proyectos» te enseña siempre tu lista, con el proyecto activo marcado. Antes, con un proyecto
  abierto, esa pantalla mostraba lo mismo que «Red WNTR» y no había forma de volver a la lista
  para cambiar de proyecto sin cerrarlo primero.
- El chat general y el chat del proyecto son dos entradas distintas: el general para preguntar
  de ingeniería sin proyecto delante, el del proyecto para hablar de tu red. Cada uno lista sus
  propias conversaciones, y la que empieces queda atada al proyecto sólo si es la del proyecto.
- Si abres Boorie sin proyecto activo, entra en Proyectos en vez de dejarte en una pantalla que
  necesita uno. Si lo tienes, sigue abriendo donde lo dejaste.

## [1.8.0] - 2026-08-19

El chat deja de hablar de tu red de oídas: ahora la tiene delante y puede consultarla.

- El agente recibe los datos reales de la red cargada —nudos, depósitos, tuberías, longitud
  total, demanda y rango de diámetros— en lugar de un escueto «hay una red cargada». Antes,
  a «¿cómo mejoro el flujo en el nudo J3?» respondía consejos genéricos sobre limpiar una
  junta mecánica, sin enterarse de que J3 es un nudo de tu red.
- Puede consultar un nudo o un tramo concreto cuando se lo preguntas, en vez de responder
  con cifras aproximadas. En una red de 92 nudos el resumen no cabe entero en la conversación,
  así que mira sólo lo que necesita para responderte.
- La cabecera del chat indica qué red está viendo el agente. Si no ve ninguna, lo dice y te
  explica que cargues un archivo .inp en el proyecto.
- Sin proyecto abierto, el chat responde con conocimiento general de ingeniería hidráulica y
  con tu base de conocimiento, pero ya no describe redes que no tiene delante ni suelta
  ejemplos numéricos que puedan confundirse con la tuya.
- Cuando el modelo que usas no admite consultas a la red, el agente lo sabe y te dice que no
  puede mirarlo, en lugar de estimarlo.

## [1.7.0] - 2026-08-18

Boorie dice qué falta y ofrece el botón que lo resuelve, en lugar de dejarte adivinando.

- Si entras en la red hidráulica sin un proyecto activo, Boorie te lo dice y te ofrece
  elegir uno. Antes te cambiaba la pantalla por la lista de proyectos sin explicar por
  qué: el menú marcaba «Red WNTR» y el contenido era otro, sin una palabra.
- Los ítems del menú que necesitan algo aparecen atenuados y con un candado, y al pasar
  el ratón te dicen qué les falta. Siguen pudiéndose pulsar: así llegas a la pantalla que
  te lo explica y te lo resuelve, en vez de encontrarte un botón muerto.
- El tutorial de primer uso ya no termina en la calculadora: te lleva a crear un proyecto
  y cargar tu red, que es lo que necesita el resto de la aplicación.
- La calculadora sigue funcionando sola, sin pedirte ningún proyecto.
- Los nombres del menú ya salen en tu idioma. «Projects», «Calculator» y «WNTR Network»
  estaban en inglés aunque tuvieras la aplicación en español o catalán.

## [1.6.0] - 2026-08-18

La simulación de interrupción del servicio dice ahora a cuánta gente deja sin agua.

- Al simular la falla de una tubería, bomba o válvula, Boorie calcula además cuántos
  habitantes se quedan sin servicio, en qué nudos, cuánto dura el déficit y cuánta agua
  no llega a entregarse. Sale todo de la misma ejecución: no hay que lanzar una segunda
  simulación ni volver a describir la avería.
- Puedes ajustar el módulo de demanda de tu zona en litros por habitante y día. Por
  defecto son 200, el valor típico de diseño en América Latina, y el resultado se
  recalcula al cambiarlo.
- Si indicas cuántos habitantes tiene una acometida, Boorie traduce la población a
  número de clientes afectados. Si no lo indicas, no se inventa la cifra.
- Boorie separa lo que causa la avería de lo que la red ya tenía mal. Si un sector
  llevaba tiempo sin presión suficiente, esa gente no se suma a la que deja sin agua la
  falla nueva, y verás ambas cifras por separado.
- Las simulaciones de interrupción pasan a calcularse con demanda dependiente de la
  presión, que es lo correcto cuando falta agua. Antes un nudo con muy poca presión se
  daba por bien servido y el impacto salía en cero. Las presiones que ya se mostraban
  cambian apenas unos centímetros.
- Corregido que las horas fuera de servicio pudieran superar la duración de la propia
  simulación: 24 horas simuladas llegaban a reportar 25 horas de corte.
- Si la simulación no converge en algún instante, Boorie lo avisa en lugar de presentar
  cifras poco fiables como si fueran buenas.

## [1.5.2] - 2026-08-18

Un único proyecto activo para toda la aplicación, y las redes y cálculos pasan a
guardarse en el proyecto en lugar de solo en este equipo.

- El proyecto en el que trabajas es ahora el mismo en todas las vistas: el chat, la red
  y el Wisdom Center comparten contexto. Antes cada pantalla llevaba su propia
  selección, así que podías estar en un proyecto en la red y en otro distinto en el
  chat sin ningún aviso.
- Al cerrar y reabrir Boorie se recupera el último proyecto en el que estabas.
- Si abres una conversación que pertenece a otro proyecto, Boorie avisa y te deja
  elegir si cambias de proyecto o sigues en el actual, para que el asistente no
  responda con el contexto equivocado.
- Tus redes y cálculos se guardan en el proyecto y no solo en el navegador del equipo.
  Al actualizar se trasladan solos, y los datos anteriores se conservan intactos por si
  acaso.
- Una red guardada se abre aunque hayas movido o borrado el archivo .inp original.
- Los escenarios derivados de una red, como una esqueletización, pueden guardarse
  colgando de ella con su propia carpeta de resultados, en vez de quedar como proyectos
  sueltos. Se sigue pudiendo guardarlos como proyecto aparte.
- Corregido que al analizar o simular pudiera usarse una red distinta de la que se
  muestra en pantalla.

## [1.5.1] - 2026-08-10

Estabilización del arranque de Python/WNTR en Windows, corrección del indexado RAG y mejoras
en las rutinas de resiliencia.

- WNTR vuelve a detectarse tras reiniciar la aplicación en Windows: la ruta del entorno de
  Python ahora se conserva entre sesiones.
- El asistente de preparación explica por qué falla una instalación en lugar de mostrar sólo
  «verification-failed», e indica qué paquete falta y por qué.
- Se requiere Python 3.10 – 3.13. La 3.14 no sirve todavía, porque WNTR no publica paquete
  para esa versión. Un entorno anterior fuera de ese rango se conserva y se recrea.
- «Reindexar» en el Wisdom Center vuelve a reindexar: antes borraba los fragmentos del
  documento y reportaba éxito sin recrearlos.
- El estado de la base vectorial que muestra la aplicación se consulta de verdad, en vez de
  darse por bueno.
- Los indicadores de resiliencia se presentan en tabla con encabezados, distinguiendo el
  escenario anterior del posterior a la interrupción simulada.
- Los nudos afectados por una interrupción del servicio se resaltan sobre el mapa.
- La curva de fragilidad y los indicadores de resiliencia se pueden exportar a CSV.
- Cada rutina de resiliencia avisa de cuánto puede tardar antes de ejecutarse.
- Nueva sección «Acerca de» en Configuración, con la versión instalada y este historial.

Validada mediante nueve candidatos de liberación (rc.1 – rc.9).

## [1.5.0] - 2026-07-27

Rutinas de resiliencia para el módulo WNTR Network.

- Esqueletización de redes, con guardado de la red simplificada como proyecto nuevo.
- Simulación de interrupción del servicio por falla de componentes.
- Indicadores de resiliencia de la red: índice de Todini, entropía y redundancia hidráulica.
- Curva de fragilidad de componentes frente a intensidad sísmica.
- Corregida la interfaz que se quedaba congelada al cambiar el modelo de embeddings.
- El chat vuelve a recibir el contexto del proyecto activo.

## [1.4.4] - 2026-07-09

Base vectorial integrada en la aplicación.

- Milvus embebido: ya no hace falta Docker ni un servicio externo para el indexado.
- Mejoras en la visualización de redes sobre mapa y en el chat.
- Documentación de instalación actualizada en castellano, inglés y catalán.

## [1.4.3] - 2026-06-30

Correcciones de indexado en Windows y de contexto de proyecto.

- Los proyectos vuelven a aparecer en el chat.
- Corregida la indexación del Wisdom Center en Windows.
- Resueltas varias vulnerabilidades en dependencias.
- El registro de actividad de la aplicación deja de escribir traza de depuración en uso
  normal, reduciendo el tamaño de los logs.

## [1.4.2] - 2026-05-11

Estabilización de la integración continua y corrección de defectos asociados.

- Corregido el empaquetado, que se invocaba dos veces y podía publicar sin querer.
- Resueltos los errores de tipos y de estilo que impedían compilar el proceso principal,
  junto con cinco defectos reales detectados al hacerlo.
- Restaurada la auditoría de seguridad en el proceso de integración continua.
