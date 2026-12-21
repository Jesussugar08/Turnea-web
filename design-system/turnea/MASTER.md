# Sistema de diseño de Turnea

La fuente de verdad de los valores es `src/index.css` (tokens) y `tailwind.config.js`. Este documento explica las decisiones.

## La idea: el turno

En Panamá, un *turno* es el papelito que tomas al llegar a la clínica. En Turnea, tu cita **es** ese turno: se va llenando mientras reservas, sale impreso al terminar y le muestra al personal quién sigue.

El turno (`src/components/Ticket.tsx`) es el único elemento llamativo de la interfaz. Todo lo demás es tranquilo para que se note.

- Representa **una sola cita**: la que se está reservando, la recién reservada o la próxima.
- Como máximo uno por pantalla. No se usa para listas ni como adorno.

## Color

| Nombre | Hex | Token | Uso |
|---|---|---|---|
| Verde botella | `#0B5A4E` | `primary` | Encabezados, navegación, botones, selección |
| Tinta | `#0C2B27` | `foreground` | Texto |
| Niebla | `#EEF3F1` | `background` | Fondo |
| Blanco | `#FFFFFF` | `card` | Listas y campos |
| Amarillo turno | `#FFD64A` | `ticket` | **Solo** el turno y el logo |
| Ámbar oscuro | `#8F4D00` | `warning` | Pendiente, no asistió, inactivo |
| Rojo | `#B0241C` | `destructive` | Errores y canceladas |

`border` es solo para separadores; los controles usan `input`, que cumple 3:1 contra el blanco.

## Tipografía

- **Sofia Sans**: texto. Tamaño base de 16 px; 14 px solo para etiquetas secundarias.
- **Sofia Sans Condensed** (`font-display`, 700 y 800): títulos y números que se leen de un vistazo.
- Las horas siempre pasan por `TimeText`, que separa el número del «a. m.».

## Composición

- Todo alineado a la izquierda.
- Las opciones y registros van en una hoja blanca con filas divididas (`.sheet`), no en tarjetas sueltas.
- Sin sombras ni degradados. Radios: 6 px en controles y turno, 10 px en hojas.
- En el móvil, los botones de avanzar y volver quedan fijos abajo.

## Movimiento

Hay una sola animación automática: el turno «se imprime» al reservar. Lo demás son cambios de color de 150 ms en respuesta a la persona. Se respeta `prefers-reduced-motion`.

## Textos

- Frases normales, sin mayúsculas sostenidas ni etiquetas decorativas.
- Los pasos preguntan lo que la persona está decidiendo: «¿Cuándo puedes venir?».
- Una acción conserva su nombre: el botón «Reservar cita» lleva a «Tu cita está reservada».
- Los errores y las listas vacías dicen qué hacer.

## Antes de publicar

- [ ] Contraste de texto de al menos 4.5:1
- [ ] Foco visible sobre blanco, verde y amarillo
- [ ] Áreas táctiles de 40 px o más
- [ ] Sin desplazamiento horizontal en 320, 390, 768 y 1280 px
- [ ] Un solo turno por pantalla
