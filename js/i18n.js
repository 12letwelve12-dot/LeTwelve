(() => {
const key="letwelve-language";
let lang=localStorage.getItem(key)||"es";
const common={
"ENVÍO Y DEVOLUCIONES: INFORMACIÓN PRÓXIMAMENTE · 5% DE DESCUENTO EN CONJUNTOS":"SHIPPING & RETURNS: MORE INFORMATION SOON · 5% OFF FULL SETS",
"Inicio":"Home","Sobre nosotros":"About us","Contacto":"Contact","Reseñas":"Reviews","MI CUENTA":"MY ACCOUNT",
"DESCUBRIR SHOP":"DISCOVER SHOP","VER PRODUCTO":"VIEW PRODUCT","AÑADIR AL CARRITO":"ADD TO CART","AÑADIR AL CARRITO":"ADD TO CART",
"Tu carrito está vacío.":"Your cart is empty.","Subtotal":"Subtotal","CONTINUAR AL PAGO":"CONTINUE TO CHECKOUT",
"El descuento del 5% se aplica al comprar sudadera y pantalón juntos en una misma talla.":"The 5% discount applies when you buy a hoodie and trousers together in the same size.",
"El pago externo aún no está configurado.":"External checkout is not set up yet.","Checkout externo pendiente de conectar.":"External checkout connection pending.",
"THE COLLECTION":"THE COLLECTION","Tallas disponibles: XS — XL":"Available sizes: XS — XL",
"Entra en cada producto para ver su descripción, elegir talla y añadirlo a la bolsa.":"Open each product to read its description, choose a size and add it to your bag.",
"Tallas XS, S, M, L y XL.":"Sizes XS, S, M, L and XL.",
"Conjunto completo":"Full tracksuit set","Prenda individual":"Individual item",
"El precio incluye un 5% de descuento respecto a comprar las dos prendas por separado.":"The price includes a 5% discount compared with buying both items separately.",
"Compra esta prenda por separado.":"Buy this item separately.",
"Sudadera":"Hoodie","Pantalón":"Trousers","Sudadera negra":"Black hoodie","Pantalón negro":"Black trousers","Sudadera camuflaje":"Camo hoodie","Pantalón camuflaje":"Camo trousers","Black Tracksuit":"Black Tracksuit","Camo Tracksuit":"Camo Tracksuit",
"Conjunto":"Full set","ahorra":"save",
"TWO FOUNDERS. ONE VISION.":"TWO FOUNDERS. ONE VISION.","NUESTRA HISTORIA":"OUR STORY",
"Somos dos chicos de Barcelona con un mismo objetivo, seguir vistiendo con nuestra esencia de siempre pero diferenciándonos del resto.":"We are two guys from Barcelona with one shared goal: to stay true to our style while standing out from the crowd.",
"Empezamos este proyecto porque estábamos cansados de lo de siempre. Nos gusta vestir cómodos, en chándal todo el día, pero echábamos de menos ropa que realmente tuviera personalidad, estilo urbano y que no parezca que sales a comprar el pan de cualquier manera. Las tiendas de fast-fashion tradicionales no nos representaban.":"We started this project because we were tired of the same old options. We love being comfortable in tracksuits all day, but we wanted clothes with real personality and urban style—not the usual throw-on look. Traditional fast-fashion stores did not represent us.",
"Así decidimos crear LeTwelve: una marca de moda urbana pensada para jóvenes que quieren destacar. Ofrecemos fits completos de chándal ya combinados, con diseños que llamaran la atención.":"That is why we created LeTwelve: a streetwear brand for young people who want to stand out. We offer coordinated tracksuit fits with eye-catching designs.",
"WE ARE HERE TO HELP":"WE ARE HERE TO HELP","¿Tienes una duda, una queja o necesitas ayuda con tu pedido? Escríbenos.":"Have a question, a complaint or need help with your order? Get in touch.",
"Nombre":"Name","Correo electrónico":"Email","Motivo":"Subject","Duda":"Question","Queja":"Complaint","Pedido":"Order","Otro":"Other","Mensaje":"Message","ENVIAR MENSAJE":"SEND MESSAGE",
"El primer envío requiere confirmar la dirección desde el correo de activación que enviará FormSubmit. Hasta completar esa confirmación, no se puede garantizar la recepción de mensajes.":"The first submission requires confirming the address through the activation email sent by FormSubmit. Messages cannot be guaranteed until this confirmation is complete.",
"LETWELVE COMMUNITY":"LETWELVE COMMUNITY","Comparte tu experiencia con LeTwelve y consulta las opiniones de la comunidad.":"Share your experience with LeTwelve and read the community's reviews.",
"Opiniones de clientes":"Customer reviews","Conecta la base de datos para mostrar reseñas a todos los visitantes.":"Connect the database to show reviews to all visitors.",
"Deja tu reseña":"Leave a review","Valoración":"Rating","Selecciona una valoración":"Choose a rating","Tu opinión":"Your review","Acepto que mi reseña y nombre se publiquen en la web.":"I agree to have my review and name published on the website.",
"PUBLICAR RESEÑA":"SUBMIT REVIEW","Necesita configuración de Supabase y un servicio de email.":"Supabase and an email service need to be configured.","Ver el archivo de instrucciones.":"See the instructions file.",
"YOUR ACCOUNT":"YOUR ACCOUNT","INICIAR SESIÓN":"LOG IN","CREAR CUENTA":"CREATE ACCOUNT","Contraseña":"Password","Inicia sesión o crea tu cuenta de LeTwelve.":"Log in or create your LeTwelve account.","¿Has olvidado tu contraseña?":"Forgot your password?","¡Bienvenido!":"Welcome!","CERRAR SESIÓN":"LOG OUT",
"← VOLVER A SHOP ALL":"← BACK TO SHOP ALL","Selecciona tu talla":"Choose your size","Selecciona talla":"Choose a size","Cantidad":"Quantity","Tallas: XS, S, M, L y XL.":"Sizes: XS, S, M, L and XL.","Envíos y devoluciones: información pendiente de confirmar por LeTwelve.":"Shipping and returns: details to be confirmed by LeTwelve.",
"LETWELVE JOURNAL":"LETWELVE JOURNAL","THE BLOG":"THE BLOG","LEER ARTÍCULO ↗":"READ ARTICLE ↗","DESCUBRE SHOP ALL ↗":"DISCOVER SHOP ALL ↗","DESCUBRE SHOP ALL":"DISCOVER SHOP ALL",
"5 formas de combinar un chándal y crear un outfit urbano":"5 ways to style a tracksuit and create an urban outfit",
"La comodidad también es estilo":"Comfort is a style, too","Cómo crear un look streetwear desde cero":"How to build a streetwear look from scratch","Streetwear: mucho más que una forma de vestir":"Streetwear: more than just a way of dressing",
"Un conjunto de chándal puede ser la base de muchos looks. La clave está en cómo lo combinas y en los detalles que eliges.":"A tracksuit can be the foundation for many looks. The key is how you style it and the details you choose.",
"Mantén una base sencilla":"Keep the base simple","Deja que el conjunto sea el protagonista. Los colores neutros ayudan a crear un look limpio.":"Let the tracksuit take centre stage. Neutral colours help create a clean look.",
"Juega con las capas":"Play with layers","Añade una chaqueta ligera o una sobrecamisa cuando el tiempo lo permita.":"Add a light jacket or overshirt when the weather allows.",
"Elige bien las zapatillas":"Choose your sneakers carefully","Unas sneakers con personalidad pueden cambiar por completo el resultado.":"Statement sneakers can completely change the look.",
"Cuida los accesorios":"Pay attention to accessories","Una gorra o un bolso pequeño aportan carácter sin recargar el conjunto.":"A cap or a small bag adds character without overdoing it.",
"Hazlo tuyo":"Make it yours","La mejor combinación es la que encaja contigo. La ropa tiene que acompañar tu forma de ser.":"The best outfit is the one that feels like you. Your clothes should reflect who you are.",
"Vestir cómodo no significa renunciar a tener personalidad. Un buen fit puede funcionar en el día a día y mantener una estética cuidada.":"Dressing comfortably does not mean giving up personality. A good fit works every day while keeping a considered look.",
"El fit importa":"Fit matters","La caída de la prenda, el ajuste y las proporciones hacen que un conjunto sencillo tenga presencia.":"The drape, fit and proportions give even a simple outfit presence.",
"Menos complicaciones":"Keep it simple","Un look completo ya combinado permite vestirte rápido y mantener una imagen coherente.":"A coordinated outfit makes getting dressed easy while keeping your look consistent.",
"Tu estilo, tus reglas":"Your style, your rules","No necesitas seguir todas las tendencias. Quédate con las que encajan contigo y te hacen sentir bien.":"You do not need to follow every trend. Choose the ones that suit you and make you feel good.",
"Crear un look urbano no consiste en llevar muchas prendas llamativas. Empieza por una base que te represente y construye a partir de ella.":"Creating an urban look is not about wearing lots of statement pieces. Start with a base that represents you and build from there.",
"Empieza por una pieza principal":"Start with a key piece","Puede ser una sudadera, un pantalón o un conjunto completo. Elige una prenda con la que te identifiques.":"It could be a hoodie, trousers or a full tracksuit. Choose a piece you identify with.",
"Piensa en el equilibrio":"Think about balance","Combina volúmenes y evita que todos los elementos compitan por llamar la atención.":"Play with proportions and avoid making every piece compete for attention.",
"Termina con detalles":"Finish with the details","Las zapatillas y los accesorios aportan el toque final. Lo importante es que el resultado se sienta natural.":"Sneakers and accessories add the finishing touch. The result should feel natural.",
"El streetwear mezcla comodidad, creatividad y cultura urbana. Para muchas personas, también es una forma de expresar quiénes son.":"Streetwear blends comfort, creativity and urban culture. For many people, it is also a way to express who they are.",
"Una cultura en movimiento":"A culture in motion","La moda urbana recoge influencias de la música, el deporte, el arte y la vida en la calle.":"Streetwear draws inspiration from music, sport, art and street life.",
"Identidad antes que reglas":"Identity over rules","No existe una única manera de vestir streetwear. Cada persona adapta las prendas a su propio lenguaje.":"There is no single way to dress in streetwear. Everyone makes it their own.",
"Vestir con intención":"Dress with intention","Elegir ropa que te representa es una forma sencilla de mostrar tu personalidad sin tener que explicarla.":"Choosing clothes that represent you is a simple way to show your personality without explaining it.",
"Tu carrito está vacío.":"Your cart is empty.","La comodidad de siempre. Una identidad propia.":"Everyday comfort. A unique identity.",
"CONOCE NUESTRA HISTORIA ↗":"OUR STORY ↗",
"BARCELONA · STREETWEAR":"BARCELONA · STREETWEAR",
"OWN YOUR":"OWN YOUR",
"IDENTITY.":"IDENTITY.",
"LETWELVE / XII":"LETWELVE / XII",
"Privacidad":"Privacy","Términos":"Terms","YOUR BAG":"YOUR BAG","Tu carrito está vacío.":"Your bag is empty.",
"WELCOME TO LETWELVE":"WELCOME TO LETWELVE","GET 10% OFF":"GET 10% OFF","Déjanos tu nombre y correo y consigue un 10% de descuento en tu primera compra.":"Leave your name and email to get 10% off your first order.","Acepto recibir comunicaciones comerciales de LeTwelve.":"I agree to receive marketing communications from LeTwelve.","CONSEGUIR MI 10%":"GET MY 10%","Al registrarte, aceptas recibir comunicaciones comerciales de LeTwelve. Puedes darte de baja cuando quieras.":"By signing up, you agree to receive marketing communications from LeTwelve. You can unsubscribe at any time.",
"POLÍTICA DE PRIVACIDAD":"PRIVACY POLICY","TÉRMINOS Y CONDICIONES":"TERMS AND CONDITIONS","INFORMACIÓN LEGAL":"LEGAL INFORMATION",
"1. Responsable del tratamiento":"1. Data controller","Responsable: [NOMBRE / RAZÓN SOCIAL]. Nombre comercial: LeTwelve. Domicilio: [DIRECCIÓN COMPLETA]. NIF: [NIF]. Correo de contacto: [EMAIL DE PRIVACIDAD]. Estos datos deben completarse antes de publicar.":"Controller: [NAME / LEGAL ENTITY]. Trading name: LeTwelve. Address: [FULL ADDRESS]. Tax ID: [TAX ID]. Contact email: [PRIVACY EMAIL]. Complete these details before publishing.",
"2. Datos que podemos tratar":"2. Data we may process","Según las funciones que se activen, podremos tratar datos identificativos y de contacto (nombre, correo electrónico), datos necesarios para gestionar consultas y pedidos, y preferencias de comunicación. No introduzcas datos de pago en formularios de contacto.":"Depending on the features enabled, we may process identity and contact details (name, email), information needed to manage enquiries and orders, and communication preferences. Do not enter payment details in contact forms.",
"3. Finalidades y bases jurídicas":"3. Purposes and legal bases","Responder consultas y gestionar solicitudes; tramitar compras y obligaciones asociadas; y enviar comunicaciones comerciales solo cuando exista consentimiento válido o una base legal aplicable. El usuario podrá retirar su consentimiento en cualquier momento.":"We use data to answer enquiries, manage requests and orders, meet related obligations, and send marketing communications only with valid consent or another applicable legal basis. You may withdraw consent at any time.",
"4. Destinatarios y proveedores":"4. Recipients and service providers","Los datos podrán ser tratados por proveedores que presten servicios de alojamiento, comercio electrónico, pagos, correo y atención al cliente, bajo las garantías y contratos correspondientes. Identificar aquí los proveedores reales antes de publicar.":"Data may be processed by hosting, e-commerce, payment, email and customer-service providers under the appropriate safeguards and agreements. Identify the actual providers here before publishing.",
"5. Conservación":"5. Data retention","Los datos se conservarán durante el tiempo necesario para cada finalidad y los plazos legales aplicables. Definir plazos concretos según los procesos reales de la marca.":"Data will be kept for as long as needed for each purpose and for applicable legal periods. Define specific periods based on the brand's actual processes.",
"6. Derechos":"6. Your rights","Puedes solicitar acceso, rectificación, supresión, oposición, limitación y portabilidad, así como retirar el consentimiento, escribiendo a [EMAIL]. También puedes reclamar ante la Agencia Española de Protección de Datos.":"You may request access, correction, erasure, objection, restriction and portability, and withdraw consent by writing to [EMAIL]. You may also lodge a complaint with the Spanish Data Protection Agency.",
"7. Cookies y seguridad":"7. Cookies and security","Describir las cookies y tecnologías realmente utilizadas y enlazar una política de cookies si procede. Aplicar medidas técnicas y organizativas adecuadas para proteger los datos.":"Describe the cookies and technologies actually used and link to a cookie policy if applicable. Apply appropriate technical and organisational measures to protect data.",
"1. Identificación":"1. Identification","La tienda online LeTwelve es titularidad de [NOMBRE / RAZÓN SOCIAL], con NIF [NIF], domicilio en [DIRECCIÓN] y correo [EMAIL DE CONTACTO]. Completar estos datos antes de publicar.":"The LeTwelve online store is owned by [NAME / LEGAL ENTITY], tax ID [TAX ID], address [ADDRESS] and email [CONTACT EMAIL]. Complete these details before publishing.",
"2. Productos y precios":"2. Products and prices","Los precios indicados en la web están expresados en euros. Precio actual comunicado por la marca: sudadera 80 €, pantalón 60 € y conjunto 133 € con un descuento del 5% sobre el precio conjunto de 140 €. Confirmar si los precios incluyen impuestos y mostrar los gastos de envío antes de finalizar la compra.":"Prices are shown in euros. Current prices provided by the brand: hoodie €80, trousers €60 and full set €133, including a 5% discount on the €140 combined price. Confirm whether prices include taxes and show shipping costs before checkout.",
"3. Pedidos y pagos":"3. Orders and payments","La compra quedará sujeta a disponibilidad y confirmación. Los pagos deberán procesarse mediante un proveedor externo seguro, que debe identificarse aquí. No se almacenarán datos completos de tarjetas en la web.":"Purchases are subject to availability and confirmation. Payments must be processed by a secure external provider, which must be identified here. Full card details will not be stored on this website.",
"4. Envíos":"4. Shipping","Plazos, zonas, costes y empresa de transporte: [PENDIENTE DE DEFINIR]. Esta información debe mostrarse claramente antes de la compra.":"Delivery times, regions, costs and carrier: [TO BE DEFINED]. This information must be clearly displayed before purchase.",
"5. Cambios, devoluciones y desistimiento":"5. Exchanges, returns and right of withdrawal","Incluir el procedimiento, dirección y costes de devolución, así como la información sobre el derecho de desistimiento y sus excepciones conforme a la normativa de consumidores aplicable. Completar la política real antes de aceptar pedidos.":"Include the return procedure, address and costs, as well as information about the right of withdrawal and its exceptions under applicable consumer law. Complete the actual policy before accepting orders.",
"6. Atención al cliente":"6. Customer service","Para dudas o incidencias, utiliza el formulario de Contacto o escribe a [EMAIL DE CONTACTO].":"For questions or issues, use the Contact form or email [CONTACT EMAIL].",
"7. Propiedad intelectual y uso":"7. Intellectual property and use","Los textos, fotografías, logotipos y diseños de LeTwelve no podrán reutilizarse sin autorización. El usuario se compromete a facilitar información veraz y utilizar la web de forma lícita.":"LeTwelve text, photographs, logos and designs may not be reused without permission. Users agree to provide accurate information and use the website lawfully.",
"8. Legislación aplicable":"8. Applicable law","Estos términos se regirán por la legislación aplicable en España y la Unión Europea, respetando los derechos irrenunciables de las personas consumidoras.":"These terms are governed by applicable Spanish and European Union law, while respecting consumers' non-waivable rights.",
"AVISO: Este texto es un borrador orientativo para completar. Antes de publicar la tienda, sustituye los campos pendientes y revisa el contenido con asesoramiento legal, especialmente para cumplir la normativa aplicable en España y la UE.":"NOTICE: This is a draft for guidance only. Before publishing, complete all missing fields and seek legal review, especially to ensure compliance with applicable Spanish and EU law."
,"Sudadera + pantalón":"Hoodie + trousers",
"Pantalón negro":"Black trousers",
"Pantalón camuflaje":"Camo trousers",
"Pantalón":"Trousers",
"El pago externo aún no está configurado.":"External checkout is not set up yet.",
"Checkout externo pendiente de conectar.":"External checkout connection pending.",
"Entra en cada producto para ver su descripción, elegir talla y añadirlo a la bolsa.":"Open each product to view its description, choose a size and add it to your bag.",
"Tallas XS, S, M, L y XL.":"Sizes XS, S, M, L and XL.",
"El precio incluye un 5% de descuento respecto a comprar las dos prendas por separado.":"The price includes a 5% discount compared with buying both items separately.",
"Somos dos chicos de Barcelona con un mismo objetivo, seguir vistiendo con nuestra esencia de siempre pero diferenciándonos del resto.":"We are two guys from Barcelona with one shared goal: to stay true to our style while standing out from the crowd.",
"Empezamos este proyecto porque estábamos cansados de lo de siempre. Nos gusta vestir cómodos, en chándal todo el día, pero echábamos de menos ropa que realmente tuviera personalidad, estilo urbano y que no parezca que sales a comprar el pan de cualquier manera. Las tiendas de fast-fashion tradicionales no nos representaban.":"We started this project because we were tired of the same old options. We love being comfortable in tracksuits all day, but we wanted clothes with real personality and urban style—not the usual throw-on look. Traditional fast-fashion stores did not represent us.",
"Así decidimos crear LeTwelve: una marca de moda urbana pensada para jóvenes que quieren destacar. Ofrecemos fits completos de chándal ya combinados, con diseños que llamaran la atención.":"That is why we created LeTwelve: a streetwear brand for young people who want to stand out. We offer coordinated tracksuit fits with eye-catching designs.",
"El primer envío requiere confirmar la dirección desde el correo de activación que enviará FormSubmit. Hasta completar esa confirmación, no se puede garantizar la recepción de mensajes.":"The first submission requires confirming the address through the activation email sent by FormSubmit. Messages cannot be guaranteed until this confirmation is complete.",
"Comparte tu experiencia con LeTwelve y consulta las opiniones de la comunidad.":"Share your experience with LeTwelve and read the community's reviews.",
"Conecta la base de datos para mostrar reseñas a todos los visitantes.":"Connect the database to display reviews to all visitors.",
"Deja tu reseña":"Leave a review",
"Selecciona una valoración":"Choose a rating",
"Tu opinión":"Your review",
"Acepto que mi reseña y nombre se publiquen en la web.":"I agree to have my review and name published on the website.",
"Necesita configuración de Supabase y un servicio de email.":"Supabase and an email service need to be configured.",
"Ver el archivo de instrucciones.":"See the instructions file.",
"Inicia sesión o crea tu cuenta de LeTwelve.":"Log in or create your LeTwelve account.",
"¿Has olvidado tu contraseña?":"Forgot your password?",
"¡Bienvenido!":"Welcome!",
"Selecciona tu talla":"Choose your size",
"Selecciona talla":"Choose a size",
"Envíos y devoluciones:":"Shipping and returns:",
"información pendiente de confirmar por LeTwelve.":"details to be confirmed by LeTwelve.",
"INFORMACIÓN LEGAL":"LEGAL INFORMATION",
"POLÍTICA DE PRIVACIDAD":"PRIVACY POLICY",
"TÉRMINOS Y CONDICIONES":"TERMS AND CONDITIONS",
"Reseñas":"Reviews",
"Privacidad":"Privacy",
"Términos":"Terms",
"Tu carrito está vacío.":"Your bag is empty.",
"El descuento del 5% se aplica al comprar sudadera y pantalón juntos en una misma talla.":"The 5% discount applies when you buy a hoodie and trousers together in the same size.",
"Déjanos tu nombre y correo y consigue un 10% de descuento en tu primera compra.":"Leave your name and email to get 10% off your first purchase.",
"Correo electrónico":"Email address",
"Acepto recibir comunicaciones comerciales de LeTwelve.":"I agree to receive marketing communications from LeTwelve.",
"Al registrarte, aceptas recibir comunicaciones comerciales de LeTwelve. Puedes darte de baja cuando quieras.":"By signing up, you agree to receive marketing communications from LeTwelve. You can unsubscribe at any time.",
"Tu nombre":"Your name",
"tu@email.com":"you@email.com",
"Nombre":"Name",
"Motivo":"Subject",
"Duda":"Question",
"Queja":"Complaint",
"Pedido":"Order",
"Otro":"Other",
"Mensaje":"Message",
"Valoración":"Rating",
"Cantidad":"Quantity",
"Sudadera":"Hoodie",
"Conjunto":"Full set",
"Prenda individual":"Individual item",
"Conjunto completo":"Full tracksuit set",
"ahorra":"save",
"MI CUENTA":"MY ACCOUNT",
"INICIAR SESIÓN":"LOG IN",
"CREAR CUENTA":"CREATE ACCOUNT",
"Contraseña":"Password",
"CERRAR SESIÓN":"LOG OUT",
"CONTINUAR AL PAGO":"CONTINUE TO CHECKOUT",
"ENVÍO Y DEVOLUCIONES: INFORMACIÓN PRÓXIMAMENTE · 5% DE DESCUENTO EN CONJUNTOS":"SHIPPING & RETURNS: MORE INFORMATION SOON · 5% OFF FULL SETS"
,"CONTACTO":"CONTACT",
"RESEÑAS":"REVIEWS",
"Opiniones de clientes":"Customer reviews",
"Deja tu reseña":"Leave a review",
"Comparte tu experiencia con LeTwelve y consulta las opiniones de la comunidad.":"Share your experience with LeTwelve and read the community's reviews.",
"Cuéntanos cómo podemos ayudarte...":"Tell us how we can help...",
"La comodidad de siempre.":"Everyday comfort.",
"Una identidad propia.":"A unique identity.",
"Sudadera + pantalón":"Hoodie + trousers",
"Prenda individual":"Individual item",
"Entra en cada producto para ver su descripción, elegir talla y añadirlo a la bolsa.":"Open each product to view its description, choose a size and add it to your bag.",
"Tu nombre":"Your name",
"tu@email.com":"you@email.com",
"Cuéntanos qué te ha parecido...":"Tell us what you think...",
"Selecciona una valoración":"Choose a rating",
"Valoración":"Rating",
"Tu opinión":"Your review",
"Acepto que mi reseña y nombre se publiquen en la web.":"I agree to have my review and name published on the website.",
"Conecta la base de datos para mostrar reseñas a todos los visitantes.":"Connect the database to display reviews to all visitors.",
"Necesita configuración de Supabase y un servicio de email. Ver el archivo de instrucciones.":"Supabase and an email service need to be configured. See the instructions file.",
"El primer envío requiere confirmar la dirección desde el correo de activación que enviará FormSubmit. Hasta completar esa confirmación, no se puede garantizar la recepción de mensajes.":"The first submission requires confirming the address through the activation email sent by FormSubmit. Messages cannot be guaranteed until this confirmation is complete.",
"¿Tienes una duda, una queja o necesitas ayuda con tu pedido? Escríbenos.":"Have a question, a complaint or need help with your order? Get in touch.",
"Envíos y devoluciones:":"Shipping and returns:",
"información pendiente de confirmar por LeTwelve.":"details to be confirmed by LeTwelve.",
"INFORMACIÓN LEGAL":"LEGAL INFORMATION",
"Privacidad":"Privacy",
"Términos":"Terms",
"Conviértelo en un conjunto":"Turn it into a set",
"Completa tu look con las dos prendas a juego":"Complete your look with the matching two-piece set",
"VER CONJUNTO ↗":"VIEW THE SET ↗"
};
const keys=Object.keys(common).sort((a,b)=>b.length-a.length);
const spanish={
"moda urbana":"Streetwear","Moda urbana":"Streetwear","MODA URBANA":"STREETWEAR",
"Shop All":"Tienda","SHOP ALL":"TIENDA","BAG (":"CARRITO (","YOUR BAG":"TU CARRITO","THE COLLECTION":"LA COLECCIÓN","THE BLOG":"EL BLOG","LETWELVE JOURNAL":"DIARIO LETWELVE","BLACK":"NEGRO","CAMO":"CAMUFLAJE","Black Tracksuit":"Conjunto negro","Camo Tracksuit":"Conjunto de camuflaje","TWO FOUNDERS. ONE VISION.":"DOS FUNDADORES. UNA VISIÓN.","BARCELONA · STREETWEAR":"BARCELONA · STREETWEAR","OWN YOUR":"OWN YOUR","IDENTITY.":"IDENTITY.","NOT JUST COMFORT. IT'S AN ATTITUDE.":"NOT JUST COMFORT. IT'S AN ATTITUDE.","DISCOVER SHOP":"DESCUBRIR TIENDA","WE ARE HERE TO HELP":"ESTAMOS AQUÍ PARA AYUDARTE","LETWELVE COMMUNITY":"COMUNIDAD LETWELVE","YOUR ACCOUNT":"TU CUENTA","LE TWELVE MEMBER":"MIEMBRO LETWELVE","WELCOME TO LETWELVE":"TE DAMOS LA BIENVENIDA A LETWELVE","GET 10% OFF":"OBTÉN UN 10% DE DESCUENTO","STYLE GUIDE":"GUÍA DE ESTILO","STREETWEAR":"STREETWEAR","HOW TO":"CÓMO HACERLO","CULTURE":"CULTURA","READ ARTICLE ↗":"LEER ARTÍCULO ↗","VIEW PRODUCT":"VER PRODUCTO","ADD TO BAG":"AÑADIR AL CARRITO","CONTINUE TO CHECKOUT":"CONTINUAR AL PAGO","SEND MESSAGE":"ENVIAR MENSAJE","SUBMIT REVIEW":"PUBLICAR RESEÑA","LOG IN":"INICIAR SESIÓN","CREATE ACCOUNT":"CREAR CUENTA","LOG OUT":"CERRAR SESIÓN","HOME":"INICIO","ABOUT US":"SOBRE NOSOTROS","CONTACT":"CONTACTO","REVIEWS":"RESEÑAS","MY ACCOUNT":"MI CUENTA","MI CUENTA":"MI CUENTA","YOUR BAG":"TU CARRITO","Tu carrito está vacío.":"Tu carrito está vacío.",
"YOUR BAG":"TU CARRITO","Shop All":"Tienda","SHOP ALL":"TIENDA","Black Tracksuit":"Conjunto negro","Camo Tracksuit":"Conjunto de camuflaje"
};
const originalText=new WeakMap(), originalAttrs=new WeakMap(), originalTitles=new WeakMap();
let applying=false;
function translateNode(node){
 if(!originalText.has(node))originalText.set(node,node.nodeValue);
 let value=originalText.get(node);
 const dict=lang==="es"?spanish:common;
 const keys=Object.keys(dict).sort((a,b)=>b.length-a.length);
 const trimmed=value.trim();
 if(dict[trimmed]) value=value.replace(trimmed,dict[trimmed]);
 else for(const k of keys){if(k.length>2&&!(lang==="es"&&k==="CONTACT"&&/CONTACTO/i.test(value))&&value.includes(k))value=value.split(k).join(dict[k]);}
 if(lang==="es")value=value.replace(/CONTACTOO?/gi,"CONTACTO");
 if(node.nodeValue!==value)node.nodeValue=value;
}
function translateAttributes(root){
 root.querySelectorAll("input,textarea,select,button,a").forEach(el=>{
  ["placeholder","aria-label","title","value"].forEach(attr=>{
   if(!el.hasAttribute(attr))return;
   let saved=originalAttrs.get(el);if(!saved){saved={};originalAttrs.set(el,saved);}
   if(!(attr in saved))saved[attr]=el.getAttribute(attr);
   const raw=saved[attr],dict=lang==="es"?spanish:common;
   el.setAttribute(attr,dict[raw]||raw);
  });
 });
}
function translateTree(root){
 const walker=document.createTreeWalker(root,NodeFilter.SHOW_TEXT);
 const nodes=[];while(walker.nextNode())nodes.push(walker.currentNode);
 nodes.forEach(translateNode);
 translateAttributes(root);
}
function apply(){
 if(applying)return;applying=true;
 document.documentElement.lang=lang;
 document.querySelectorAll("#langBtn").forEach(b=>b.textContent="ES / EN");
 document.querySelectorAll(".nav a").forEach(a=>{
  const href=(a.getAttribute("href")||"").replace(/^\.\.\//,"").split("?")[0];
  const names={"index.html":["Inicio","Home"],"sobre-nosotros.html":["Sobre nosotros","About us"],"shop.html":["Tienda","Shop All"],"contacto.html":["Contacto","Contact"],"blog/index.html":["Blog","Blog"],"resenas.html":["Reseñas","Reviews"]};
  const item=names[href];if(item)a.textContent=lang==="es"?item[0]:item[1];
 });
 document.querySelectorAll('a[href$="contacto.html"]').forEach(a=>{a.textContent=lang==="es"?"CONTACTO":"CONTACT";});
  if(/contacto\.html$/.test(location.pathname)){const heading=document.querySelector("h1.page-title");if(heading)heading.textContent=lang==="es"?"CONTACTO":"CONTACT";}
  document.querySelectorAll(".cart-link").forEach(b=>{
  const count=b.querySelector("#cartCount");b.textContent=lang==="es"?"CARRITO (":"BAG (";if(count){b.appendChild(count);b.append(")");}
 });
 translateTree(document.body);
 const add=document.querySelector("#detailAdd");if(add)add.textContent=lang==="es"?"AÑADIR AL CARRITO":"ADD TO BAG";
 const title=document.querySelector("title");if(title){if(!originalTitles.has(title))originalTitles.set(title,title.textContent);const raw=originalTitles.get(title);title.textContent=(lang==="es"?spanish:common)[raw]||raw;}
 applying=false;
}
document.addEventListener("click",e=>{
 if(e.target.closest("#langBtn")){lang=lang==="es"?"en":"es";localStorage.setItem(key,lang);apply();}
});
document.addEventListener("letwelve-product-loaded",apply);
new MutationObserver(records=>{
 if(applying)return;
 for(const record of records){
  record.addedNodes.forEach(node=>{if(node.nodeType===Node.TEXT_NODE)translateNode(node);else if(node.nodeType===Node.ELEMENT_NODE)translateTree(node);});
 }
}).observe(document.documentElement,{childList:true,subtree:true});
apply();
})();