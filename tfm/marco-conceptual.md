---
layout: page
title: Marco conceptual
section: 01 · Fundamentos
permalink: /tfm/marco-conceptual/
redirect_from:
  - /marco-conceptual/
description: Conceptos, modelos y marcos de referencia para entender la identidad digital y su rol como infraestructura pública.
---

> **Resumen del capítulo 2 del TFM.** Reúne las ideas que sostienen el resto del trabajo: qué es la identidad digital, cómo se gestiona, qué valor público genera y con qué marcos se gobierna y se asegura.
{: .callout .nota}

## Identidad legal e identidad digital

### De los registros a la identidad legal

Identificar a las personas es una necesidad tan antigua como el Estado. Primero bastaba el "cara a cara": la reputación en la comunidad, los testigos, los símbolos. Cuando las sociedades crecieron, aparecieron los censos y los registros, que durante siglos estuvieron en manos de la Iglesia. Tras la Revolución Francesa los Estados los secularizaron y crearon los **registros civiles**, que más tarde sumaron la fotografía y la huella dactilar.

De ahí nace la **identidad legal**: lo que permite a una persona ejercer sus derechos y acceder a servicios y oportunidades. Hoy es un derecho universal, reconocido en el artículo 6 de la Declaración Universal de Derechos Humanos.

### Sistemas fundacionales y funcionales

Los países organizan su identidad legal de dos maneras que conviven:

| Tipo | Quién lo opera | Qué cubre | Ejemplos |
|---|---|---|---|
| Fundacional | Registro civil u organismo equivalente | A toda la población, como bien público | Cédula de identidad, pasaporte |
| Funcional | Un sector o programa | Un grupo o propósito específico | Padrón electoral, licencia de conducir, credenciales de salud |

En los ecosistemas maduros, los sistemas funcionales se apoyan en el fundacional, que es la única "fuente de la verdad" de la identidad. Cuando el fundacional es débil, los funcionales terminan usándose como prueba de identidad de hecho, como ocurre en Estados Unidos con la licencia de conducir.

### Qué es la identidad digital

En sentido amplio, la identidad digital es todo lo que existe de una persona en Internet. Pero cuando se **construye sobre la identidad legal**, cambia de naturaleza: pasa a ser una representación digital verificable, vinculada de forma inequívoca a una persona, que le permite relacionarse con el Estado con plena validez jurídica.

Las definiciones de la UIT, el Banco Mundial y la OCDE coinciden en tres elementos: la vinculación entre la persona y sus atributos, la posibilidad de verificarla y la capacidad de habilitar transacciones con efectos legales.

Para que funcione como infraestructura, una identidad digital se apoya en tres piezas:

- **Tres tipos de atributos** (WEF, 2016): inherentes (biometría, edad), asignados (nombre, RUN, correo) y acumulados (historial médico o financiero, reputación).
- **Tres funciones, en secuencia:** identificación (¿quién es usted?), autenticación (¿cómo lo prueba?) y autorización (¿qué puede hacer?).
- **Tres actores** (Banco Mundial, 2019): el proveedor de identidad, que enrola y gestiona las credenciales; la persona; y la parte que confía, que acepta esa identidad para dar acceso o producir un efecto jurídico.

> **Idea clave:** la identidad digital es la identidad legal trasladada al entorno digital, con las mismas garantías de verificación y validez jurídica.
{: .callout .idea}

## Ciclo de vida de la identidad digital

Gestionar millones de identidades exige un proceso continuo, desde que se vincula a la persona con su identidad legal hasta que se revoca. Los estándares internacionales (Banco Mundial, GAFI, ISO) lo ordenan en cuatro fases.

{% include diagramas/ciclo-vida.html %}

Dos ideas ayudan a leer el ciclo. Primero, en la fase de uso el **nivel de aseguramiento** de una autenticación depende directamente de las credenciales que se usen. Segundo, el ciclo no termina al emitir la credencial: recuperar, suspender o revocar las que se pierden o se roban también forma parte del sistema, y en los ecosistemas más avanzados se suma la portabilidad entre sectores.

## Modelos de gestión y tecnologías habilitantes

### Tres modelos de gestión

La forma de administrar la identidad digital define quién tiene el control sobre la información personal.

| Modelo | Cómo funciona | Rol del sistema fundacional | Principal límite |
|---|---|---|---|
| Centralizado | Una entidad emite, almacena y valida las identidades | Es la misma institución: extiende el registro civil al mundo digital | Concentra los datos y los hace atractivos para ciberataques; la persona controla poco su información |
| Federado | Varias instituciones aceptan credenciales de distintos proveedores bajo un marco de confianza común | Actúa como "ancla de confianza" que los proveedores usan para verificar la identidad real | Requiere acuerdos y reglas comunes entre las partes |
| Descentralizado o autosoberano (SSI) | La persona guarda sus credenciales en una billetera digital y decide qué compartir y con quién | Sigue siendo la fuente de la verdad: emite las credenciales verificables | Alta complejidad; exige registros civiles e interoperabilidad maduros |

