// Muestra texto dentro de un elemento (por id)
mostrarTexto=function(idComponente, mensaje) {
  const componente = document.getElementById(idComponente);
    componente.innerText = mensaje;
}

// Muestra HTML dentro de un elemento (por id)
function mostrarTextoHTML(idComponente, html) {
  const componente = document.getElementById(idComponente);
  if (componente) {
    componente.innerHTML = html;
  }
}

// Muestra texto dentro de un input o textarea
mostrarTextoEnCaja=function(idComponente, mensaje) {
  let componente = document.getElementById(idComponente);
    componente.value = mensaje;
}

// Recupera texto de input o textarea ----COMPLETADO
recuperarTexto=function(idComponente) {
  const componente = document.getElementById(idComponente);
  return componente.value;
}

// Recupera número entero de input, retorna NaN si no es válido
recuperarInt=function(idComponente) {
  const texto = recuperarTexto(idComponente);
  return parseInt(texto);
}

// Recupera número flotante de input, retorna NaN si no es válido
recuperarFloat=function(idComponente) {
  const texto = recuperarTexto(idComponente);
  return parseFloat(texto);
}

// Recupera texto desde un div o span (textContent)
function recuperarTextoDiv(idComponente) {
  const componente = document.getElementById(idComponente);
  return componente ? componente.textContent : "";
}

// Muestra un elemento (display block)
function mostrarComponente(idComponente) {
  const componente = document.getElementById(idComponente);
  if (componente) {
    componente.style.display = "block";
  }
}

// Oculta un elemento (display none)
function ocultarComponente(idComponente) {
  const componente = document.getElementById(idComponente);
  if (componente) {
    componente.style.display = "none";
  }
}

// Deshabilita un input o botón
function deshabilitarComponente(idComponente) {
  const componente = document.getElementById(idComponente);
  if (componente) {
    componente.disabled = true;
  }
}

// Habilita un input o botón
function habilitarComponente(idComponente) {
  const componente = document.getElementById(idComponente);
  if (componente) {
    componente.disabled = false;
  }
}

// Verifica si un carácter es mayúscula (A-Z)
esMayuscula=function(caracter) {
  const codigo = caracter.charCodeAt(0);
  if (codigo >= 65 && codigo <= 90){
    return true
  }else{
    return false
  }
  
}
esMinuscula=function(caracter){
  let codigo=caracter.charCodeAt(0);
  if(codigo>=97 && codigo<=122){
      return true
  }else{
      return false
  }
}

// Verifica si toda una palabra está en mayúsculas
sonMayusculas=function(palabra) {
  for (let i = 0; i < palabra.length; i++) {
    if (!esMayuscula(palabra[i])) {
      return false;
    }
  }
  return true;
}

esDigito=function(caracter){
  let codigo=caracter.charCodeAt(0);
  if(codigo>=48 && codigo<=57){
      return true
  }else{
      return false
  }
}