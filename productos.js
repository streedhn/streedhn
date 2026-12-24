// Configuración pública. Usa rutas relativas y respeta las mayúsculas.
const WHATSAPP = "50489055186";
const TIENDA = {
 personalizador:"personalizador.html",
 nombre:"STREED STUDIOS", whatsapp:WHATSAPP, moneda:"HNL", logo:"images/logo.webp",
 anuncios:["STREED STUDIOS","WEAR YOUR WAY.","FIRST DROP","PEDIDOS POR WHATSAPP","HONDURAS"],
 redes:{Instagram:"https://www.instagram.com/streedhn/",TikTok:"https://www.tiktok.com/@streedhn",Facebook:"https://www.facebook.com/share/1Djvi4PrTY/?mibextid=wwXIfr"},
 hero:{desktop:"images/portada.png",mobile:"",titulo:"FIRST DROP",eslogan:"WEAR YOUR WAY.",mostrarTexto:true,mostrarBoton:true},
 secciones:{novedades:true,categorias:true,lookbook:true,colecciones:true},
 categorias:{Camisetas:"images/camisa.png",Hoodies:"images/hoodie.png"},
 colecciones:[{nombre:"First Drop",portada:"images/coleccion.PNG",fecha:"2026-12-21",descripcion:"Camisetas y hoodies oversize.",disponible:true}],
 looks:[
  {nombre:"Tortured Poet + Dice",productos:["tee-4798","hoodie-4789"]},
  {nombre:"Not Your Bae + Notbasic",productos:["tee-4799","hoodie-4791"]},
  {nombre:"Angels + Star",productos:["tee-4800","hoodie-4790"]},
  {nombre:"Bad Bunny + 2027",productos:["tee-4797","hoodie-4792"]}
 ],
 informacion:{
  "Términos y condiciones":"En STREED creemos que la moda es mucho más que vestir bien: es una forma de expresión, una manera de mostrar quién eres, qué te gusta y qué te hace diferente. Somos una marca hondureña enfocada en la personalización de prendas, creada con la idea de romper con lo convencional y darle a cada persona la oportunidad de construir un estilo propio, auténtico y lleno de personalidad. Nos especializamos en transformar prendas como camisas y hoodies en piezas que reflejen la esencia de quienes las usan, porque sabemos que cada persona tiene una identidad única y creemos que su ropa también debería tenerla. Nuestra finalidad es que todos puedan encontrar su propio estilo, experimentar con diferentes ideas, atreverse a ser diferentes y sentirse identificados con cada prenda que llevan puesta. En STREED queremos crear más que ropa: buscamos construir una comunidad de personas que no tengan miedo de expresarse, que encuentren en la moda una forma de libertad y que entiendan que no necesitan seguir tendencias para destacar, porque su autenticidad es lo que realmente los hace únicos. Somos una marca en constante crecimiento, con nuevas ideas, diseños y propuestas que poco a poco irán tomando forma; actualmente comenzamos con camisas y hoodies, pero esto es solo el inicio, ya que próximamente estaremos incorporando más piezas y opciones para que puedas llevar tu estilo a otro nivel. Nacemos en Honduras con la visión de ofrecer algo diferente, apostando por la creatividad, la individualidad y la posibilidad de convertir una prenda común en algo que realmente te represente. Queremos que cada diseño tenga un significado, que cada persona encuentre algo con lo que se identifique y que cada compra sea una oportunidad para expresar su esencia. Porque en STREED no se trata de vestir como los demás, sino de vestir como tú quieras",
 "Cómo comprar":"Comprar en STREED es súper fácil. Contamos con camisas y hoodies oversize para darle estilo a tu outfit. Para realizar tu pedido, solo escríbenos por WhatsApp o envíanos un DM a nuestro Instagram, dinos qué prenda te gusta y te ayudaremos con todo el proceso. ¡Elige tu estilo y viste diferente con STREED!",
 "Guía de tallas":"Extiende una prenda que te quede bien. Mide de axila a axila y del hombro al borde inferior. Consulta tu talla con estas dos medidas en centímetros.",
 "Envíos":"Indica tu municipio y departamento por WhatsApp para consultar cobertura, precio y plazo. El subtotal solo incluye las prendas.",
 "Cambios y devoluciones":"En STREED queremos asegurarnos de que tu pedido sea exactamente lo que deseas. Una vez que el producto entre en producción y se haya cancelado el 50% del pago, no se permitirán cambios, modificaciones ni devoluciones. La única excepción será cuando exista algún error o inconveniente directamente atribuible a STREED, en cuyo caso nos haremos responsables y buscaremos una solución. Gracias por tu comprensión y por confiar en nosotros. ",

 "Preguntas frecuentes":"¿Tienes dudas? ¡Aquí te ayudamos! En STREED contamos con camisas y hoodies oversize. Puedes realizar tus pedidos por WhatsApp o DM de Instagram. Para consultar precios, tallas disponibles, colores, métodos de pago y envíos, escríbenos directamente. Si tienes alguna otra pregunta, no dudes en contactarnos; estamos para ayudarte.",

 "Política de privacidad":"En STREED respetamos y protegemos la privacidad de nuestros clientes. Toda la información personal que nos compartas al realizar tu pedido, como tu nombre, número de teléfono, dirección y datos de contacto, será utilizada únicamente para gestionar tu compra, coordinar entregas y mantener comunicación contigo. Nos comprometemos a no compartir ni divulgar tu información personal con terceros sin tu autorización, salvo cuando sea necesario para completar el servicio. Al comprar en STREED, tu información estará en buenas manos. ",
  
  "Términos y condiciones":"Al realizar una compra en STREED, aceptas nuestros términos y condiciones. Todos los pedidos se realizan por WhatsApp o DM de Instagram y requieren un anticipo del 50% para iniciar la producción. El cliente es responsable de verificar los detalles de su pedido antes de confirmar su compra. Una vez que la prenda entre en producción y se haya realizado el anticipo, no se aceptan cambios, modificaciones ni devoluciones, excepto cuando exista un error por parte de STREED. Los tiempos de entrega pueden variar según la demanda y el proceso de producción. Al confirmar tu pedido, aceptas estas condiciones. ¡Gracias por elegir STREED!"
 }
};
// Disponibilidad null indica que se confirma al realizar el pedido.
const PRODUCTOS = [
  {
    "id": "tee-4798",
    "nombre": "Tortured Poet Tee",
    "categoria": "Camisetas",
    "coleccion": "First Drop",
    "precio": 380,
    "precioEjemplo": false,
    "tallas": [
      "S",
      "M",
      "L"
    ],
    "colores": [
      "Blanco",
      "Negro"
    ],
    "disponible": null,
    "nuevo": true,
    "descripcion": "Estampado rojo de ángel y lettering en la espalda.",
    "materiales": "",
    "cuidados": "",
    "agotadas": [],
    "imagenes": [
      "images/4798.webp"
    ]
  },
  {
    "id": "hoodie-4789",
    "nombre": "Dice Hoodie",
    "categoria": "Hoodies",
    "coleccion": "First Drop",
    "precio": 540,
    "precioEjemplo": false,
    "tallas": [
      "M",
      "L"
    ],
    "colores": [
      "Negro"
    ],
    "disponible": null,
    "nuevo": true,
    "descripcion": "Dados y logotipo STREED en blanco sobre negro.",
    "materiales": "",
    "cuidados": "",
    "agotadas": [],
    "imagenes": [
      "images/4789.webp"
    ]
  },
  {
    "id": "tee-4799",
    "nombre": "Not Your Bae Tee",
    "categoria": "Camisetas",
    "coleccion": "First Drop",
    "precio": 380,
    "precioEjemplo": false,
    "tallas": [
      "S",
      "M",
      "L"
    ],
    "colores": [
      "Blanco",
      "Negro"
    ],
    "disponible": null,
    "nuevo": true,
    "descripcion": "Estampado rojo con querubín y texto en la espalda.",
    "materiales": "",
    "cuidados": "",
    "agotadas": [],
    "imagenes": [
      "images/4799.webp"
    ]
  },
  {
    "id": "hoodie-4791",
    "nombre": "Notbasic Hoodie",
    "categoria": "Hoodies",
    "coleccion": "First Drop",
    "precio": 540,
    "precioEjemplo": false,
    "tallas": [
      "M",
      "L"
    ],
    "colores": [
      "Negro"
    ],
    "disponible": null,
    "nuevo": true,
    "descripcion": "Tipografía roja en arco sobre fondo negro.",
    "materiales": "",
    "cuidados": "",
    "agotadas": [],
    "imagenes": [
      "images/4791.webp"
    ]
  },
  {
    "id": "tee-4797",
    "nombre": "Bad Bunny Tee",
    "categoria": "Camisetas",
    "coleccion": "First Drop",
    "precio": 380,
    "precioEjemplo": false,
    "tallas": [
      "S",
      "M",
      "L"
    ],
    "colores": [
      "Blanco",
      "Negro"
    ],
    "disponible": null,
    "nuevo": true,
    "descripcion": "Retrato y tipografía en rojo en la espalda.",
    "materiales": "",
    "cuidados": "",
    "agotadas": [],
    "imagenes": [
      "images/4797.webp"
    ]
  },
  {
    "id": "hoodie-4790",
    "nombre": "Star Hoodie",
    "categoria": "Hoodies",
    "coleccion": "First Drop",
    "precio": 540,
    "precioEjemplo": false,
    "tallas": [
      "M",
      "L"
    ],
    "colores": [
      "Negro"
    ],
    "disponible": null,
    "nuevo": true,
    "descripcion": "Estrellas blancas en las mangas y texto en la espalda.",
    "materiales": "",
    "cuidados": "",
    "agotadas": [],
    "imagenes": [
      "images/4790.webp"
    ]
  },
  {
    "id": "tee-4800",
    "nombre": "Angels Tee",
    "categoria": "Camisetas",
    "coleccion": "First Drop",
    "precio": 380,
    "precioEjemplo": false,
    "tallas": [
      "S",
      "M",
      "L"
    ],
    "colores": [
      "Blanco",
      "Negro"
    ],
    "disponible": null,
    "nuevo": true,
    "descripcion": "Composición de ángeles en rojo sobre blanco.",
    "materiales": "",
    "cuidados": "",
    "agotadas": [],
    "imagenes": [
      "images/4800.webp"
    ]
  },
  {
    "id": "hoodie-4792",
    "nombre": "2027 Hoodie",
    "categoria": "Hoodies",
    "coleccion": "First Drop",
    "precio": 540,
    "precioEjemplo": false,
    "tallas": [
      "M",
      "L"
    ],
    "colores": [
      "Negro"
    ],
    "disponible": null,
    "nuevo": true,
    "descripcion": "Estampado rojo con los años 2024 a 2027.",
    "materiales": "",
    "cuidados": "",
    "agotadas": [],
    "imagenes": [
      "images/4792.webp"
    ]
  }
];