> **Ojo:** pasar a un modelo autosoberano no es un paso obligatorio ni inmediato. La literatura advierte que depende de la madurez del sistema de identidad legal; sin ella, estas infraestructuras no se integran bien con los protocolos descentralizados.
{: .callout .alerta}

### Tecnologías y estándares

Los estándares abiertos permiten que los componentes de un ecosistema "hablen entre sí" y evitan quedar atado a un solo proveedor (*vendor lock-in*). El trabajo se apoya en el mapeo de la ENISA (2023) y destaca cuatro familias:

- **Documentos de identidad y movilidad:** pasaportes biométricos (ICAO eMRTD), licencias y documentos móviles (ISO 18013-5) y tarjetas con chip, que pueden verificar la huella dentro de la tarjeta sin que viaje por la red.
- **Autenticación fuerte:** infraestructura de clave pública (PKI, certificados X.509), FIDO2/WebAuthn para entrar sin contraseña, claves de un solo uso (TOTP) y pruebas de vida para detectar fraudes biométricos (ISO 30107-3).
- **Federación en la web:** SAML y **OpenID Connect**, este último el estándar de inicio de sesión más extendido y el que usa ClaveÚnica.
- **Identidad autosoberana:** identificadores descentralizados (DIDs), credenciales verificables con divulgación selectiva, billeteras digitales y redes de registro distribuido que no guardan datos personales.

## Valor público e identidad digital

### El concepto de valor público

Mark Moore (1995) propuso que, así como el gestor privado crea valor para sus accionistas, el gestor público debe crear **valor público** para la ciudadanía, y demostrar que sus resultados justifican los recursos públicos usados. Benington y Moore (2011) lo amplían: valor público es también proteger el interés general y el bienestar de las generaciones futuras. Bozeman (2007) agrega el reverso, la **falla de valor público**, que ocurre cuando ni el mercado ni el Estado entregan lo que la sociedad necesita.

Para orientar la acción, Moore propone el **triángulo estratégico**, donde las tres condiciones deben cumplirse a la vez:

| Condición | Pregunta que responde |
|---|---|
| Valor sustantivo | ¿Los resultados son útiles para quienes los reciben, a un costo razonable? |
| Legitimidad y apoyo político | ¿Puede sostenerse en el tiempo con el respaldo de quien la autoriza? |
| Viabilidad operativa | ¿Se puede ejecutar con los medios institucionales, tecnológicos y administrativos disponibles? |

> **Idea clave:** este triángulo es el marco con que el trabajo evalúa todas sus propuestas: ¿genera valor real y evita la exclusión?, ¿tiene respaldo institucional?, ¿es implementable hoy en Chile?
{: .callout .idea}

### Principios éticos y de diseño

Para generar valor público, el diseño no puede guiarse solo por la eficiencia. El trabajo recoge tres referentes:

- **Las leyes de la identidad (Cameron, 2005):** control y consentimiento explícito de la persona, y divulgación mínima de datos, para evitar perfiles omniscientes y rastreo sin consentimiento.
- **Privacidad desde el diseño (Cavoukian, 2009):** la protección debe estar en la arquitectura desde el inicio y ser la configuración por defecto, no un parche posterior.
- **Principios ID4D del Banco Mundial (2021):** tres pilares, **inclusión** (acceso universal), **diseño** (interoperable y tecnológicamente neutral) y **gobernanza** (marcos legales, fiscalización independiente y rendición de cuentas).

### Aplicado a la identidad digital

Cada vértice del triángulo se traduce en algo concreto:

- **Valor sustantivo:** menos fricción para ciudadanos y Estado. Según McKinsey (2019), las identificaciones digitales de alta garantía ahorran tiempo y costos, automatizan procesos y reducen el fraude por suplantación.
- **Legitimidad:** la **confianza digital**, es decir, la expectativa de que los servicios protegerán los intereses y la privacidad de las personas (WEF, 2022). Sin ella, la adopción se estanca.
- **Viabilidad:** estándares abiertos como OpenID Connect, que permiten identificación inequívoca e intercambio de datos de calidad (Banco Mundial, 2022).

## Marcos de referencia para la gobernanza

La experiencia internacional muestra que los sistemas de identidad rara vez fracasan por razones técnicas. Fracasan por **gobernanza**: responsabilidades difusas, falta de mandato legal o incapacidad para coordinar al sector privado bajo reglas comunes (OCDE, 2023b). El trabajo revisa cuatro tipos de marcos.

### Gobernanza institucional y políticas públicas

