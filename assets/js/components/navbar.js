function setNavbarUser(u) { userName.textContent = u.name || u.email; }
function initNavbar() {
  logout.onclick = logout_;
  menuBtn.onclick = () => sidebar.classList.toggle("show");
}
