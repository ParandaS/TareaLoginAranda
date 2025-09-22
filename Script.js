function mostrar(id) {
  document.querySelectorAll('.pantalla').forEach(sec =>
    sec.classList.add('oculto')
  );
  document.getElementById(id).classList.remove('oculto');
}