function highlightSidebar(k) {
  document.querySelectorAll("#sidebar a").forEach(a => a.classList.toggle("active", a.hash === "#" + k));
  sidebar.classList.remove("show"); // cierra el menú en celular
}
