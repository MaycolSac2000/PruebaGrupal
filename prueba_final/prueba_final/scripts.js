// Lista base de productos
let productos = [
  {
    nombre: "Camisa",
    descripcion: "Camisa blanca de algodón",
    categoria: "Ropa",
    precio: 25.99,
    stock: 50,
  },
  {
    nombre: "Pantalón",
    descripcion: "Pantalón azul jeans",
    categoria: "Ropa",
    precio: 40.0,
    stock: 30,
  },
  {
    nombre: "Zapatos",
    descripcion: "Zapatos deportivos",
    categoria: "Calzado",
    precio: 60.5,
    stock: 20,
  },
];

// Lista base de categorías
const categorias = [
  { nombre: "Ropa", descripcion: "Prendas de vestir" },
  { nombre: "Calzado", descripcion: "Zapatos, sandalias y más" },
];

const carrito = [
  { nombre: "Camisa", cantidad: 2, precio: 25.99 },
  { nombre: "Zapatos", cantidad: 1, precio: 60.5 },
];

const ventas = [
  {
    cliente: {
      nombre: "Juan Pérez",
      email: "juan.perez@example.com",
      telefono: "0991234567",
      direccion: "Av. Siempre Viva 123",
    },
    total: 112.48,
  },
  {
    cliente: {
      nombre: "María López",
      email: "maria.lopez@example.com",
      telefono: "0987654321",
      direccion: "Calle Falsa 456",
    },
    total: 40.0,
  },
];
// Función: agregar o actualizar producto
agregarProducto=function() {
  
      //- Obtener datos del producto desde inputs
      let nombre=recuperarTexto("nombreProducto");
      let descripcion=recuperarTexto("descripcionProducto");
      let categoria=recuperarTexto("categoriaProducto");
      let precio=recuperarFloat("precioProducto");
      let stock=recuperarInt("stockProducto");

     //- Validar que todos los campos sean correctos
     // VALIDACION NOMBRE 
      let validacionNombre=true;
      let espacios=0;
      for(let i=0; i<nombre.length;i++){
        if(nombre.charCodeAt(i)==32){
          espacios++;
        }
        if(esDigito(nombre.charAt(i)) || esMinuscula(nombre.charAt(i)) ){
          validacionNombre=true;
        }else{
          validacionNombre=false;
          console.log("ingrese solo letras");
          mostrarTexto("lblNombre","ingrese solo letras");
        }
      }
      if(esMinuscula(nombre.charAt(0))){
        validacionNombre=false;
        console.log("la primera letra es mayuscula");
        mostrarTexto("lblNombre","la primera letra es mayuscula");
      }
      if(nombre.length==espacios){
        console.log("EL NOMBRE NO PUEDE QUEDAR VACIO");
        mostrarTexto("lblNombre","EL NOMBRE NO PUEDE QUEDAR VACIO");
        validacionNombre=false
      }
      
      // VALIDACION DESCRIPCION
      let validacionDescripcion=true;
      if(descripcion.length!=0){
      for(let i=0; i<descripcion.length;i++)
      {
        if(esDigito(descripcion.charAt(i)) || esMayuscula(descripcion.charAt(i)) || esMinuscula(descripcion.charAt(i)) || descripcion.charAt(i)==32 ){
          validacionDescripcion=true
          mostrarTexto("lbldescripcion","");
        }else{
          validacionDescripcion=false;
          console.log("La DESCRPCION ES OBLIGATORIA Y DEBE SER VALIDA");
          mostrarTexto("lbldescripcion","La DESCRPCION ES OBLIGATORIA Y DEBE SER VALIDA");
        }
      }
     }else{
      console.log("La DESCRPCION ES OBLIGATORIA Y DEBE SER VALIDA");
      mostrarTexto("lbldescripcion","La DESCRPCION ES OBLIGATORIA Y DEBE SER VALIDA");
      validacionDescripcion=false;
     }

     // VALIDACION CATEGORIA
     let validacionCategoria=true;
     if(categoria.length!=0 & esMinuscula(categoria.charAt(0))){
     for(let i=0; i<categoria.length;i++)
     {
       if(esMinuscula(categoria.charAt(i)) || esMayuscula(categoria.charAt(i)) || categoria.charAt(i)==32 ){
        validacionCategoria=true
        mostrarTexto("lblCategoria","");
       }else{
        validacionCategoria=false;
         console.log("La DESCRPCION ES OBLIGATORIA Y DEBE SER VALIDA");
         mostrarTexto("lblCategoria","La DESCRPCION ES OBLIGATORIA Y DEBE SER VALIDA");
       }
     }
    }else{
     console.log("La DESCRPCION ES OBLIGATORIA Y DEBE SER VALIDA");
     mostrarTexto("lblCategoria","La DESCRPCION ES OBLIGATORIA Y DEBE SER VALIDA");
     validacionCategoria=false;
    }

      // VALIDACION PRECIO
      let validacionPrecio=true
      if (isNaN(precio)|| precio<0 ){
        console.log("ingrese un numero mayor o igual a cero");
        mostrarTexto("lblPrecio","ingrese un numero mayor o igual a cero");
        validacionPrecio=false
      }else{
        mostrarTexto("lblPrecio","");
        validacionPrecio=false
      }

      // VALIDACION STOCK
      let validacionstock=true;
      if (isNaN(stock)|| stock<0 ){
        console.log("ingrese un numero mayor o igual a cero");
        mostrarTexto("lblProducto","ingrese un numero mayor o igual a cero");
        validacionstock=false
      }else{
        mostrarTexto("lblProducto","");
      }
      
      if(validacionDescripcion==true & validacionCategoria==true & validacionPrecio==true & validacionstock==true & validacionNombre==true ){
        
        let objeto;
        let nuevoProducto={};
        let stockT=0;
        let valoRinventario=0;

        nuevoProducto.nombre=nombre;
        nuevoProducto.descripcion=descripcion;
        nuevoProducto.categoria=categoria;
        nuevoProducto.precio=precio;
        nuevoProducto.stock=stock;



        for(let i=0;i<productos.length;i++){
          objeto=productos[i];
          if(nuevoProducto.nombre==objeto.nombre){
            nuevoProducto.descripcion=descripcion;
          nuevoProducto.categoria=categoria;
          nuevoProducto.precio=precio;
         nuevoProducto.stock=stock;
         mostrarProductos();
         mostrarTextoEnCaja("nombreProducto","");
         mostrarTextoEnCaja("descripcionProducto","");
         mostrarTextoEnCaja("categoriaProducto","");
         mostrarTextoEnCaja("precioProducto","");
         mostrarTextoEnCaja("stockProducto","");
         mostrarTexto("lblNombre","");
         mostrarTexto("lbldescripcion","");
         mostrarTexto("lblCategoria","");
         mostrarTexto("lblPrecio","");
         mostrarTexto("lblProducto","");

         break;
          }else{
            productos.push(nuevoProducto);
            mostrarProductos();
            mostrarTextoEnCaja("nombreProducto","");
            mostrarTextoEnCaja("descripcionProducto","");
            mostrarTextoEnCaja("categoriaProducto","");
            mostrarTextoEnCaja("precioProducto","");
            mostrarTextoEnCaja("stockProducto","");
            mostrarTexto("lblNombre","");
            mostrarTexto("lbldescripcion","");
            mostrarTexto("lblCategoria","");
            mostrarTexto("lblPrecio","");
            mostrarTexto("lblProducto","");

            break;
          }
        }

        let objeto1;
        for(let l=0;l<productos.length;l++){
          objeto1=productos[i];
          stockT+=objeto1.stock;
          valoRinventario+=objeto.precio*objeto.stock;
        }
        mostrarTexto("totalProductos",productos.length);
        mostrarTexto("stockTotal",stockT);
        mostrarTexto("valorInventario", valoRinventario);
      }
      //- Si el producto existe (por nombre), actualizar datos
      //

   
      //- Si no existe, agregar producto a la lista

      //- Limpiar campos y actualizar la tabla y estadísticas
     }


