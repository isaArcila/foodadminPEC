// Roles: solo consulta; se usan en el formulario de usuarios. Devuelve [[valor, texto], ...]
async function loadRoles() {
  const r = await roleService.list();
  return (r.data || []).map(o => typeof o === "string" ? [o, o] : [o._id || o.name, o.name]);
}