- **Modelo de la CEPAL (2025a):** separa tres niveles complementarios. La gobernanza *estratégica* define objetivos de largo plazo y compromete recursos; la *rectora* fija normas, estándares y regulación; la *ejecutora* diseña, implementa y opera las soluciones.
- **Recomendaciones de la OCDE (2023b):** la gobernanza de la identidad digital es una responsabilidad compartida entre ramas de gobierno, con papel para el sector privado y la sociedad civil. Rechaza tanto el modelo puramente centralizado como el de mercado puro.

### Marcos de confianza (*trust frameworks*)

Según la Open Identity Exchange, un marco de confianza es un conjunto exigible de reglas y acuerdos bajo los que una comunidad confía en las afirmaciones de identidad de sus miembros. Así, una credencial emitida por una entidad es aceptada por terceros sin relación previa.

El Digital Trust Framework del WEF (2022) lo ordena en tres ejes: **seguridad y fiabilidad**, **rendición de cuentas y supervisión** (incluida la reparación ante fallos) e **inclusión, ética y uso responsable**. Su mensaje: la confianza no sale sola de la tecnología, y un sistema avanzado pero opaco no logrará adopción masiva.

### Marcos regulatorios y servicios de confianza

El referente más influyente es **eIDAS**, de la Unión Europea. Su gran aporte fue el concepto de **servicio de confianza**: un servicio electrónico que da garantías jurídicas sobre el origen, la integridad o el momento de un dato. Entre ellos están la firma electrónica, el sello electrónico para personas jurídicas, el sello de tiempo, la entrega electrónica certificada y la autenticación de sitios web. Según su nivel de seguridad, se clasifican en simples, avanzados y cualificados, y solo los cualificados equivalen jurídicamente a su versión en papel.

Como la primera versión tuvo poca adopción privada, el Reglamento (UE) 2024/1183 (**eIDAS 2.0**) la actualizó con una idea centrada en el usuario: la **Billetera Europea de Identidad Digital**. Suma nuevos servicios, como la declaración electrónica de atributos, el archivo electrónico y los libros mayores electrónicos, y se basa en el reconocimiento mutuo entre países. Exige además privacidad desde el diseño, divulgación selectiva de datos y respeto del derecho a la supresión del RGPD.

### Aseguramiento técnico y ciberseguridad

La referencia técnica es la serie **NIST SP 800-63** (revisión 4, 2025). Su modelo, nacido en 2017, evalúa la identidad digital en tres dimensiones independientes en lugar de un único nivel:

| Dimensión | Qué mide | Nivel 1 | Nivel 2 | Nivel 3 |
|---|---|---|---|---|
| IAL (identidad) | Solidez de la prueba de identidad | Datos autodeclarados | Evidencia verificada contra fuentes auténticas | Presencial o remota muy supervisada, con biometría |
| AAL (autenticación) | Robustez del mecanismo de acceso | Un factor, como una contraseña | Multifactor | Multifactor criptográfico con hardware resistente a phishing |
| FAL (federación) | Seguridad con que viajan los atributos entre proveedor y servicio | Aserción básica | Aserción cifrada | Aserción vinculada criptográficamente a la persona |

La revisión 2025 pasa de exigencias tipo lista de verificación a una gestión continua del riesgo de identidad. Este marco es la base con que el diagnóstico evalúa ClaveÚnica.

## La identidad como infraestructura pública digital

Todos estos marcos convergen en un concepto mayor, la **Infraestructura Pública Digital (DPI)**. En lugar de soluciones aisladas ("en silos"), propone una base compartida y transversal. El Banco Mundial (Clark et al., 2025) la define como un conjunto de sistemas interoperables, abiertos e inclusivos que facilitan la prestación de servicios esenciales, con tres objetivos: mejorar el acceso y el empoderamiento de las personas, hacer más eficientes los servicios del Estado y abrir espacio a la competencia y la innovación privada.

Una DPI se apoya en tres bloques: **identidad digital** (con firma electrónica), **pagos digitales** e **intercambio de datos** (OCDE, 2024a). La identidad es el primero porque, sin saber con certeza quién es la persona en el entorno digital, los pagos y el intercambio de datos pierden sustento técnico y legitimidad.

Verla como DPI le exige al Estado actuar como **ancla de confianza** con plataformas escalables, y a la vez mitigar tres riesgos: la exclusión de quienes tienen poca conectividad o alfabetización digital, el uso indebido de datos personales y la dependencia de un proveedor por falta de estándares abiertos.

> **Idea clave:** la identidad digital no es solo un medio de acceso a trámites. Es el cimiento sobre el que se construyen los demás servicios digitales del Estado.
{: .callout .idea}

Las fuentes completas están en el documento depositado en UNIR. Con estos conceptos como base, la sección siguiente examina cómo funciona hoy el ecosistema chileno.
