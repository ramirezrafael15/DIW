# Design system (Tarea 1.8)

Esta es la guía de estilo de mi web de alquiler de barcos con patrón. Me he basado en mis dos personas: Paco, que reserva para un grupo y quiere hacerlo rápido desde el móvil, y Luisa, que quiere un yate privado y no reserva si no se fía de la empresa.

Los archivos de la carpeta son `GuiaEstilos.png` (logo, colores, letras y botones) y la carpeta `Logo` con el logo en SVG y PNG.

## 1. Branding y logotipo

**Nombre.** La marca se llama Bordo, de "a bordo". Me gustó porque es corta y se relaciona con los barcos sin usar el típico ancla.

**Estilo.** Como el servicio es caro, quiero que la web dé sensación de calidad y de seriedad. Por eso es oscura, en azules, con detalles en dorado, y no hay zonas grandes en blanco.

**Forma de hablar.** Trato al cliente de usted, porque creo que a quien alquila un yate le da más confianza. Las frases son cortas y siempre digo lo que incluye el precio, porque en las reseñas de la competencia la queja más repetida es que el precio final no estaba claro. Algunos ejemplos: "Patrón, seguro y combustible incluidos" o "Ese día está completo. ¿Probamos con otra fecha?".

**Logo.** Es un velero sobre el mar dentro de un aro dorado, con la palabra BORDO al lado y el lema "Yates y veleros con patrón" debajo. Lo hice en 3D, con el oro metálico y con relieve, para que se vea más de calidad que un dibujo plano, y combina con el fondo azul oscuro de la web. Hay tres versiones: el logo completo, el icono solo para la pestaña del navegador y el icono sobre azul oscuro para la app del móvil. No se debe estirar, ni cambiar de colores, ni poner sobre fotos muy cargadas.

## 2. Guía de estilo

**Colores.**
- Azul profundo `#0E2A47`: fondo principal.
- Azul noche `#0B1621`: secciones alternas, campos de texto y zona de yates de lujo.
- Azul tarjeta `#16385C`: tarjetas y filtros.
- Marfil `#F7F4EE`: títulos y texto.
- Gris azulado `#B8C4CF`: texto menos importante.
- Oro `#C8A45C`: botones, enlaces y detalles.
- Verde `#6FCF9F` para lo que sale bien y rojo claro `#F08A7E` para los errores.
- Línea `#2B4E75`: bordes.

El azul es el color del mar y da seriedad, y el oro da la idea de algo exclusivo, que es lo que busca Luisa. Alterno dos azules entre secciones para que la página no se vea plana. El texto es marfil y no blanco puro porque cansa menos sobre fondo oscuro. He comprobado que todos los contrastes están por encima de 4,5 a 1, que es lo recomendado.

**Letras.** Los títulos van en Cormorant Garamond, que tiene serifa y queda elegante, y el texto en Jost, que es más sencilla y se lee bien en el móvil. Tamaños: título grande 64 px, títulos de 48, 36, 28 y 22 px, texto normal 16 px y texto pequeño 14 px.

**Espacios y formas.** Los espacios son múltiplos de 8 (8, 16, 24, 32, 48 y 64 px) para que todo quede alineado. Los botones y campos tienen la esquina casi recta (4 px) y las tarjetas y fotos totalmente recta, igual que en el Lo-Fi.

**Componentes.**
- Botón principal: fondo oro con letra azul oscuro.
- Botón secundario: solo borde marfil.
- Botón de texto: dorado y subrayado, para cosas como "Ver todos".
- Campos de texto: fondo azul noche; al pinchar el borde se pone dorado y, si hay error, rojo con el mensaje debajo.
- Tarjeta de barco: foto, nombre, datos principales y el precio total junto al precio por persona, que es lo que busca Paco.

**Iconos y fotos.** Iconos de línea fina en oro o marfil. Las fotos, hechas desde el agua con luz de mañana o de atardecer y con colores parecidos entre sí.

**Móvil primero.** Lo diseño primero para móvil (375 px) y después para tableta (768 px) y ordenador (1280 px). Los botones miden al menos 48 px para pulsarlos bien. En el móvil hay una barra abajo con Buscar, Reservas y Cuenta, y en la ficha del barco el botón Reservar se queda fijo abajo.
