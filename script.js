console.log("JavaScript cargado correctamente");

// Arreglo donde guardamos los gastos
let gastos = [];

// Seleccionamos el botón Guardar
const boton = document.querySelector("button");

// Evento al presionar el botón
boton.addEventListener("click", function() {

    // Tomar valores de los inputs
    const monto = document.getElementById("monto").value;
    const categoria = document.getElementById("categoria").value;
    const fecha = document.getElementById("fecha").value;

    // Validación simple
    if (monto === "" || categoria === "" || fecha === "") {
        alert("Por favor completa todos los campos.");
        return;
    }

    // Crear objeto gasto
    const gasto = {
        monto: monto,
        categoria: categoria,
        fecha: fecha
    };

    // Guardar en el arreglo
    gastos.push(gasto);

    // Limpiar inputs
    document.getElementById("monto").value = "";
    document.getElementById("categoria").value = "";
    document.getElementById("fecha").value = "";

    // Mostrar en consola (opcional)
    console.log("Gasto agregado:", gasto);

    // Actualizar la tabla en pantalla
    mostrarGastos();
});

// Función que actualiza la tabla
function mostrarGastos() {
    const cuerpoTabla = document.getElementById("cuerpoTabla");

    // Limpiar la tabla
    cuerpoTabla.innerHTML = "";

    // Recorrer los gastos y crear filas
    gastos.forEach(gasto => {
        const fila = document.createElement("tr");

        fila.innerHTML = `
            <td>${gasto.monto}</td>
            <td>${gasto.categoria}</td>
            <td>${gasto.fecha}</td>
        `;

        cuerpoTabla.appendChild(fila);
    });
}