// Función: mostrar productos en la tabla
mostrarProductos=function() {

  let tabla="<table><tr><th> NOMBRE </th><th> DESCRIPCION </th><th> CATEGORIA </th><th> PRECIO </th><th>STOCK</th></th><th>PRECIO IVA</th></tr>";
  let objetoRol={};
  let cmpTabla=document.getElementById("tablaProductos");
  for(let i=0; i<productos.length;i++){
      objetoRol=productos[i];
      tabla+="<tr>"+
      "<td>"+objetoRol.nombre+
      "</td><td>"+objetoRol.descripcion+
      "</td><td>"+objetoRol.categoria+
      "</td><td>"+objetoRol.precio+
      "</td><td>"+objetoRol.stock+
      "</td><td>"+(objetoRol.precio*1.12).toFixed(2)+
      "</td></tr>"
  }
  tabla+="</table>";//"tablaResumen"
  cmpTabla.innerHTML=tabla;
  /*
      - Limpiar contenido actual de la tabla

      - Recorrer lista de productos
      - Crear filas dinámicas con los datos y botón para eliminar
    */
}

// Función: eliminar producto por índice
eliminarProducto=function() {
        let nombre=recuperarTexto("eliminarProducto");
        let espacios=0;
        let stock=0;
        let valoRinventario=0;
        let validacion=true;
        for(let i=0; i<nombre.length;i++){
          if(nombre.charCodeAt(i)==32){
            espacios++;
      
          }}
        if(nombre.length==0 || nombre.length==espacios ){
          mostrarTexto("lblEliminar","DEBE INGRESAR SOLO LETRAS");
        }else{
          
        for(let i=0;i<productos.length;i++){
          objeto=productos[i];
          stock+=objeto.stock;
          valoRinventario+=objeto.precio*objeto.stock;
          if(nombre==objeto.nombre){
            productos.splice(i, 1);
            mostrarProductos();
            validacion=false;
            // falta actualizar estadisticas
           
            break;
          }}
        if(validacion==true){
          mostrarTexto("lblEliminar","NO SE ENCONTRO PRODUCTO CON ESE NOMBRE");
        }
        }
         
        mostrarTexto("totalProductos",productos.length);
        mostrarTexto("stockTotal",stock);
        mostrarTexto("valorInventario", valoRinventario);
        //"stockTotal"

/*
// Función para eliminar un producto en la posición dada del array
function eliminarProducto(index) {
  // El método splice modifica el array original eliminando elementos
  // El primer parámetro 'index' indica la posición donde empezar a eliminar
  // El segundo parámetro '1' indica que se elimina un solo elemento
  productos.splice(index, 1);
}
*/

  /*
      - Confirmar acción con el usuario
      - Remover producto de la lista productos
      - Actualizar tabla y estadísticas
    */
}

