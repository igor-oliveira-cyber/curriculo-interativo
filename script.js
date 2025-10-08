function mostrarDetalhes(id) {
  const detalhes = document.getElementById(id);
  if (detalhes.style.display === "none") {
    detalhes.style.display = "block";
  } else {
    detalhes.style.display = "none";
  }
}
