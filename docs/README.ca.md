# Boorie - Client d'Escriptori AI Avançat per a Enginyers Hidràulics

![Logo de Boorie](resources/icon.png)

**Boorie** és un client d'escriptori AI especialitzat dissenyat específicament per a enginyers hidràulics. Construït amb tecnologies web modernes i integrat amb capacitats AI avançades, combina xat AI multiproveïdors amb eines especialitzades d'enginyeria hidràulica, integració WNTR per a anàlisi de xarxes d'aigua i funcions completes de gestió de projectes.

## 🎯 Característiques Principals

### 🤖 Integració AI Multiproveïdors
- **Proveïdors Suportats**: OpenAI, Anthropic Claude, Google Gemini, OpenRouter, Ollama
- **Context Especialitzat**: Experiència en el domini d'enginyeria hidràulica
- **Sistema RAG**: Recuperació de coneixement de documentació tècnica i regulacions
- **Respostes Conscients del Context**: Processament de consultes específiques d'enginyeria

### 🔧 Eines d'Enginyeria Hidràulica
- **Integració WNTR**: Anàlisi amb Water Network Tool for Resilience
- **Anàlisi de Xarxes**: Carregar i visualitzar fitxers EPANET (.inp)
- **Simulacions Hidràuliques**: Executar simulacions completes de sistemes d'aigua
- **Motor de Càlcul**: Dimensionat de canonades, selecció de bombes, càlculs de volum de dipòsits
- **Compliment Normatiu**: Suport per a múltiples estàndards regionals

### 📊 Analítiques Avançades
- **Microsoft Clarity**: Analítiques completes de comportament de l'usuari
- **Seguiment de Rendiment**: Seguiment especialitzat per a càlculs hidràulics
- **Monitoratge d'Errors**: Seguiment i informe d'errors en temps real
- **Perspectives d'Ús**: Analítiques detallades per a fluxos de treball d'enginyeria

### 🌐 Visualització de Xarxes
- **Diagrames Interactius**: Integració vis-network per a xarxes hidràuliques
- **Vistes Geogràfiques**: Integració Mapbox per a anàlisi espacial
- **Topologia de Xarxa**: Anàlisi de connectivitat i components
- **Actualitzacions en Temps Real**: Visualització dinàmica de resultats de simulació

### 🗂️ Gestió de Projectes
- **Projectes Hidràulics**: Crear i gestionar projectes d'enginyeria
- **Gestió de Documents**: Pujar i organitzar documents tècnics
- **Col·laboració en Equip**: Suport de projectes multiusuari
- **Control de Versions**: Seguiment de canvis i historial de projectes

## 📦 Descarregar i Instal·lar

### 🚀 Última Versió - v1.53.1

