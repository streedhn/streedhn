# STREED STUDIOS · V7

Descomprime todo el ZIP y abre index.html. Para comprobar la persistencia entre páginas usa un hosting estático o, si tienes Python, ejecuta python -m http.server 8000 en la carpeta y visita http://localhost:8000. El almacenamiento en archivos locales puede variar por navegador.

## Cambiar la tienda
Edita productos.js en UTF-8 y conserva la sintaxis de comillas, comas y corchetes. Las rutas distinguen mayúsculas de minúsculas.
- Portada: reemplaza images/portada.jpg. La versión móvil usa el mismo archivo con encuadre CSS. También puedes editar TIENDA.hero.desktop y mobile. Si no tienes una versión móvil, deja mobile vacío. mostrarTexto y mostrarBoton permiten quitar los textos y el enlace por separado.
- Logotipo: cambia images/logo.webp y images/favicon.webp. El CSS presupone el espacio blanco del logotipo original. Si utilizas un logo sin margen, ajusta .logo img en style.css.
- WhatsApp: edita WHATSAPP al principio de productos.js, solo dígitos internacionales. Los mensajes se preparan para revisión. El precio de envío no se añade. No hay cobro automático ni reserva de stock.
- Redes y ayuda: TIENDA.redes e informacion. Facebook vacío queda oculto. Añade las políticas aprobadas en las entradas vacías antes de publicar. Mientras tanto se ofrece una consulta por WhatsApp.
- Anuncios y módulos: edita anuncios y secciones. Activa o desactiva cada sección con true o false.
- Tipografía: usa Futura instalada o alternativas locales. Si tienes derechos de uso web, guarda el WOFF2 en fonts/ y añade al inicio de style.css la siguiente declaración.

```css
@font-face{font-family:"Futura Bold Italic";src:url("fonts/futura-bold-italic.woff2") format("woff2");font-weight:900;font-style:italic;font-display:swap}
```

## Catálogo
1. Duplica un objeto completo de PRODUCTOS, separado por una coma. Utiliza un id único sin espacios ni acentos, por ejemplo camiseta-02. La ficha será producto.html?id=camiseta-02.
2. Modifica nombre, categoria, coleccion, descripcion, materiales y cuidados. Si faltan datos de tejido o lavado se ofrece consultarlos directamente.
3. Escribe precio como número en lempiras. Al confirmar el precio real, cambia precioEjemplo a false. nuevo controla la etiqueta de novedad.
4. En imagenes coloca primero el frente, luego la espalda y después detalles o perfiles. Copia las fotografías en images/camisetas/ o images/hoodies/. Puedes añadir tantas rutas como necesites.
5. Modifica tallas y colores. disponible admite true, false (agotado) o null (consultar). Para agotar solo la talla M negra usa agotadas:["Negro:M"]. La categoría y los productos se añaden al buscador automáticamente.
6. Para una nueva categoría, añade una entrada en TIENDA.categorias con el mismo nombre del producto y su ruta editorial.
7. Para crear un drop, asigna el mismo texto en coleccion y en nombre de TIENDA.colecciones. Configura portada, descripcion, fecha AAAA-MM-DD y disponible. Las colecciones sin productos no se muestran. La fecha es informativa. Para bloquear un drop usa disponible:false.
8. En TIENDA.looks configura foto, nombre y lista de identificadores de las prendas. Si omites foto, se mostrarán las dos prendas del conjunto automáticamente. Para ocultar el carrusel usa secciones.lookbook:false.

## Publicar en Cloudflare Pages
Usa una carga directa de archivos estáticos con index.html en la raíz. Si eliges repositorio, deja vacío el comando de compilación y selecciona como salida la carpeta de estos archivos. Revisa la URL de prueba, configura streedhn.com en dominios personalizados y comprueba DNS y HTTPS antes de sustituir la web pública. Ajusta og:image si cambias de dominio o portada.

## Antes de aceptar pedidos
Las 8 imágenes del ZIP se conservan en formato WebP con el número de archivo original. La portada es el JPEG original con su extensión corregida. Los nombres y conjuntos son provisionales. Las fotos de camisetas muestran el color blanco. Las camisetas cuestan L 380 en blanco o negro (S, M y L), y los hoodies L 540 en negro (M y L). Confirma permisos de uso, fotos, precios, variantes, materiales, cuidados, condiciones de venta, privacidad y redes. El almacenamiento de la bolsa y los favoritos es local al navegador. 

## Personalizador 3D
El menú abre personalizador.html. Puedes cambiar TIENDA.personalizador en productos.js. Requiere WebGL y conexión para cargar Three.js desde jsDelivr.
