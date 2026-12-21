// Configuración pública. Usa rutas relativas y respeta las mayúsculas.
const WHATSAPP = "50489055186";
const TIENDA = {
 personalizador:"personalizador.html",
 nombre:"STREED STUDIOS", whatsapp:WHATSAPP, moneda:"HNL", logo:"images/logo.webp",
 anuncios:["STREED STUDIOS","WEAR YOUR WAY.","FIRST DROP","PEDIDOS POR WHATSAPP","HONDURAS"],
 redes:{Instagram:"https://www.instagram.com/streedhn/",TikTok:"https://www.tiktok.com/@streedhn",Facebook:""},
 hero:{desktop:"images/portada.jpg",mobile:"",titulo:"FIRST DROP",eslogan:"WEAR YOUR WAY.",mostrarTexto:true,mostrarBoton:true},
 secciones:{novedades:true,categorias:true,lookbook:true,colecciones:true},
 categorias:{Camisetas:"images/camisetas/4799.webp",Hoodies:"images/hoodies/4790.webp"},
 colecciones:[{nombre:"First Drop",portada:"images/portada.jpg",fecha:"2026-12-21",descripcion:"Camisetas y hoodies oversize.",disponible:true}],
 looks:[
  {nombre:"Tortured Poet + Dice",productos:["tee-4798","hoodie-4789"]},
  {nombre:"Not Your Bae + Notbasic",productos:["tee-4799","hoodie-4791"]},
  {nombre:"Angels + Star",productos:["tee-4800","hoodie-4790"]},
  {nombre:"Bad Bunny + 2027",productos:["tee-4797","hoodie-4792"]}
 ],
 informacion:{
 "Cómo comprar":"Selecciona una talla y añade las prendas a tu bolsa. Revisa el resumen y pulsa Finalizar por WhatsApp. Envía el mensaje para confirmar stock, entrega y forma de pago.",
 "Guía de tallas":"Extiende una prenda que te quede bien. Mide de axila a axila y del hombro al borde inferior. Consulta tu talla con estas dos medidas en centímetros.",
 "Envíos":"Indica tu municipio y departamento por WhatsApp para consultar cobertura, precio y plazo. El subtotal solo incluye las prendas.",
 "Cambios y devoluciones":"Consulta las condiciones aplicables a tu prenda con STREED antes de confirmar tu compra.",
 "Preguntas frecuentes":"¿El pedido queda confirmado al abrir WhatsApp? Todavía debes enviar el mensaje y esperar la confirmación de STREED. ¿Dónde se guarda la bolsa? En el navegador de este dispositivo.",
 "Sobre nosotros":"STREED STUDIOS es una marca hondureña de ropa urbana. First Drop reúne nuestras primeras siluetas oversize.",
 "Política de privacidad":"","Términos y condiciones":""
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
      "images/camisetas/4798.webp"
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
      "images/hoodies/4789.webp"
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
      "images/camisetas/4799.webp"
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
      "images/hoodies/4791.webp"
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
      "images/camisetas/4797.webp"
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
      "images/hoodies/4790.webp"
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
      "images/camisetas/4800.webp"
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
      "images/hoodies/4792.webp"
    ]
  }
];