| Plataforma | Arquitectura | Descàrrega | Mida |
|------------|-------------|------------|------|
| 🍎 **macOS** | ARM64 (M1/M2/M3) | [Boorie-1.53.1-arm64.dmg](https://github.com/Boorie-AI/boorie_cliente/releases/download/v1.53.1/Boorie-1.53.1-arm64.dmg) | ~324 MB |
| 🪟 **Windows** | x64 | [Boorie-Setup-1.53.1.exe](https://github.com/Boorie-AI/boorie_cliente/releases/download/v1.53.1/Boorie-Setup-1.53.1.exe) | ~252 MB |
| 🐧 **Linux** | x64 | [Boorie-1.53.1.AppImage](https://github.com/Boorie-AI/boorie_cliente/releases/download/v1.53.1/Boorie-1.53.1.AppImage) | ~403 MB |



### 📝 Novetats a v1.53.1
- La base de coneixement arrenca una sola vegada. En la primera obertura, amb la carpeta de dades buida, Boorie preparava Milvus dues vegades alhora: cada col·lecció es creava per partida doble, el registre s'omplia d'errors «File exists» i la de converses podia no carregar-se. Ara es prepara una sola vegada.
- Vegeu les [notes completes de la release](https://github.com/Boorie-AI/boorie_cliente/releases/tag/v1.53.1).

### 📝 Novetats a v1.53.0
- La corba de fragilitat sísmica accepta la Intensitat de Mercalli Modificada (IMM), per a les zones que només tenen mapes d'intensitat i no PGA ni PGV. Cada grau es converteix a velocitat del sòl (PGV) amb Worden et al. (2012) i la corba es calcula allà; l'eix va en números romans, cada punt mostra el seu PGV equivalent i el CSV el porta. La conversió està ajustada amb sismes de Califòrnia i és aproximada, i la metodologia ho diu.
- Amb la corba en PGV es llegeix a dalt la IMM equivalent, i els textos i el CSV de la corba segueixen l'idioma de l'aplicació.
- Vegeu les [notes completes de la release](https://github.com/Boorie-AI/boorie_cliente/releases/tag/v1.53.0).

### 📝 Novetats a v1.52.0
- WNTR torna a instal·lar-se en equips nous: des de l'1 de novembre una de les seves dependències va deixar de portar un paquet que WNTR necessita sense declarar-lo, i en una instal·lació nova la xarxa hidràulica no funcionava. Ara Boorie l'instal·la a part.
- Al Mac, Boorie avisa que hi ha una versió nova, amb un enllaç per descarregar-la. I en sortir es demana l'enquesta d'ús, amb un avís que l'aplicació no fa servir les respostes; es torna a demanar a cada sortida fins que es publica.
- Vegeu les [notes completes de la release](https://github.com/Boorie-AI/boorie_cliente/releases/tag/v1.52.0).

### 📝 Novetats a v1.51.0
- Boorie passa a Electron 45, amb pegats de seguretat fins a la primavera de 2027 (la 42 ja no en rep), i deixa de confiar en uns certificats d'eMudhra compromesos. **Al Mac cal macOS 13 (Ventura) o posterior.**
- Els diàlegs d'obrir i desar recorden l'última carpeta, i les sessions de Google i Microsoft es desen xifrades amb el clauer del sistema també a Windows i Linux.
- Vegeu les [notes completes de la release](https://github.com/Boorie-AI/boorie_cliente/releases/tag/v1.51.0).

### 📝 Novetats a v1.50.1
- En una instal·lació nova, els proveïdors d'IA apareixen des de la primera arrencada. De tant en tant, la primera vegada que s'obria Boorie, «Configuració d'IA» sortia sense cap proveïdor i no hi havia on posar una clau; s'arreglava en tornar-la a obrir.
- Vegeu les [notes completes de la release](https://github.com/Boorie-AI/boorie_cliente/releases/tag/v1.50.1).

### 📝 Novetats a v1.50.0
- Les xarxes desades per EPANET a Windows amb accents ja es carreguen, i les que fan servir Darcy-Weisbach o tenen vàlvules PBV o GPV se simulen tal com són, amb EPANET.
- Un sistema de coordenades equivocat ja no bloqueja el mapa, el sistema es pot declarar un cop per projecte i canviar des del visor, i l'avís de xarxa fora del país ja salta.
- Boorie pregunta abans de tancar-se, el panell dret del visor es torna a obrir i les fletxes de cabal es veuen al mapa i a l'esquema, de la mida del nus.
- Boorie es veu sencera en pantalles petites, la calculadora s'adapta a la finestra i hi ha un sol formulari per crear projectes.
- A Windows, la base de coneixement ja no es queda en «Milvus unavailable» després d'un tancament desafortunat.
- Vegeu les [notes completes de la release](https://github.com/Boorie-AI/boorie_cliente/releases/tag/v1.50.0).

### 📝 Novetats a v1.49.0
- Amb el servei al núvol saturat, la pantalla diu que s'està esperant —per exemple «NVIDIA està saturat; es torna a provar d'aquí a 8 s (2 de 4)», amb compte enrere— en lloc de només «pensant».
- L'idioma de Configuració i el de l'aplicació ja no es contradiuen: mana sempre el triat a Configuració, i la primera vegada es pren el del sistema si és castellà, català o anglès.
- Un enllaç en una resposta o en un document ja no pot treure Boorie de l'aplicació: les pàgines web i el correu s'obren al navegador i al client de correu del sistema, i la resta es bloqueja.
- L'informe d'«Ajuda i comentaris» ja no s'omple d'avisos d'arrencada que no són errors.
- Vegeu les [notes completes de la release](https://github.com/Boorie-AI/boorie_cliente/releases/tag/v1.49.0).

### 📝 Novetats a v1.48.0
- Amb els models al núvol, la resposta es veu mentre s'escriu, com amb el model local, i també amb un projecte obert. El text arriba ja net, i el «Revisant…» va sota la resposta en lloc de tapar-la.
- La cerca als teus documents també es pot fer a NVIDIA: Configuració → Configuració d'IA → «On es processa la cerca», amb la clau que ja fa servir el xat i després de donar el consentiment. Amb NVIDIA, les preguntes en castellà troben el que busquen en un llibre en anglès.
- Una resposta tallada per llargada o per temps conserva el que ha arribat amb un avís; un error a mitges ja no passa per una resposta completa; i amb el servei al núvol saturat, Boorie espera i la torna a demanar en lloc de perdre-la.
- A cada model al núvol se li demana la llargada que admet, així que els antics ja no rebutgen la pregunta; sense adjunt, les fonts de la base de coneixement es retallen perquè hi càpiguen; i amb el model local ja no es perden trossos de la resposta.
- Vegeu les [notes completes de la release](https://github.com/Boorie-AI/boorie_cliente/releases/tag/v1.48.0).

### 📝 Novetats a v1.47.0
- Copiar la conversa sencera d'un clic per enganxar-la a Word o al Bloc de notes. El botó és a la capçalera del xat i diu «Copiat». A Word s'enganxa amb negretes, llistes, taules amb vores i les fórmules en text llegible; al Bloc de notes, com a text net.
- Els autors hi van com a «Usuari» i «Assistent» en l'idioma de l'aplicació; d'un document adjunt només hi va el nom, i al final el mateix avís que porta l'exportació.
- Amb NVIDIA, una resposta que es talla a mitges ja no es perd: es mostra el que ha arribat amb un avís que ha quedat incompleta, en lloc de llençar-ho i repetir la pregunta des de zero.
- Els proveïdors al núvol només queden actius amb una clau que funciona: cadascun surt una sola vegada i queda apagat fins que «Prova» n'accepta la clau. En obrir aquesta versió s'apaguen sols els que no en tenen.
- Anthropic, OpenAI, OpenRouter i Google redacten com NVIDIA: «Prova» distingeix una clau no vàlida de la manca de crèdit, de xarxa o d'un servei caigut, els models surten del vostre compte i les respostes llargues arriben senceres.
- Vegeu les [notes completes de la release](https://github.com/Boorie-AI/boorie_cliente/releases/tag/v1.47.0).

### 📝 Novetats a v1.46.0
- Les claus dels proveïdors al núvol es desen xifrades amb el clauer del sistema (Windows, macOS i, a Linux, GNOME Keyring o KWallet), i les que ja hi havia es xifren soles la primera vegada que s'obre aquesta versió. Configuració ja no mostra la clau: només si n'hi ha una i els seus quatre últims caràcters.
- Res no surt cap a un model extern sense el teu consentiment. La primera vegada que tries un model al núvol, Boorie diu quines dades li enviarà —la pregunta, l'historial, l'adjunt, fragments dels teus documents i el context de la xarxa i del projecte— i a qui. Si no ho acceptes, continua responent el model local.
- Amb NVIDIA respon Nemotron Ultra i cita el que de debò ha llegit: cada fragment d'un llibre adjunt porta la seva pàgina impresa, les cites que no són en allò llegit es marquen i una segona revisió comprova la resposta contra el document.
- Les respostes llargues ja no es queden a mitges, amb NVIDIA ja no es tallen per un temps fix, i «Prova» comprova de debò la clau de NVIDIA.
- Vegeu les [notes completes de la release](https://github.com/Boorie-AI/boorie_cliente/releases/tag/v1.46.0).

### 📝 Novetats a v1.45.0
- Informar d'un problema o suggerir una millora des de la mateixa aplicació. «Ajuda i comentaris» és al peu de la barra lateral, a qualsevol pantalla, i a Configuració → Quant a. El formulari s'obre damunt del que estiguis fent, sense perdre-ho. «Obre a GitHub» deixa l'issue redactat amb la plantilla de l'equip, i «Copia l’informe» el copia per a qui no tingui compte de GitHub.
- Si marques «Inclou informació tècnica», l'informe afegeix la versió, el sistema, Python, la pantalla on eres i els últims avisos de l'aplicació, sense rutes personals ni correus, i abans d'enviar-lo pots veure exactament què s'enviarà.
- A Quant a apareixen el sistema i la versió de Python que fa servir Boorie, i l'historial de versions mostra la data correcta —a Amèrica sortia el dia anterior— i sense els asteriscs del format.
- Vegeu les [notes completes de la release](https://github.com/Boorie-AI/boorie_cliente/releases/tag/v1.45.0).

### 📝 Novetats a v1.44.0
- «Instal·la les dependències» torna a funcionar en la primera arrencada. La finestra «S’està preparant Boorie» sortia alhora que l'avís «Abans de començar» i es pintava al damunt, però l'avís seguia obert a sota i es quedava els clics: el botó no feia res, no sortia cap progrés i `pymilvus` seguia pendent, així que la base de coneixement no podia indexar. Ara l'avís surt primer i la finestra de Python apareix en acceptar-lo.
- Si la instal·lació acaba i alguna cosa encara no carrega, la finestra diu què falta, per què i on és el registre, i el botó passa a «Torna-ho a provar». La barra de progrés ja no es buida amb cada línia de pip.
- A Linux, el dock mostra el logotip de Boorie i no una roda dentada.
- Vegeu les [notes completes de la release](https://github.com/Boorie-AI/boorie_cliente/releases/tag/v1.44.0).

### 📝 Novetats a v1.43.0
- Amb un document adjunt i el model local, arriba al model molt més del document. Ollama carregava qualsevol model amb 4096 tokens de context: amb qwen2.5:7b, d'un llibre de 216 pàgines es llegien 9 dels seus 621 fragments, i cap d'útil. Ara cada model rep el context que admet, fins a 8192: amb qwen2.5, 23 fragments.
- Una pregunta en castellà sobre un document en anglès es cerca amb els termes del document. Un glossari d'hidrogeologia i hidràulica tradueix els conceptes —«prova amb cabal variable» és un *step drawdown test*— i, si no n'hi ha prou, el mateix model escriu consultes en l'idioma del document. Cada part de la pregunta porta els seus fragments i el model els rep agrupats.
- Vegeu les [notes completes de la release](https://github.com/Boorie-AI/boorie_cliente/releases/tag/v1.43.0).

### 📝 Novetats a v1.42.2
- «De què parla el capítol 4?» sobre un document adjunt llegeix el capítol 4. Llegia la portada: el document era en anglès, les paraules de la pregunta no hi apareixien i el «4» no es cercava.
- Ara es cerquen capítols, seccions, taules, figures i annexos pel seu número —en castellà, català i anglès, també «capítol IV» o «capítol cinc»—, i es distingeixen de l'índex, dels números de pàgina i de les taules.
- Les parts d'un document adjunt es trien també per significat: una pregunta per la «pèrdua de càrrega» troba el que el llibre anomena «well loss». El document es prepara una vegada en adjuntar-lo, amb el progrés a la vista, i es guarda per a després.
- Vegeu les [notes completes de la release](https://github.com/Boorie-AI/boorie_cliente/releases/tag/v1.42.2).

### 📝 Novetats a v1.42.1
- Amb un document adjunt al xat, el document va abans que la documentació. Les fonts de la base de coneixement entraven primer i l'adjunt es quedava amb el que sobrava: amb el model local, d'un escanejat de 5 pàgines només es llegia 1 dels seus 41 fragments.
- Ara el document reserva el seu lloc primer —a la mateixa prova, 9 fragments— i les fonts entren en el que quedi, començant per les més rellevants. Si alguna es queda fora, sota la resposta es diu quantes.
- Vegeu les [notes completes de la release](https://github.com/Boorie-AI/boorie_cliente/releases/tag/v1.42.1).

### 📝 Novetats a v1.42.0
- Un document llarg adjunt al xat ja no es retalla sense avisar. S'enganxava sencer al missatge, i amb el model local un PDF de 76 pàgines arribava retallat a menys del 2 %, mentre la resposta semblava haver-lo llegit sencer.
- Ara, si el document no hi cap, el model llegeix els fragments més relacionats amb la pregunta, la resposta diu quants n'ha pogut llegir i es pot continuar preguntant sense tornar-lo a adjuntar. El missatge mostra la pregunta amb una fitxa del fitxer, i la documentació es consulta amb la pregunta, no amb el document.
- Els PDF escanejats es llegeixen amb OCR, sense connexió, al xat i a la base de coneixement. Si l'escaneig és tan dolent que no es pot confiar en les seves xifres, no s'utilitza i es diu per què.
- Vegeu les [notes completes de la release](https://github.com/Boorie-AI/boorie_cliente/releases/tag/v1.42.0).

### 📝 Novetats a v1.41.0
- Amb la base de coneixement activa, el xat ja no es rendeix als 15 segons de cercar a la documentació. Amb l'equip just de memòria la cerca es tallava i la pregunta sortia només amb el coneixement general del model, mentre la resposta deia «no s'ha trobat informació rellevant».
- Ara la cerca es torna a provar durant un parell de minuts abans de rendir-se; si tot i així no respon, la resposta diu que no s'ha pogut consultar la documentació. Quan la cerca va malament, la resposta pot trigar una mica més.
- Amb el tema clar, «Els meus projectes» i el visor de la xarxa ja no es queden en mode fosc.
- Vegeu les [notes completes de la release](https://github.com/Boorie-AI/boorie_cliente/releases/tag/v1.41.0).

### 📝 Novetats a v1.40.0
- Les fórmules de les respostes del xat es llegeixen com a fórmules. El model les escriu en LaTeX i el xat les mostrava tal qual —`\( t_c = \frac{2L}{a} \)`, amb les barres i les claus a la vista i els subíndexs en cursiva—.
- Ara es dibuixen amb fraccions, subíndexs, exponents i lletres gregues, en línia amb el text o centrades en la seva pròpia línia, i funciona sense connexió. Un import com «de $50 a $100» es continua veient com a text.
- Les taules de les respostes, com el càlcul pas a pas, es veuen com a taules: amb la seva capçalera i la seva quadrícula, respectant l'alineació de cada columna, i amb les fórmules i la negreta funcionant dins de les cel·les.
- Vegeu les [notes completes de la release](https://github.com/Boorie-AI/boorie_cliente/releases/tag/v1.40.0).

### 📝 Novetats a v1.39.0
- El model que redacta les respostes del xat es pot triar. Estava fix —`nemotron-mini`, en aquest equip— i només es canviava amb variables d'entorn; i aquest model no dona per a una resposta tècnica llarga.
- A Configuració → Configuració d’IA, a dalt, es tria entre l'automàtic, un model d'aquest equip (Ollama) o un d'un proveïdor extern amb clau. Amb un d'extern, l'aplicació avisa que la seva pregunta i els fragments dels seus documents surten de l'equip.
- La cerca als seus documents i l'avaluació de les fonts es continuen fent en local.
- Vegeu les [notes completes de la release](https://github.com/Boorie-AI/boorie_cliente/releases/tag/v1.39.0).

### 📝 Novetats a v1.38.2
- Amb la v1.38.1, cada vegada que s'obria l'aplicació es tornava a reorganitzar la base vectorial sencera: la comprovació de si era buida arribava abans que acabés de carregar-se. Amb una base de 298.072 fragments eren uns 11 minuts sense cerca a cada obertura. No es perdia res, només temps.
- Ara l'aplicació espera que la base vectorial estigui carregada abans de mirar-la, i si no pot saber si és buida, no la toca. El que va deixar a mitges la 1.38.1 es retira sol en arrencar.
- Obrir la Base de Coneixement durant la reorganització la tallava, i la cerca es quedava sense fonts fins a reiniciar. Ara la reorganització espera i reintenta, i continua fins al final.
- Vegeu les [notes completes de la release](https://github.com/Boorie-AI/boorie_cliente/releases/tag/v1.38.2).

### 📝 Novetats a v1.38.1
- La reorganització de la base vectorial que va portar la v1.38.0 comença de debò en obrir l'aplicació. Se li donaven uns 7 segons a la base vectorial per arrencar; si trigava més, la reorganització esperava la primera pregunta al xat i, fins aleshores, la Base de Coneixement no trobava res. Ara espera fins a cinc minuts.
- L'avís de progrés ja no diu «0 de 0 fragments» mentre encara els està comptant.
- L'assistent deia ser GPT-4 funcionant amb Ollama: un model no sap com es diu i, si se li demana que ho digui, s'ho inventa. Ara l'aplicació li diu amb quin model redacta i amb quin model d'embeddings s'han cercat les fonts.
- Vegeu les [notes completes de la release](https://github.com/Boorie-AI/boorie_cliente/releases/tag/v1.38.1).

### 📝 Novetats a v1.38.0
- Cercar en una base de coneixement gran es menjava la memòria de l'equip. En una base real de 298.072 fragments, cada cerca trigava uns dos minuts i mig, es donava per fallida i deixava el procés en 11 GB: en un equip de 16 GB, això n'hi havia prou perquè el sistema tanqués la sessió sencera. Ara triga uns 2 segons i es queda per sota de 3 GB.
- La primera vegada que vostè obri aquesta versió, la base vectorial es reorganitza sola, una vegada, copiant els vectors que ja té: en aquesta base són uns 11 minuts. La Base de Coneixement diu quant porta, i si tanca l'aplicació continua per on anava.
- El model d'embeddings per defecte passa a ser `granite-embedding:278m`: recupera millor i reindexa tres vegades més de pressa. Cal reindexar una vegada, i si falta el model, l'aplicació el demana i el descarrega.
- I una sèrie d'arranjaments pels quals el RAG no trobava res sense dir-ho: la comprovació de salut mirava un sol fragment, al model local no li arribava el prompt de sistema, i el troceig deixava la major part de cada fragment fora de la cerca.
- Vegeu les [notes completes de la release](https://github.com/Boorie-AI/boorie_cliente/releases/tag/v1.38.0).

### 📝 Novetats a v1.37.1
- Un sol document illegible impedia reindexar, cercar i revisar la base sencera. Si hi quedava un document amb text que no és UTF-8 vàlid —cosa que deixaven les extraccions de PDF de versions anteriors—, la reindexació moria abans de començar i l'error ni deia de quin document parlava.
- Ara el que és llegible funciona amb normalitat i el que no ho és s'anomena, perquè vostè sàpiga quin esborrar.
- Vegeu les [notes completes de la release](https://github.com/Boorie-AI/boorie_cliente/releases/tag/v1.37.1).

### 📝 Novetats a v1.37.0
- L'assistent responia preguntes que no són seves inventant-se la resposta: preguntat quantes hamburgueses surten d'un quilo de carn, contestava «40». Ara avisa que això queda fora del que sap, a l'instant, i obeeix els interruptors de Configuració → Guardrails.
- Un PDF del qual no es podia extreure text s'indexava igual, amb una frase inventada a dins. Ara no s'indexa i es diu per què; si és escanejat, cal passar-li OCR. Els que ja hi eren es detecten i s'anomenen.
- La base de coneixement venia apagada sense advertir-ho, així que vostè pujava documents i l'assistent responia sense mirar-los. Ara arrenca encesa quan hi ha documents indexats, i si vostè l'apaga es queda apagada.
- Vegeu les [notes completes de la release](https://github.com/Boorie-AI/boorie_cliente/releases/tag/v1.37.0).

### 📝 Novetats a v1.36.0
- L'assistent no trobava la documentació tècnica en anglès quan se li preguntava en castellà: el model que converteix el text en vectors era monolingüe. Mesurat amb deu preguntes d'hidrologia, el llibre apareixia entre els tres primers 1 de 30 vegades; ara, 30 de 30.
- I respon en l'idioma que vostè té posat a l'aplicació, no en el dels documents. Quan cita un text en un altre idioma, ho diu.
- Els informes que Boorie escriu en simular tapaven la documentació a les cerques, i se n'acumulava un de nou per cada execució amb el mateix nom que l'anterior. Ara cada cosa té el seu lloc i l'informe se substitueix en comptes d'apilar-se.
- El centre de coneixement mostra ja els resultats de la cerca per significat, que abans es demanaven i es llençaven.
- En actualitzar cal reindexar la documentació una sola vegada: el centre de coneixement ho avisa i porta el botó. No es fa sol.
- Vegeu les [notes completes de la release](https://github.com/Boorie-AI/boorie_cliente/releases/tag/v1.36.0).

### 📝 Novetats a v1.35.0
- El visor oferia recórrer una simulació que no s'havia fet: només obrint una xarxa, la barra de temps apareixia ja amb tots els passos que declara el fitxer —en una xarxa d'una setmana, 673 passos i 168 hores—.
- Recórrer-los no canviava res: les canonades no donaven cabal ni velocitat, els nusos no donaven pressió i repetien la demanda base del fitxer a tots els passos, perquè al darrere no hi havia cap simulació.
- La barra només apareix ara quan hi ha resultats de debò per recórrer.
- Vegeu les [notes completes de la release](https://github.com/Boorie-AI/boorie_cliente/releases/tag/v1.35.0).

### 📝 Novetats a v1.34.0
- La proposta d'estalvi energètic de l'assistent continuava mesurant el primer dia: encara que la xarxa declarés una setmana, i encara que el plafó del costat estigués posat en una altra cosa, el xat simulava vint-i-quatre hores fixes. El mateix bombament sortia amb dues xifres diferents segons on es preguntés.
- Ara, quan ningú demana un període concret, s'utilitza el que declara el fitxer de la xarxa.
- I el text de l'assistent deia «al dia» sobre xifres que no eren d'un dia —el consum, l'estalvi de cada mesura i el motiu pel qual es proposava—, així que la frase contradeia el número que tenia al costat. Les tres diuen ara el període que es va simular.
- Vegeu les [notes completes de la release](https://github.com/Boorie-AI/boorie_cliente/releases/tag/v1.34.0).

### 📝 Novetats a v1.33.0
- L'índex de Todini sortia amb dos valors diferents segons on es mirés: 0,4027 a la targeta d'anàlisi i 0,3841 al plafó d'indicadors, per a la mateixa xarxa. Cap dels dos estava malament —l'índex es calcula a cada instant de la simulació i puja i baixa amb el consum del dia i el nivell dels dipòsits, així que el que es veu és una mitjana— però cada pantalla feia la mitjana d'un període diferent.
- Ara el període es tria una sola vegada i ve dit al costat de la xifra: 1 dia, 3 dies, 1 setmana o la durada del fitxer de la xarxa, que és l'opció de partida. Substitueix el camp «Duració simulació (h)».
- L'anàlisi energètica mesurava sempre el primer dia, durés el que durés la xarxa. Passa al mateix període que la resta, i diu quin ha fet servir.
- Els embassaments apareixien com els nusos més crítics de la xarxa: la seva pressió és zero per definició, així que desplaçaven els nusos de consum que sí que tenien un problema real.
- «Nivell de servei» apareixia sempre buit, amb qualsevol xarxa. Ja es calcula, amb el mateix criteri que el plafó d'indicadors.
- Vegeu les [notes completes de la release](https://github.com/Boorie-AI/boorie_cliente/releases/tag/v1.33.0).

### 📝 Novetats a v1.32.0
- Obrir el centre de coneixement amb molts documents s'enduia l'aplicació. Per escriure «90 fragments» al costat de cada títol es carregava a memòria el vector de cada fragment —uns 29 KB cadascun— i els comptava allà: en una base d'1,1 GB això és demanar prop d'un gigabyte cada vegada que s'obre el plafó, i un altre cop després de cada càrrega. Ara aquests comptes els fa la base de dades.
- Un document podia quedar indexat sobre el paper i absent de la cerca. La base vectorial es creava sempre amb la mida del model local, així que allò indexat amb OpenAI es rebutjava a cada inserció sense dir res, i la cerca semàntica no el trobava mai.
- El desplegable de models d'indexació ja no ofereix opcions que no poden funcionar —OpenAI sense clau, o models d'Ollama que no estan instal·lats—, i quan no n'hi ha cap de disponible explica què cal instal·lar.
- El comptador de la càrrega per carpeta deixa d'ensenyar números que no corresponen: comptava els documents que sortien bé en lloc de per quin anava.
- Vegeu les [notes completes de la release](https://github.com/Boorie-AI/boorie_cliente/releases/tag/v1.32.0).

### 📝 Novetats a v1.31.0
- L'assistent feia les anàlisis a mitges: llegia la xarxa i allà s'acabava, així que calia executar el panell a mà i tornar a explicar-li al xat els números que s'acabaven de veure. Ara executa ell la corba de fragilitat i la calculadora, i proposa —per tal que vostè els confirmi— les anàlisis que exigeixen simular la xarxa sencera, que en una xarxa gran passen de deu minuts.
- Cada afirmació que surt de la documentació ve amb la seva font, i la font es pot resoldre: la resposta porta una marca i a sota hi ha la llista numerada amb el document, la secció i la pàgina. I si allò que pregunta no és als documents indexats, li ho diu en lloc de completar-ho de memòria: una xifra normativa sense font no es distingeix d'una inventada.
- Les regles que impedeixen a l'assistent inventar-se xifres depenien d'una pantalla de configuració. En una instal·lació acabada de fer no existien, i responia sense cap: ni les d'unitats, ni la de no donar xifres d'impacte sense simular. Ara van sempre, i allò que vostè escrigui a Ajustos s'hi afegeix en lloc de substituir-les.
- La calculadora rebutjava un diàmetre de 300 mm i donava per bo un de 20 metres. El primer perquè comprovava l'interval abans de convertir la unitat, i el segon perquè el motor que resol el panell no el comprovava gens. Ara l'interval es comprova després de convertir i sempre, el rètol sota cada camp ho diu en la unitat que vostè té triada, i l'avís surt en l'idioma en què s'està llegint.
- Vegeu les [notes completes de la release](https://github.com/Boorie-AI/boorie_cliente/releases/tag/v1.31.0).

### 📝 Novetats a v1.30.0
- La corba en acceleració sortia gairebé igual que la de velocitat, i feia dubtar d'un càlcul que estava bé: amb els topalls que portava cada eix —100 cm/s i 1 g— i la classe de sòl que ve posada, totes dues coincidien punt per punt amb dos punts percentuals de diferència. Les xifres eren i són les mateixes; era una coincidència entre dos valors per defecte. El topall en acceleració passa a 1,2 g i desapareix.
- Les tres classes de sòl es dibuixen juntes quan la corba es llegeix en acceleració, que és on el sòl canvia el resultat: a 0,30 g, la probabilitat que una canonada falli és del 68 % en roca, del 87 % en sòl ferm i del 93 % en tou, amb la mateixa xarxa i el mateix material. Abans calia generar la corba tres vegades per comparar. La classe triada va en traç gruixut, perquè és la que porten la taula per diàmetres i el fitxer exportat, que ara té una columna per classe.
- Vegeu les [notes completes de la release](https://github.com/Boorie-AI/boorie_cliente/releases/tag/v1.30.0).

### 📝 Novetats a v1.29.0
- L'aplicació avisava dels seus límits només en algunes pantalles: la corba de fragilitat deia que necessita la validació d'un expert, i el xat, la calculadora i les simulacions no deien res, tot i que són les que poden portar a decidir on reforçar una xarxa o quant pressupostar una reparació. Ara hi ha un descàrrec de responsabilitat que s'accepta un cop en començar, i un avís al peu de cada xifra. El text està revisat pel Dr. Luis E. Mora M. i es pot consultar sencer a «Quant a».
- L'avís viatja dins del que s'exporta: un CSV, un informe o una conversa es reenvien per correu sense l'aplicació al voltant, i ningú no torna a la pantalla original a llegir l'advertiment.
- Els fitxers exportats es deien com si fossin una altra cosa. El de la corba de fragilitat sortia com «curva_fragilidad_PVC_Net3 2.inp.csv», i a Windows —que amaga les extensions conegudes— es llegia «…Net3 2.inp». Ara el nom no arrossega l'extensió de la xarxa.
- Vegeu les [notes completes de la release](https://github.com/Boorie-AI/boorie_cliente/releases/tag/v1.29.0).

### 📝 Novetats a v1.28.0
- La interfície barrejava idiomes: centenars de textos estaven escrits a mà dins del codi, fora del sistema de traducció, així que l'aplicació en anglès continuava mostrant frases en castellà. Els tres idiomes ja són complets a configuració, projectes, calculadora, xat, visor de xarxa i resiliència, i també en el que escriu el motor de càlcul.
- El **Wisdom Center** passa a dir-se **Base de Coneixement**.
- La finestra obre maximitzada i el botó de restaurar funciona. Obria a 1200x800 en pantalles molt més grans, i restaurar no feia res.
- El dany d'un sisme es reparteix per diàmetre, amb les canonades i els quilòmetres afectats de cada grup, per poder pressupostar una reparació.
- La corba de fragilitat es pot llegir en acceleració del sòl (PGA), que és el que donen les normatives, amb la conversió i el seu marge declarats a la pantalla. Els dipòsits i les bombes tenen la seva pròpia corba amb els coeficients que aporteu.
- Les medianes per material vénen ja de les taules publicades de FEMA/HAZUS-MH (2003) i ALA (2001), en lloc de valors genèrics sense font. Això canvia xifres que ja es mostraven.
- La mida de nus no feia res a la vista d'esquema: moure-la de 2 a 20 dibuixava el mateix. El gruix de tram i l'opacitat estaven igual.
- Les pestanyes del graf de vectors apareixien enganxades.
- Quatre vulnerabilitats de dependències, dues de severitat alta, queden corregides.
- Vegeu les [notes completes de la release](https://github.com/Boorie-AI/boorie_cliente/releases/tag/v1.28.0).

### 📝 Novetats a v1.27.0
- El plafó d'energia donava el cabal en metres cúbics per segon mentre el visor i la comparació de simulacions el donaven en litres per segon: una bomba de 824 l/s apareixia com a «0.8242 m³/s». Ara diu «824,179 l/s».
- La calculadora ofereix l/s per defecte als camps de cabal i retorna en l/s el resultat de l'equació de continuïtat i del flux per orifici. No es perd cap opció, i la conversió apareix com un pas més del càlcul.
- El nivell de servei per pressió es mostra en percentatge als dos llocs on apareix; sortia com a «98,1 %» en un i «0.9812» en l'altre.
- Vegeu les [notes completes de la release](https://github.com/Boorie-AI/boorie_cliente/releases/tag/v1.27.0).

### 📝 Novetats a v1.26.0
- Els passos de la calculadora ja diuen en quina unitat estan. El resultat final sempre portava la seva, però els passos que el justifiquen sortien com a números solts. I la unitat no és la del resultat: en un cop d'ariet, el primer pas és en pascals, el segon en bars i el tercer en metres.
- El resultat de la calculadora es mostra amb xifres significatives en lloc de quatre decimals fixos, que deixaven un cabal en metres cúbics per segon amb dues xifres útils.
- La corba de fragilitat sísmica diu què mesura el seu eix vertical: «Probabilidad de fallo (0–1)».
- El botó «Calculate» de la calculadora ja no flota sobre els camps: es quedava enganxat a baix i tapava l'últim paràmetre mentre s'omplia.
- Es retira la fila «Diameter» del plafó de topologia, que sortia sempre buida i el nom de la qual es confonia amb el diàmetre d'una canonada.
- Vegeu les [notes completes de la release](https://github.com/Boorie-AI/boorie_cliente/releases/tag/v1.26.0).

### 📝 Novetats a v1.25.0
- En comparar dues simulacions, el cabal i la demanda sortien mil vegades més petits del que deia la seva unitat: es retolaven en litres per segon i els números anaven en metres cúbics per segon. Comparant la simulació normal de la xarxa d'exemple amb la d'una canonada tancada, el cabal apareixia com a 0,82 l/s quan eren 824,87.
- Afectava també el que el xat sap de les teves simulacions, perquè aquestes xifres es desen perquè les pugui consultar.
- El mateix resum es contradeia: en un paràgraf donava el cabal en metres cúbics per segon i en un altre, sobre les mateixes dades, en litres per segon. Ara tot el resum parla en litres per segon.
- Vegeu les [notes completes de la release](https://github.com/Boorie-AI/boorie_cliente/releases/tag/v1.25.0).

### 📝 Novetats a v1.24.0
- La simulació de qualitat de l'aigua no simulava res: omplia l'edat de l'aigua amb una recta de zero a la durada, la mateixa a tots els nodes, i zeros per al traçador i la substància. A Net3 donava 83,9 hores de mitjana quan la real és 6,1. Ara la resol el motor d'EPANET.
- Si la qualitat no es pot simular, es diu, en lloc de mostrar un número. Les altres dues simulacions del cicle es desen igualment.
- Es pot triar què seguir: l'edat de l'aigua, un traçador des de l'embassament o el dipòsit que triïs, o la substància que declari el teu fitxer.
- Les xifres porten la seva unitat: hores, per cent o mg/L segons què se segueixi.
- Les teves simulacions de qualitat anteriors continuen allà, marcades com a «sin simular» a l'historial de la xarxa. No s'esborra res.
- Vegeu les [notes completes de la release](https://github.com/Boorie-AI/boorie_cliente/releases/tag/v1.24.0).

### 📝 Novetats a v1.23.1
- Després d'aturar la reproducció, el botó de reproduir no la tornava a engegar: es premia «stop», la barra tornava al primer pas i a partir d'aquí «play» ja no feia res, calia tornar a carregar la xarxa.
- Li passava el mateix, encara que costava més adonar-se'n, després d'anar al principi, anar al final o arrossegar la barra amb el ratolí: qualsevol manera de moure el pas a mà deixava la reproducció morta.
- Vegeu les [notes completes de la release](https://github.com/Boorie-AI/boorie_cliente/releases/tag/v1.23.1).

### 📝 Novetats a v1.23.0
- La corba de demanda del sistema sortia plana i enganxada a l'eix: sumava la demanda de tots els nodes, i els dipòsits i els embassaments també la porten —en negatiu, perquè és el que aporten—, així que es cancel·lava amb la dels nodes de consum. A la xarxa d'exemple Net3 valia 0,0000000149 en lloc dels 680 l/s que consumeix la xarxa de debò, d'aquí l'escala vertical en notació exponencial.
- Ara suma només els nodes de consum i la corba va de 500 a 900 l/s, amb la forma del consum al llarg del dia.
- Els dos gràfics diuen en quina unitat estan, al títol i a l'eix vertical: «Curva de Demanda (l/s)» i «Caudal de Bombas (l/s)».
- El cabal de les bombes estava sense convertir: una bomba de 800 l/s apareixia com a 0,8. Ara va en l/s, com promet el seu rètol.
- Vegeu les [notes completes de la release](https://github.com/Boorie-AI/boorie_cliente/releases/tag/v1.23.0).

### 📝 Novetats a v1.22.0
- L'escenari de denegació de servei mostrava impactes en negatiu: «−118 habitants afectats» no és una xifra que es pugui llegir, perquè ningú no recupera un servei que no havia perdut. Cap indicador d'impacte no baixa ja de zero, i quan es retalla el plafó ho diu perquè un zero no es confongui amb una mesura.
- La pressió residual i el cabal poden continuar sent negatius: aquí el signe és informació, no un error de compte.
- Els camps de l'escenari ja no accepten valors negatius, i avisen abans de llançar la simulació en lloc de després d'esperar un minut.
- Les xifres del visor porten la seva unitat: l'etiqueta d'un node deia `Demanda: 0.001743182126532` i ara diu `Demanda: 1,74318 l/s`. Cabals i demandes en litres per segon, diàmetres en mil·límetres.
- La llegenda de colors mentia sobre el cabal: retolava «L/s» sobre valors en metres cúbics per segon, així que una xarxa amb 830 l/s de punta es llegia «0.83». Li passava el mateix al resum de la simulació i al gràfic de demanda total.
- La demanda d'un node no canviava amb el control temporal: es mostrava la del fitxer, que és un valor fix. Amb una simulació carregada ara és la d'aquell instant; sense simulació, l'etiqueta diu «Demanda base».
- Importar una xarxa no importava res: creava un projecte buit i demanava tornar a triar el mateix fitxer des de dins. Ara crea el projecte, carrega la xarxa i la deixa oberta al visor, i el botó es parteix en «Importar red (.inp)» i «Importar proyecto (.json)».
- El resum del visor diu «Tuberías» en lloc de «Enlaces» —i compta canonades: abans hi sumava també bombes i vàlvules—.
- Vegeu les [notes completes de la release](https://github.com/Boorie-AI/boorie_cliente/releases/tag/v1.22.0).

### 📝 Novetats a v1.21.1
- Simular just després d'obrir una xarxa desada fallava: la xarxa apareixia a l'instant però preparar-la per simular triga una mica més, i en aquell buit l'aplicació deia que no hi havia cap fitxer carregat. Ja espera el que hagi d'esperar.
- Si preparar la xarxa falla, ara es diu: abans no hi havia manera de saber que la podies veure però no simular.
- Mentre simulava es dibuixaven dues barres de progrés en lloc d'una.
- Corregides les instruccions d'instal·lació d'aquest README, que manaven descarregar la versió 1.15.0.
- Vegeu les [notes completes de la release](https://github.com/Boorie-AI/boorie_cliente/releases/tag/v1.21.1).

### 📝 Novetats a v1.21.0
- El quadre amb les xifres d'un node o d'una canonada ja segueix el control temporal: abans es quedava amb les del moment en què el vas obrir, així que podien no tenir res a veure amb l'instant que estaves mirant.
- La fitxa d'una canonada al mapa mostra també la velocitat, que ja es calculava i no es mostrava.
- El botó «Simulate» del visor calculava i no es veia el resultat: no arribava a la barra de temps, ni als colors de la xarxa, ni al plafó de resultats. Ja hi arriba, i calcula la simulació completa en el temps en lloc de només l'instant inicial.
- Es retira el botó de carregar un fitxer `.inp` de la capçalera del visor: era al costat de la xarxa que ja s'està veient i només duia a confusió. Quan no hi ha cap xarxa carregada, el visor continua oferint carregar-la al centre.
- Corregit un consum de memòria del mapa: acumulava una còpia més dels seus detectors de clic amb cada canvi de pas o d'ajustos.
- Vegeu les [notes completes de la release](https://github.com/Boorie-AI/boorie_cliente/releases/tag/v1.21.0).

### 📝 Novetats a v1.20.2
- A Linux l'aplicació obria sense base de dades: no apareixien els projectes, ni les xarxes, ni les converses. Ja està arreglat.
- El paquet triava un component compilat per a Alpine, que no es pot carregar a Ubuntu, Debian ni Fedora; ara tria el que correspon al teu sistema i el comprova abans d'usar-lo.
- Si feies servir l'AppImage i no veies les teves dades, no s'havien perdut: el fitxer no es va arribar a obrir mai.
- L'instal·lador ja no porta bases de dades a dins: només s'empaqueta la definició de les taules.
- Vegeu les [notes completes de la release](https://github.com/Boorie-AI/boorie_cliente/releases/tag/v1.20.2).

### 📝 Novetats a v1.20.1
- Manteniment de seguretat: no canvia res del que veus, no hi ha funcions noves ni canvis de comportament.
- S'actualitzen les dependències amb vulnerabilitats conegudes: 23 a zero, dues de crítiques.
- Electron passa a 42.9.3, que porta els pedaços de seguretat de Chromium.
- Abans de publicar-la es va comprovar que l'actualització automàtica des de la 1.20.0 segueix funcionant i que l'aplicació arrenca, carrega una xarxa i simula igual que abans.
- Vegeu les [notes completes de la release](https://github.com/Boorie-AI/boorie_cliente/releases/tag/v1.20.1).

### 📝 Novetats a v1.20.0
- Cada mesura d'eficiència energètica es pot marcar com a útil o incorrecta, al panell i al xat.
- Si la marques com a incorrecta pots explicar per què, i aquesta explicació és el més valuós que es guarda.
- El que valores queda guardat al costat de la simulació que va avalar la xifra, així que la valoració es pot llegir sencera.
- Al tornar al panell, les mesures ja valorades apareixen marcades en lloc de preguntar-t'ho una altra vegada.
- Vegeu les [notes completes de la release](https://github.com/Boorie-AI/boorie_cliente/releases/tag/v1.20.0).

### 📝 Novetats a v1.19.0
- Pregunta-li «com puc reduir el consum energètic del bombament?» i et proposa mesures, simulant-ne cadascuna abans de donar-te una xifra.
- Cada estalvi cita la simulació que l'avala, guardada a l'historial del projecte.
- També et diu què costa tenir una bomba fora del seu punt òptim, simulant la mateixa xarxa amb aquesta bomba al millor punt de la seva corba.
- Les mesures que no funcionen també es mostren amb la seva xifra: aturar el bombament a les hores cares consumeix més en algunes xarxes.
- Corregit un error dels escenaris de la v1.18.0: en una xarxa on els automatismes governen el bombament, aturar una bomba no tenia efecte i l'escenari deia que no passava res. Si ho vas simular, torna-ho a llançar.
- Vegeu les [notes completes de la release](https://github.com/Boorie-AI/boorie_cliente/releases/tag/v1.19.0).

### 📝 Novetats a v1.18.0
- Escenaris d'interrupció del servei: trencament de canonada, bomba fora de servei, pèrdua del control dels automatismes, sobredemanda per incendi o sequera a l'origen, combinables entre si.
- Pregunta-ho al xat: «quants clients queden sense servei si es perd el control de les bombes 4 hores?». Boorie proposa l'escenari, l'ensenya sencer i espera la teva confirmació: res no se simula sense el teu vistiplau.
- Les xifres surten de la simulació i la resposta cita l'execució que les avala, així que pots anar-hi des de l'historial del projecte.
- L'impacte es mesura contra la teva xarxa sense l'esdeveniment: el dèficit que ja arrossegava no s'atribueix a l'escenari.
- Consum i cost de bombament per bomba, amb el repartiment entre hores punta i vall segons la tarifa del teu projecte.
- Boorie assenyala la bomba que treballa fora del seu punt òptim, comparant amb la corba d'eficiència del teu propi fitxer.
- I pots comprovar si una mesura estalvia de veritat: se simula la xarxa amb ella i es resta, amb el que li costa al servei.
- Vegeu les [notes completes de la release](https://github.com/Boorie-AI/boorie_cliente/releases/tag/v1.18.0).

### 📝 Novetats a v1.17.1
- Si preguntaves per les teves simulacions i Boorie contestava «no hi ha dades», ja està resolt: la cerca triga una sisena part i el xat cita els documents d'on treu cada dada.
- La cerca del Wisdom Center ja no diu «no he trobat informació» quan sí que l'ha trobada: si no acaba de redactar a temps, ho diu i enumera les fonts localitzades.
- El «Max Results» del selector de coneixement per fi fa alguna cosa, i ve a 3.
- La comprovació de seguretat sobre el que es recupera torna a funcionar: abans es quedava a mitges per manca de temps i rebutjava documents que sí que responien.
- Boorie espera el que calgui per respondre: fins a tres minuts per les fonts i vuit per la resposta completa.
- Vegeu les [notes completes de la release](https://github.com/Boorie-AI/boorie_cliente/releases/tag/v1.17.1).

### 📝 Novetats a v1.17.0
- El desplegable de models desapareix del xat: les respostes les escriu sempre el model que Boorie té fixat per a enginyeria hidràulica.
- Dos papers, cadascun amb el seu model: un raona sobre el que es recupera i redacta; l'altre, més ràpid, reformula la pregunta i decideix quins documents serveixen.
- Si el model principal no està disponible respon l'auxiliar, i la resposta ho diu, en lloc de quedar-se sense contestar.
- A sota de cada resposta ja no apareix el nom del model: queda registrat per a diagnòstic.
- La primera instal·lació descarrega 2,7 GB en lloc de 24 GB, i una resposta que trigava uns 45 minuts en un equip sense targeta gràfica dedicada surt ara en dos i mig.
- Vegeu les [notes completes de la release](https://github.com/Boorie-AI/boorie_cliente/releases/tag/v1.17.0).

### 📝 Novetats a v1.16.0
- Els ajustos d'indexació de simulacions es poden fixar per projecte, no només per a tot Boorie: a Configuració → General tries si toques els generals o els del projecte actiu.
- Útil quan un projecte es regeix per una normativa diferent o és en una etapa d'ajust fi.
- Un projecte hereta fins que el toques: mentre no canviïs res en el seu àmbit, segueix els ajustos generals.
- «Tornar a heretar» desfà aquesta separació i torna el projecte als ajustos generals.
- Vegeu les [notes completes de la release](https://github.com/Boorie-AI/boorie_cliente/releases/tag/v1.16.0).

### 📝 Novetats a v1.15.1
- Si Boorie no et deixava obrir ni llistar les xarxes d'un projecte, ja està resolt: a les instal·lacions els faltaven tres columnes que l'aplicació donava per fetes des de la v1.6.0.
- Les teves dades no es van perdre mai: les xarxes, les seves versions i les seves simulacions continuaven desades i es reparen soles en obrir aquesta versió.
- Afectava qui instal·lés de zero i qui actualitzés des d'una versió anterior a la v1.6.0.
- La pestanya de guardrails torna a poder llistar les violacions registrades.
- Vegeu les [notes completes de la release](https://github.com/Boorie-AI/boorie_cliente/releases/tag/v1.15.1).

### 📝 Novetats a v1.15.0
- Cada simulació deixa constància en el coneixement del projecte: resum de l'execució, estadístiques, elements fora de llindar i en què ha canviat respecte a l'anterior.
- Pregunta al xat «quins problemes va trobar l'última simulació?» i respon amb les anomalies reals, citant l'execució d'on surten.
- No es jutja la pressió d'embassaments ni dipòsits, que per definició no en tenen.
- Els llindars són ajustables —14 a 70 m de pressió i 3 m/s de velocitat per defecte— perquè la referència normativa canvia segons el país.
- La simulació no espera la indexació: si falla, l'execució continua sent vàlida i es reintenta des de l'historial de la xarxa.
- En esporgar una versió de xarxa se'n van també els documents indexats.
- L'agent torna a citar el coneixement indexat: s'han corregit quatre errors que deixaven la cerca a zero sense dir-ho.
- L'historial de xarxa i els ajustos que faltaven ja són en anglès i català, amb les dates en el format de cada idioma.
- Vegeu les [notes completes de la release](https://github.com/Boorie-AI/boorie_cliente/releases/tag/v1.15.0).

### 📝 Novetats a v1.14.0
- El Wisdom Center distingeix l'àmbit **general** —normativa i bones pràctiques, compartides— de l'**àmbit del projecte**, amb els seus documents interns.
- Un document d'un projecte no apareix a les cerques d'un altre, en cap manera.
- Des d'un projecte continues veient la normativa general: l'herència va en un sol sentit.
- Cada document diu d'on ve, per no confondre una norma amb un document intern del teu client.
- Pujar a l'àmbit d'un projecte és una decisió explícita, no un descuit.
- Els teus documents actuals queden a l'àmbit general sense perdre res ni reindexar.
- Vegeu les [notes completes de la release](https://github.com/Boorie-AI/boorie_cliente/releases/tag/v1.14.0).

### 📝 Novetats a v1.13.0
- Reimportar un `.inp` corregit ja no destrueix l'anterior: Boorie congela l'estat que hi havia i el deixa a l'historial.
- Cada xarxa té el seu historial de versions, amb nota, fites, comparació amb l'anterior i restauració. Restaurar desa abans l'estat actual.
- Instantànies del projecte sencer, per tornar a l'estat d'un lliurament.
- Cada simulació queda lligada a la versió amb què es va executar, i pots comparar dues execucions.
- Pots exportar una versió o una instantània a un fitxer i obrir-la en una altra instal·lació de Boorie; el paquet es comprova en importar-lo.
- La neteja de l'historial es configura a Configuració → General.
- Vegeu les [notes completes de la release](https://github.com/Boorie-AI/boorie_cliente/releases/tag/v1.13.0).

### 📝 Novetats a v1.12.0
- El control temporal marca el temps real de la teva simulació: si el teu model reporta cada 15 minuts, el rellotge avança 15 minuts per pas. Abans sumava una hora fixa i la data no sortia de cap dada.
- Sense hora declarada al `.inp`, el temps es mostra transcorregut (`+04:15:00`) en comptes de fingir una hora del dia.
- Moure la barra repinta el mapa; abans els colors es quedaven al primer pas.
- Pots acolorir la xarxa per pressió, demanda, cabal o velocitat, amb la llegenda del rang real de la teva xarxa.
- Pots encendre i apagar la xarxa per tipus d'element, amb el comptador de cadascun.
- En prémer «Simulacions» sense xarxa, Boorie et diu que en cal una i et dona el botó per importar-la.
- Vegeu les [notes completes de la release](https://github.com/Boorie-AI/boorie_cliente/releases/tag/v1.12.0).

### 📝 Novetats a v1.11.0
- La teva xarxa es pot veure com a **esquema** encara que no es pugui situar al mapa: una xarxa sense coordenades, o amb un sistema que ningú ha declarat, ja no es queda sense cap vista.
- Si el teu `.inp` porta coordenades de dibuix en comptes de coordenades reals, Boorie t'ho diu en comptes de convidar-te a declarar un EPSG que plantaria la teva xarxa en un altre continent.
- Tots els ajustos del mapa són en un sol tauler. Abans eren en tres llocs i la majoria no arribava al dibuix.
- La vista de satèl·lit torna: estava desactivada per a tots els equips i el missatge culpava el teu sistema sense haver-lo mirat.
- Canviar el mapa base ja no esborra la teva xarxa, i amb la finestra maximitzada ja no es talla la fila de botons.
- El botó «Obrir» de la llista de projectes obre el projecte.
- Vegeu les [notes completes de la release](https://github.com/Boorie-AI/boorie_cliente/releases/tag/v1.11.0).

### 📝 Novetats a v1.10.0
- Boorie ja no endevina el sistema de coordenades de la teva xarxa: te'l pregunta. Un selector nou et deixa declarar l'EPSG —els 120 fusos UTM, MAGNA-SIRGAS de Colòmbia, ETRS89 i ED50 d'Espanya, ITRF2008 de Mèxic, o qualsevol codi que escriguis— i t'ensenya on caurà el centre de la xarxa abans que acceptis.
- Una xarxa sense sistema declarat ja no es dibuixa en un lloc inventat: el mapa et diu que falta declarar-lo i et dona el botó. Abans, qualsevol xarxa que no encaixés en els rangs amb què es va programar acabava pintada al Carib colombià sense avisar.
- Canviar l'EPSG recol·loca la xarxa a l'instant, sense tornar a carregar el `.inp`.
- Si la xarxa reprojectada cau fora del país del teu projecte, Boorie t'avisa: és la manera de caçar un fus equivocat abans de treballar sobre una ubicació falsa.
- Les coordenades del teu `.inp` no es toquen mai: la reprojecció existeix només per pintar el mapa.
- Vegeu les [notes completes de la release](https://github.com/Boorie-AI/boorie_cliente/releases/tag/v1.10.0).

### 📝 Novetats a v1.9.0
- El menú s'organitza en tres blocs: el que pertany al projecte actiu, les eines que funcionen sense ell i el del sistema. Abans era una llista plana on «Xarxa WNTR» era al mateix nivell que «Configuració».
- El nom del projecte on treballes és sempre a la vista, i d'ell pengen la seva xarxa, les seves simulacions i el seu xat. Sense projecte actiu aquests ítems no apareixen i el menú ho diu.
- «Projectes» t'ensenya sempre la teva llista, amb l'actiu marcat. Abans, amb un projecte obert, aquella pantalla mostrava el mateix que «Xarxa WNTR» i no hi havia manera de tornar a la llista sense tancar el projecte.
- El xat general i el xat del projecte són dues entrades diferents, cadascuna amb les seves converses.
- Sense projecte actiu, Boorie obre a Projectes; amb projecte, continua obrint on el vas deixar.
- Vegeu les [notes completes de la release](https://github.com/Boorie-AI/boorie_cliente/releases/tag/v1.9.0).

### 📝 Novetats a v1.8.0
- L'agent rep les dades reals de la xarxa carregada —nusos, dipòsits, canonades, longitud total, demanda i rang de diàmetres— en lloc d'un escarit «hi ha una xarxa carregada». Abans, a «com puc millorar el cabal al nus J3?» responia consells genèrics sobre netejar una junta mecànica, sense adonar-se que J3 és un nus de la teva xarxa.
- Pot consultar un nus o un tram concret quan l'hi preguntes, en comptes de respondre amb xifres aproximades. En una xarxa de 92 nusos el resum no cap sencer a la conversa, així que mira només allò que necessita per respondre't.
- La capçalera del xat indica quina xarxa està veient l'agent. Si no en veu cap, ho diu i t'explica que carreguis un arxiu .inp al projecte.
- Sense projecte obert, el xat respon amb coneixement general d'enginyeria hidràulica i amb la teva base de coneixement, però ja no descriu xarxes que no té al davant ni etziba exemples numèrics que es puguin confondre amb la teva.
- Quan el model que fas servir no admet consultes a la xarxa, l'agent ho sap i et diu que no ho pot mirar, en lloc d'estimar-ho.
- Vegeu les [notes completes de la release](https://github.com/Boorie-AI/boorie_cliente/releases/tag/v1.8.0).

### 📝 Novetats a v1.7.0
- Si entres a la xarxa hidràulica sense un projecte actiu, Boorie t'ho diu i t'ofereix triar-ne un. Abans et canviava la pantalla per la llista de projectes sense explicar per què.
- Els ítems del menú que necessiten alguna cosa apareixen atenuats i amb un cadenat, i et diuen què els falta. Es poden continuar prement, perquè arribis a la pantalla que t'ho resol.
- El tutorial de primer ús et porta ara a crear un projecte i carregar la teva xarxa, en lloc d'acabar a la calculadora.
- La calculadora continua funcionant sola, sense demanar-te cap projecte.
- Els noms del menú ja surten en el teu idioma: «Projects», «Calculator» i «WNTR Network» eren en anglès.
- Vegeu les [notes completes de la release](https://github.com/Boorie-AI/boorie_cliente/releases/tag/v1.7.0).

### 📝 Novetats a v1.6.0
- La simulació d'interrupció del servei diu ara a quanta gent deixa sense aigua: habitants afectats, en quins nusos, quant dura el dèficit i quanta aigua no arriba a lliurar-se.
- Tot surt de la mateixa execució: no cal llançar una segona simulació ni tornar a descriure l'avaria.
- Pots ajustar el mòdul de demanda de la teva zona en litres per habitant i dia, i el resultat es recalcula.
- Si indiques quants habitants té una escomesa, Boorie tradueix la població a nombre de clients afectats.
- Boorie separa el que causa l'avaria del que la xarxa ja tenia malament, i mostra ambdues xifres.
- Les simulacions d'interrupció passen a calcular-se amb demanda dependent de la pressió, el correcte quan falta aigua: abans un nus amb molt poca pressió es donava per ben servit i l'impacte sortia zero.
- **Fix**: les hores fora de servei podien superar la durada de la mateixa simulació.
- Vegeu les [notes completes de la release](https://github.com/Boorie-AI/boorie_cliente/releases/tag/v1.6.0).

### 📝 Novetats a v1.5.2
- Un únic projecte actiu per a tota l'aplicació: el xat, la xarxa i el Wisdom Center treballen sobre el mateix context.
- En tancar i reobrir Boorie es recupera l'últim projecte en què estaves.
- Si obres una conversa d'un altre projecte, Boorie avisa i et deixa triar, perquè l'assistent no respongui amb el context equivocat.
- Les teves xarxes i càlculs es guarden al projecte i no només en aquest equip. En actualitzar es traslladen sols, conservant les dades anteriors.
- Una xarxa guardada s'obre encara que hagis mogut o esborrat el fitxer .inp original.
- Els escenaris derivats d'una xarxa es poden guardar penjant d'ella, amb la seva pròpia carpeta de resultats. Encara es poden guardar com a projecte a part.
- **Fix**: en analitzar o simular podia fer-se servir una xarxa diferent de la mostrada en pantalla.
- Vegeu les [notes completes de la release](https://github.com/Boorie-AI/boorie_cliente/releases/tag/v1.5.2).

<details>
<summary>Novetats a v1.5.1</summary>

- L'arrencada de Python/WNTR a Windows sobreviu a un reinici: la ruta de l'entorn virtual es conserva entre sessions.
- L'assistent de preparació explica **per què** falla una instal·lació, en lloc de limitar-se a «verification-failed», i indica quin paquet falta.
- Rang admès limitat a **Python 3.10 – 3.13**: WNTR 1.5 no publica cap paquet per a la 3.14. Un entorn fora de rang es conserva i es recrea.
- **Fix**: «Reindexar» al Wisdom Center esborrava els fragments del document i reportava èxit sense recrear-los.
- Els indicadors de resiliència es presenten en taula amb encapçalaments, distingint l'escenari anterior del posterior a la interrupció simulada.
- Els nusos afectats per una interrupció del servei es ressalten sobre el mapa.
- La corba de fragilitat i els indicadors de resiliència es poden exportar a CSV.
- Nova secció **Quant a** a Configuració, amb la versió instal·lada i l'historial de versions (#30).
- Vegeu les [notes completes de la release](https://github.com/Boorie-AI/boorie_cliente/releases/tag/v1.5.1).
</details>

<details>
<summary>Novetats a v1.5.0</summary>

- Noves rutines de resiliència al mòdul WNTR Network: esqueletització de xarxes, simulació d'interrupció del servei, indicadors de resiliència (índex de Todini, entropia de xarxa, redundància hidràulica) i corbes de fragilitat sísmica.
- **Fix #16**: la interfície es congelava en canviar el model d'IA d'indexació al Wisdom Center.
- **Fix #17**: el selector de projecte del Chat no aplicava la selecció, i el LLM no rebia context del projecte hidràulic vinculat.
- Vegeu les [notes completes de la release](https://github.com/Boorie-AI/boorie_cliente/releases/tag/v1.5.0).
</details>

<details>
<summary>Novetats a v1.4.3</summary>

- **Fix #15**: els projectes no apareixien al selector de projectes del Chat (un sol projecte amb dades corruptes buidava silenciosament tota la llista).
- **Fix #14**: documents del Wisdom Center encallats en "Not Indexed" a Windows (URL d'Ollama fixada a una IP de LAN en lloc de `localhost`).
- Refactorització del logger de backend i actualització de dependències.
- Vegeu les [notes completes de la release](https://github.com/Boorie-AI/boorie_cliente/releases/tag/v1.4.3).
</details>

📖 Documentació completa: [GitHub Wiki](https://github.com/Boorie-AI/boorie_cliente/wiki)

### Instruccions d'Instal·lació

#### macOS
Cal macOS 13 (Ventura) o posterior.

1. Descarrega l'arxiu DMG de l'enllaç anterior
2. Obre l'arxiu DMG descarregat
3. Arrossega Boorie.app a la teva carpeta Aplicacions
4. Executa Boorie des d'Aplicacions

#### Linux
1. Descarrega `Boorie-1.53.1.AppImage` de l'enllaç anterior
2. Dona-li permisos d'execució: `chmod +x Boorie-1.53.1.AppImage`
3. Executa: `./Boorie-1.53.1.AppImage`

#### Windows
1. Descarrega `Boorie-Setup-1.53.1.exe` de l'enllaç anterior
2. Executa l'instal·lador i segueix l'assistent
3. Inicia Boorie des del Menú Inici o l'accés directe de l'Escriptori

### 🔗 Totes les Versions
Veure totes les versions disponibles: [**GitHub Releases**](https://github.com/Boorie-AI/boorie_cliente/releases)

## 🛠️ Configuració de Desenvolupament

### Requisits Previs
- Node.js 18+ i npm
- Python 3.10 – 3.13 amb pip (la 3.14 encara no serveix: WNTR no publica cap paquet per a ella)
- Git

### Instal·lació

1. **Clonar el repositori**
   ```bash
   git clone https://github.com/your-username/boorie_cliente.git
   cd boorie_cliente
   ```

2. **Instal·lar dependències**
   ```bash
   npm install
   ```

3. **Configurar entorn Python per a WNTR**
   ```bash
   ./setup-python-wntr.sh
   ```

4. **Configurar variables d'entorn**
   ```bash
   cp .env.example .env
   # Editar .env amb la teva configuració
   ```

5. **Inicialitzar base de dades**
   ```bash
   npm run db:generate
   npm run db:push
   ```

6. **Iniciar entorn de desenvolupament**
   ```bash
   npm run dev
   ```

## 🛠️ Desenvolupament

### Scripts Disponibles

| Comanda | Descripció |
|---------|-------------|
| `npm run dev` | Iniciar entorn de desenvolupament complet |
| `npm run dev:vite` | Només frontend (http://localhost:3000) |
| `npm run dev:electron` | Només Electron |
| `npm run build` | Construir frontend i Electron |
| `npm run build:app` | Crear paquets distribuïbles |
| `npm run dist` | Crear paquets distribuïbles (DMG/NSIS/AppImage) |
| `npm run lint` | Executar verificacions ESLint |
| `npm run lint:fix` | Auto-corregir problemes ESLint |
| `npm run typecheck` | Verificació de tipus TypeScript |

### Comandes de Base de Dades

| Comanda | Descripció |
|---------|-------------|
| `npm run db:generate` | Generar client Prisma |
| `npm run db:push` | Enviar canvis d'esquema |
| `npm run db:migrate` | Executar migracions de base de dades |

### Comandes Python/WNTR

| Comanda | Descripció |
|---------|-------------|
| `./setup-python-wntr.sh` | Configuració inicial entorn WNTR |
| `./activate-wntr.sh` | Activar entorn WNTR |
| `./run-with-wntr.sh` | Executar comandes en entorn WNTR |
| `./check-python-wntr.js` | Verificar instal·lació WNTR |

## 🏗️ Arquitectura

### Stack Tecnològic
- **Frontend**: React 18 + TypeScript + Vite + TailwindCSS
- **Gestió d'Estat**: Zustand + React Context
- **Components UI**: Primitius Radix UI
- **Backend**: Electron 45 + TypeScript + Prisma ORM
- **Base de Dades**: SQLite amb suport d'encriptació
- **Analítiques**: Integració Microsoft Clarity
- **Hidràulica**: Integració Python WNTR
- **Visualització**: vis-network + Mapbox
- **Build**: Vite + scripts de build Electron personalitzats

### Estructura del Projecte
```
boorie_cliente/
├── backend/              # Lògica de negoci backend
│   ├── models/           # Models de dades
│   └── services/         # Serveis principals
│       └── hydraulic/    # Serveis específics hidràulics
├── electron/             # Procés principal Electron
│   ├── handlers/         # Manejadors IPC per domini
│   └── services/         # Serveis del sistema
├── src/                  # Frontend React
│   ├── components/       # Components UI
│   │   ├── hydraulic/    # Components enginyeria hidràulica
│   │   └── ui/           # Components UI reutilitzables
│   ├── services/         # Serveis frontend
│   ├── stores/           # Gestió estat Zustand
│   └── types/            # Definicions TypeScript
├── prisma/               # Esquema base de dades
├── rag-knowledge/        # Base de coneixement hidràulic
│   ├── hydraulics/       # Documentació tècnica
│   ├── regulations/      # Estàndards regionals
│   └── best-practices/   # Guies d'indústria
└── venv-wntr/           # Entorn Python WNTR
```

## 🔧 Configuració

### Variables d'Entorn

Crear un fitxer `.env` al directori arrel:

```env
# Analítiques Microsoft Clarity
VITE_CLARITY_PROJECT_ID=el_teu_projecte_clarity_id
VITE_CLARITY_ENABLED=true

# Configuració Mapbox
VITE_MAPBOX_ACCESS_TOKEN=el_teu_token_mapbox
VITE_DEFAULT_MAP_LNG=-70.9
VITE_DEFAULT_MAP_LAT=42.35
VITE_DEFAULT_MAP_ZOOM=9

# Configuració Python
PYTHON_PATH=/ruta/a/python/amb/wntr

# Configuració OAuth (Opcional)
MS_CLIENT_ID=el_teu_microsoft_client_id
GOOGLE_CLIENT_ID=el_teu_google_client_id
GOOGLE_CLIENT_SECRET=el_teu_google_secret
```

### Configuració Proveïdors AI

Configura els teus proveïdors AI als ajustos de l'aplicació:

1. **OpenAI**: Requereix clau API
2. **Anthropic Claude**: Requereix clau API
3. **Google Gemini**: Requereix clau API
4. **OpenRouter**: Requereix clau API
5. **Ollama**: Requereix instal·lació local

## 🌊 Característiques d'Enginyeria Hidràulica

### Integració WNTR
- **Suport d'Arxius**: Importar/exportar arxius EPANET (.inp)
- **Tipus de Simulació**: Anàlisi hidràulic i de qualitat d'aigua
- **Anàlisi de Xarxa**: Topologia, connectivitat i anàlisi de components
- **Exportació de Resultats**: Format JSON amb dades completes

### Motor de Càlcul
- **Dimensionat de Canonades**: Equacions Darcy-Weisbach i Hazen-Williams
- **Anàlisi de Bombes**: Anàlisi de corbes i eines de selecció
- **Càlculs de Dipòsits**: Còmputs de volum i dimensionat
- **Pèrdua de Càrrega**: Càlculs complets de pèrdua per fricció

### Estàndards Regionals
- **Mèxic**: Normes NOM i regulacions
- **Colòmbia**: Estàndards tècnics i millors pràctiques
- **Espanya**: Normes UNE i regulacions
- **Internacional**: ISO i altres estàndards globals

## 📊 Analítiques i Monitoratge

### Integració Microsoft Clarity
- **Comportament de l'Usuari**: Seguiment complet d'interaccions
- **Mètriques de Rendiment**: Monitoratge de rendiment d'aplicació
- **Seguiment d'Errors**: Detecció i informe d'errors en temps real
- **Esdeveniments Personalitzats**: Seguiment especialitzat per a operacions hidràuliques

### Esdeveniments Rastrejats
- Càlculs i simulacions hidràuliques
- Operacions d'anàlisi WNTR
- Importacions i exportacions d'arxius
- Activitats de gestió de projectes
- Interaccions de xat AI
- Ocurrències d'errors i problemes del sistema

## 🔒 Característiques de Seguretat

- **Aïllament de Context**: Arquitectura Electron segura
- **Emmagatzematge Encriptat**: Encriptació de claus API i dades sensibles
- **Integració OAuth**: Autenticació segura amb proveïdors principals
- **Política de Seguretat de Contingut**: CSP estricta per a seguretat web
- **Seguretat IPC**: Comunicació inter-procés tipus-segura

## 🌍 Internacionalització

Suport per a múltiples idiomes:
- **Anglès** (predeterminat)
- **Espanyol (ES)**
- **Català (CA)**

La terminologia tècnica està localitzada per als estàndards d'enginyeria de cada regió.

## 🧪 Proves

### Arxius de Prova
- Arxius de prova WNTR a `test-files/`
- Guies de proves visuals incloses
- Xarxes d'exemple per a validació

### Executar Proves
```bash
# Proves de funcionalitat WNTR
python test-files/test-wntr-complete.py

# Amb entorn WNTR
./run-with-wntr.sh python test-files/test-wntr-complete.py
```

## 📦 Construcció i Distribució

### Build de Desenvolupament
```bash
npm run build
```

### Distribució de Producció
```bash
npm run dist
```

### Builds Específics per Plataforma
- **macOS**: Instal·lador DMG
- **Windows**: Instal·lador NSIS  
- **Linux**: AppImage

## 🤝 Contribuir

1. Fer fork del repositori
2. Crear branca de característica (`git checkout -b feature/caracteristica-increible`)
3. Commit de canvis (`git commit -m 'Afegir característica increïble'`)
4. Push a la branca (`git push origin feature/caracteristica-increible`)
5. Obrir Pull Request

### Guies de Desenvolupament
- Seguir millors pràctiques TypeScript
- Usar components UI existents de Radix UI
- Mantenir millors pràctiques de seguretat Electron
- Afegir proves per a nous càlculs hidràulics
- Actualitzar documentació per a noves característiques

## 📄 Llicència

Aquest projecte està llicenciat sota la Llicència MIT - veure l'arxiu [LICENSE](LICENSE) per a detalls.

## 🙏 Reconeixements

- **Equip WNTR**: Water Network Tool for Resilience
- **Equip Electron**: Aplicacions d'escriptori multiplataforma
- **Equip React**: Biblioteca d'interfície d'usuari
- **Comunitat d'Enginyeria Hidràulica**: Experiència del domini i retroalimentació

## 📞 Suport

Per a suport i preguntes:
- 📧 Email: support@boorie.com
- 💬 Discord: [Comunitat Boorie](https://discord.gg/boorie)
- 📖 Documentació: [GitHub Wiki](https://github.com/your-username/boorie_cliente/wiki)
- 🐛 Problemes: [GitHub Issues](https://github.com/your-username/boorie_cliente/issues)

## 📚 Documentació Addicional

### Wiki Multiidioma
- 🇺🇸 [English Documentation](docs/wiki/en/Home.md)
- 🇪🇸 [Documentación en Español](docs/wiki/es/Home.md)
- 🏴󠁥󠁳󠁣󠁴󠁿 [Documentació en Català](docs/wiki/ca/Home.md)

---

**Fet amb ❤️ per a Enginyers Hidràulics**