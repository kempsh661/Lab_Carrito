const botonesAgregar = document.querySelectorAll(".btn-agregar");
const listaCarrito = document.querySelector("#lista-carrito");
let cantidadItems = 0;
const badge = document.querySelector("#badge");
function updateBadge() {
  badge.textContent = cantidadItems;
}
botonesAgregar.forEach((boton) => {
  boton.addEventListener("click", () => {
    const nombre = boton.dataset.nombre;
    const precio = boton.dataset.precio;

    agregarAlCarrito(nombre, precio);
  });
});

function agregarAlCarrito(nombre, precio) {
  const li = document.createElement("li");

  li.innerHTML = `
        ${nombre} - $${precio}
        <button class="btn-eliminar">
            ✕
        </button>
    `;
  listaCarrito.appendChild(li);
  cantidadItems++;
  updateBadge();
  const btnEliminar = li.querySelector("btn-eliminar");
  btnEliminar.addEventListener("click", () => {
    li.remove();
  });
}
