MODULES.products = {
  title: "Productos", svc: productService, cols: ["image", "name", "price", "country", "category", "available"],
  fields: [["name", "Nombre", "text", 1], ["price", "Precio", "number", 1], ["country", "País", sel("countries"), 1], ["category", "Categoría", sel("categories"), 1],
  ["description", "Descripción", "text"], ["image", "Imagen (URL)", "text"], ["available", "Disponible", "checkbox"]]
};