// Función: actualizar estadísticas de productos
function actualizarEstadisticasProductos() {
  /*
      - Calcular y mostrar total productos, stock total y valor inventario
    */
}

// Función: limpiar campos de producto
function limpiarCamposProducto() {
  /*
      - Limpiar inputs de producto para nueva entrada
    */
}

// Función: agregar categoría
function agregarCategoria() {
  /*
      - Obtener datos desde inputs
      - Validar campos obligatorios y evitar duplicados
      - Agregar categoría a la lista
      - Limpiar campos y actualizar lista de categorías
    */
}

// Función: mostrar categorías
function mostrarCategorias() {
  /*
      - Limpiar lista actual
      - Recorrer categorías y mostrar en lista HTML
      - Agregar botón para eliminar categoría
    */
}

// Función: eliminar categoría
function eliminarCategoria(index) {
  /*
      - Confirmar con el usuario
      - Eliminar categoría de la lista
      - Actualizar lista en pantalla
    */
}

// Función: mostrar productos disponibles para añadir al carrito
function mostrarProductosDisponibles() {
  /*
      - Mostrar lista de productos con botón para añadir al carrito
    */
}

// Función: añadir producto al carrito
function agregarAlCarrito(nombreProducto) {
  /*
      - Validar cantidad y stock disponible
      - Añadir producto o aumentar cantidad en carrito
      - Actualizar resumen y total del carrito
    */
}

// Función: mostrar resumen del carrito
function mostrarCarrito() {
  /*
      - Mostrar tabla con productos en carrito, cantidades y subtotal
      - Mostrar total general
    */
}

// Función: editar cantidad de producto en carrito
function editarCantidadCarrito(index) {
  /*
      - Validar nueva cantidad contra stock
      - Actualizar cantidad en carrito
      - Actualizar tabla y total
    */
}

// Función: eliminar producto del carrito
function eliminarDelCarrito(index) {
  /*
      - Eliminar producto del carrito
      - Actualizar tabla y total
    */
}

// Función: guardar datos cliente
function guardarDatosCliente() {
  /*
      - Obtener y validar campos del cliente (nombre, email, teléfono, dirección)
      - Guardar datos para la compra
    */
}

// Función: finalizar compra
function finalizarCompra() {
  /*
      - Validar carrito y datos cliente completos
      - Crear registro de venta con productos, cliente, total y fecha
      - Actualizar stock de productos vendidos
      - Vaciar carrito
      - Actualizar tablas y estadísticas
      - Mostrar mensaje éxito y limpiar formulario cliente
    */
}

// Función: mostrar resumen de ventas
function mostrarVentas() {
  /*
      - Mostrar tabla con ventas registradas
      - Calcular y mostrar totales globales y producto más vendido
    */
}

// Función: calcular producto más vendido
function calcularProductoMasVendido() {
  /*
      - Contar cantidades vendidas de cada producto en todas las ventas
      - Retornar nombre de producto con mayor cantidad vendida
    */
}
