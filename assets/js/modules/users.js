MODULES.users = {
  title: "Usuarios", svc: userService, cols: ["name", "email", "phone", "role"],
  fields: [["name", "Nombre", "text", 1], ["email", "Correo", "email", 1], ["password", "Contraseña", "password", 0], ["phone", "Teléfono", "text"], ["role", "Rol", sel("roles")]]
};
