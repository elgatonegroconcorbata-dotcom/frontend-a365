# 🚀 Guía de Inicio Rápido

Sigue estos pasos para configurar y ejecutar el proyecto en tu entorno local.

## 1. Requisitos Previos

*Asegúrate de estar utilizando la versión correcta de Node.js antes de comenzar:*

Versión de Node.js requerida: v24.x (puedes verificar tu versión actual ejecutando node -v).

## 2. Instalación de Dependencias

*Instala los paquetes necesarios del proyecto ejecutando el siguiente comando en tu terminal:*

    npm install

## 3. Configuración del Entorno

El proyecto necesita variables de entorno para funcionar correctamente:

*Clona el archivo .env.example y renómbralo a .env:*

    cp .env.example .env

Abre el archivo .env recién creado y agrega las variables de entorno correspondientes con tus propios valores.

## 4. Compilación y Visualización

Para validar que el proyecto compila correctamente y verificar la versión de producción de forma local, ejecuta:
*Compilar el proyecto:*
    
    npm run build

*Visualizar en modo preview:*
    
    npm run preview

(Esto levantará un servidor local para inspeccionar la aplicación ya compilada).

## 5. Pruebas y Cobertura (Coverage)

Si necesitas ejecutar las pruebas unitarias y verificar el porcentaje de código cubierto, utiliza los siguientes comandos...
*Para correr las pruebas y generar los reportes de cobertura, ejecuta:*
    
    npm run coverage

Este comando ejecutará Vitest y creará una carpeta llamada ./coverage en la raíz de tu proyecto.

*Para ver el reporte interactivo en tu navegador de forma local, utiliza el comando report:*
    
    npm run report

