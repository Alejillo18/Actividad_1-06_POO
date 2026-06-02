SOLID Refactoring & BDD Testing con Cucumber
Este proyecto demuestra la aplicación práctica de los principios SOLID de diseño de software y su validación mediante pruebas de comportamiento (BDD) utilizando Cucumber y TypeScript.

Problemas Refactorizados
1. El Sistema de Envíos Todopoderoso (SRP + OCP)
Antes: La clase OrderService asumía múltiples responsabilidades al gestionar el cálculo de envíos, el procesamiento de pagos y las notificaciones. Añadir un nuevo método de transporte requería modificar directamente la lógica interna de la clase.

Después: Se aplicó el principio de Responsabilidad Única (SRP) abstrayendo las tareas secundarias en componentes independientes. Mediante el principio Abierto/Cerrado (OCP), las estrategias de envío y pago se definen a través de interfaces, lo que permite extender el sistema con nuevas modalidades (como entrega con drones) sin alterar el flujo principal de la aplicación.

2. El Procesador de Documentos Rebelde (ISP + LSP)
Antes: Se utilizaba una interfaz única y masiva para todos los archivos. Esto forzaba a los documentos de solo lectura (como los PDF protegidos) a implementar métodos de edición y guardado que no correspondían con su naturaleza, generando excepciones en tiempo de ejecución.

Después: Se implementó la Segregación de Interfaces (ISP) dividiendo el comportamiento en contratos específicos (IOpenable, IEditable, ISavable). Esto asegura el cumplimiento del principio de Sustitución de Liskov (LSP), ya que las clases cliente pueden interactuar con las abstracciones de manera segura, garantizando que ninguna subclase altere el comportamiento esperado del sistema.

Arquitectura del Proyecto
Los componentes se encuentran ubicados en la raíz del espacio de trabajo para un acceso directo:

actividad 1.ts: Código fuente refactorizado bajo los principios SOLID (Ejercicios 1 y 2).

order-steps.ts: Definición de pasos (Step Definitions) que mapea el comportamiento a TypeScript.

procesar_pedido.feature: Escenarios de negocio estructurados en lenguaje Gherkin.

Instalación y Configuración
Instalar los paquetes definidos en el proyecto:

Bash
npm install
Incorporar las dependencias de desarrollo requeridas para la ejecución de pruebas y el soporte de TypeScript:

Bash
npm install @cucumber/cucumber ts-node chai @types/node @types/chai --save-dev
Ejecución de las Pruebas
Para validar los escenarios de negocio automatizados con Cucumber, se debe ejecutar el siguiente comando en la terminal:

Bash
npm test
Nota: Este script invoca el motor de Cucumber acoplado con ts-node, procesando las definiciones de pasos y evaluando las aserciones en tiempo real de forma exitosa.


## Si queremos ejecutar los test por separados: 
_Punto 1 y 2:_


```
npx cucumber-js features/procesar_pedido.feature

```

_Punto 3:_


```
npx cucumber-js features/switch.feature

```