Una vez ejecutado, la terminal te proporcionará una URL local (por ejemplo, http://localhost:8080) para que puedas navegar por el informe detallado de cobertura.

## 6. Documentación de Arquitectura y Diseño del Proyecto

Este apartado detalla las decisiones arquitectónicas, patrones de diseño y estrategias de testing adoptadas para el desarrollo de la aplicación, garantizando un código mantenible, escalable y desacoplado.

### Arquitectura del Proyecto

El proyecto implementa algunos principios de la Arquitectura Hexagonal, cuyo objetivo principal es aislar la lógica de negocio (features) de los detalles de implementación y tecnologías externas (infraestructura, enrutamiento, clientes HTTP).

### Organización de Carpetas

El código fuente se divide estrictamente en dos carpetas principales dentro de la raíz del proyecto:

app/ (Infraestructura y Configuración): Aquí se define el "cómo se arma" y "cómo funciona" la aplicación a nivel global. Contiene la inicialización del proyecto, la configuración del enrutador, los adaptadores de red y la inyección de servicios externos.

features/ (Núcleo de Negocio): Contiene los módulos funcionales de la aplicación. Es código agnóstico a las herramientas globales y se enfoca puramente en resolver los requerimientos del usuario.

### Inyección de Dependencias (Infraestructura hacia Features)

Para evitar que los componentes de la carpeta features dependan directamente de librerías de infraestructura (evitando el acoplamiento rígido), ciertas funcionalidades críticas se resuelven mediante el envío/inyección de dependencias.

Navegación entre vistas: Los mecanismos para redirigir al usuario se pasan a los features como callbacks o parámetros configurados desde app.

Cliente Asíncrono (HTTP): El cliente encargado de realizar las peticiones a APIs externas se instancia en app y se provee a los features. De este modo, si en el futuro se cambia de Axios a Fetch (o viceversa), los features no sufren alteraciones.

### Agrupación de Vistas Relacionadas

Dentro de la carpeta features, la organización no es estrictamente de una carpeta por pantalla. Actualmente, existen 2 vistas que se encuentran agrupadas en una misma carpeta.

Esta decisión de diseño se tomó porque ambas pantallas:

- Están íntimamente relacionadas entre sí en el flujo de usuario.

- Comparten componentes específicos de la interfaz de usuario.

- Consumen y manipulan los mismos modelos de datos (tipos/interfaces).

Mantenerlas juntas reduce la duplicación de código y simplifica la co-locación de archivos compartidos.

### Patrones de Diseño Empleados

Para estructurar el comportamiento y la interfaz, se combinaron patrones funcionales y estructurales propios del ecosistema moderno de React y TypeScript:

- Component (Componentes): Unidades visuales atómicas y modulares construidas sobre Chakra UI y TypeScript, encargadas exclusivamente de la renderización y la interacción directa con el usuario.

- Custom Hooks: Extracción de la lógica de estado y efectos fuera de los componentes visuales. Permiten reutilizar lógica de negocio y mantener los componentes limpios y fáciles de leer.

- Closures (Clausuras): Utilizados para encapsular variables de entorno, configuraciones de clientes API o estados privados dentro de funciones, asegurando que ciertos datos solo sean accesibles por las funciones que los requieren.

- Async / Await: Empleado de manera transversal para la gestión transparente de flujos asíncronos (peticiones de red, promesas), garantizando un código secuencial y legible.

- Result Pattern: Patrón para el manejo de errores en operaciones críticas. En lugar de lanzar excepciones (throw error) de forma imprevista, las funciones propensas a fallar devuelven un objeto estructurado que representa explícitamente el éxito o el fracaso (ej. { success: true, data } o { success: false, error }), obligando al desarrollador a manejar ambos escenarios de forma tipada.

### Estrategia de Testing

El proyecto prioriza la eficiencia y la confianza en el despliegue mediante una estrategia de testing de Integración.

Se ha implementado un único test de integración ubicado estratégicamente en la vista más compleja del sistema, la otra vista quedo pendiente.

Razones de esta elección de test de integración:

Excelente relación Costo/Cobertura: Escribir y mantener cientos de pruebas unitarias individuales puede ser costoso. Un test de integración en el punto neurálgico de la aplicación cubre múltiples flujos con una fracción del esfuerzo de mantenimiento.

Validación de Comunicación: A diferencia de los tests unitarios aislados, este test tiene la capacidad de verificar cómo se comunican las distintas partes entre sí (la interacción entre custom hooks, componentes de Chakra UI, el estado local y las dependencias inyectadas de infraestructura), garantizando que el engranaje completo funcione como un todo armónico.


## 7. Tareas Pendientes

1. Creación de Archivo Docker (Dockerfile)

    Estado: Pendiente

    Descripción: Queda pendiente la automatización de la construcción y empaquetamiento de la aplicación mediante contenedores.

    Objetivo: Crear un Dockerfile (preferiblemente utilizando una estrategia de multi-stage build con Node.js para compilar y un servidor eficiente como Nginx para servir el contenido estático generado por Vite). Esto garantizará la portabilidad del proyecto y facilitará su despliegue en entornos de staging o producción.

2. Implementación de Servidor BFF (Backend For Frontend)

    Estado: Pendiente / Prioritario

    Descripción: Queda pendiente el diseño y desarrollo de una capa intermedia (BFF) que actúe como puente entre la aplicación de React y los servicios o APIs externas.

    Justificación Técnica: Actualmente, el frontend interactúa de forma directa con ciertos servicios. Esto implica un alto riesgo de seguridad, ya que las credenciales y API keys quedan expuestas en el código del lado del cliente (navegador), donde cualquier usuario malintencionado podría interceptarlas. El BFF permitirá centralizar estas credenciales en un entorno de servidor seguro, manteniendo al frontend completamente agnóstico y protegido de dicha inseguridad.

🎯 Justificación del Alcance (Primera Iteración)

    💡 Nota sobre el alcance:
    La decisión de no desarrollar el servidor BFF en esta fase inicial se tomó estrictamente para no desvirtuar ni exceder los límites requeridos para la entrega actual. Se priorizó la estabilidad de la arquitectura hexagonal, el diseño de la interfaz y la lógica de los componentes de negocio.

    Sin embargo, debido a las implicaciones de seguridad mencionadas, la arquitectura quedó preparada (mediante la inyección de dependencias en la carpeta app/) para que la transición hacia un BFF en la próxima iteración sea lo más transparente y rápida posible.


## 8. Documentación: Uso de Inteligencia Artificial en el Desarrollo

Este documento detalla de manera transparente el rol que jugaron las herramientas de Inteligencia Artificial (IA) durante el ciclo de vida del proyecto. Se especifica qué tareas fueron delegadas a la IA y cuáles correspondieron puramente al criterio, diseño y liderazgo técnico humano.

### Decisiones de Ingeniería y Arquitectura (100% Humano)

Es fundamental destacar que la base estructural del proyecto se definió y ejecutó sin intervención de la IA:

    Arquitectura y Patrones: El diseño de la Arquitectura Hexagonal (separación estática entre app e infra y los features), así como la selección estratégica de patrones (Closures, Custom Hooks, Result Pattern), fueron decisiones exclusivas del desarrollador.

    Guiado de la IA: Se desarrollaron manualmente los primeros flujos del proyecto (simples pero completos). Una vez que la estructura base estuvo consolidada en el repositorio, las herramientas de IA lograron interpretar el patrón de diseño por contexto. Esto les permitió sugerir código y ubicar nuevas soluciones en los lugares correctos del proyecto de manera autónoma, sin necesidad de proporcionarle documentación específica ni reglas de desarrollo adicionales.

### Herramientas de IA Utilizadas y Casos de Uso

El uso de la IA se dividió principalmente en dos vertientes: investigación/refinamiento de lógica (Modelos de Lenguaje) y asistencia en la escritura de código de interfaz (Asistentes de Código).

1. Gemini (Google)

Se utilizó de forma intensiva como un colaborador de investigación, redacción y refinamiento lógico:

    Generación de Documentación: Consumo y estructuración de notas técnicas para la creación de la documentación oficial del proyecto (incluyendo este documento).

    Investigación de APIs: Búsqueda, lectura y resúmenes técnicos sobre cómo integrar correctamente la API de OpenAI.

    Ingeniería de Prompts Iterativa: Se utilizó Gemini a lo largo de varias iteraciones para refinar el contexto, las instrucciones de sistema (system prompts) y las restricciones que se enviarían a la API de OpenAI. El resultado final de este refinamiento de ingeniería de instrucciones se encuentra implementado y encapsulado dentro del archivo:
    src/features/reservations/services/useOpenApi.service.ts

2. Copilot (GitHub)

    Uso: Limitado por las restricciones del plan gratuito.

    Caso de uso: Apoyo puntual en el autocompletado de líneas de código y estructuras repetitivas durante el desarrollo de los componentes visuales.

3. Cursor & Windsurf

    Uso: Ejecutados en sus respectivos planes gratuitos.

    Caso de uso: Se emplearon estas herramientas/editores basados en IA principalmente para acelerar el maquetado y armado de los componentes de la interfaz de usuario (Chakra UI), agilizando el proceso de escritura de código de presentación (frontend).

#### ¡Muchas gracias por acompañarme en la lectura de esta documentación! 🚀