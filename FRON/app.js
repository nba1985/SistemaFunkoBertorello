const API_URL = "http://localhost:3000/api/funkos";

const formulario = document.querySelector("#formFunko");
const nombre = document.querySelector("#nombre");
const tipo = document.querySelector("#tipo");
const numero = document.querySelector("#numero");
const disponible = document.querySelector("#disponible");
const listado = document.querySelector("#listadoFunkos");
const mensaje = document.querySelector("#mensaje");

const btnCargar = document.querySelector("#btnCargar");
const btnTodos = document.querySelector("#btnTodos");
const btnDisponibles = document.querySelector("#btnDisponibles");
const btnNoDisponibles = document.querySelector("#btnNoDisponibles");

let funkosActuales = [];

async function cargarFunkos() {
    try {
        const respuesta = await fetch(API_URL);

        if (!respuesta.ok) {
            throw new Error("Error al obtener funkos");
        }

        const funkos = await respuesta.json();
        funkosActuales = funkos;
        mostrarFunkos(funkosActuales);

    } catch (error) {
        mensaje.textContent = "No se pudo conectar con la API.";
        mensaje.className = "error";
        console.error(error);
    }
}

function mostrarFunkos(funkos) {
    listado.innerHTML = "";

    if (funkos.length === 0) {
        listado.innerHTML = `<p class="sin-resultados">No hay Funkos para mostrar.</p>`;
        return;
    }

    funkos.forEach(funko => {
        const textoDisponible = funko.disponible ? "Disponible" : "No disponible";
        const claseDisponible = funko.disponible ? "disponible" : "no-disponible";

        listado.innerHTML += `
            <div class="tarjeta">
                <h3>${funko.nombre}</h3>
                <p><strong>Tipo:</strong> ${funko.tipo}</p>
                <p><strong>Número:</strong> ${funko.numero}</p>
                <p class="${claseDisponible}">${textoDisponible}</p>
                <button class="eliminar" onclick="eliminarFunko(${funko.id})">
                    Eliminar
                </button>
            </div>
        `;
    });
}

function mostrarTodos() {
    mostrarFunkos(funkosActuales);
    mensaje.textContent = "Mostrando todos los Funkos.";
    mensaje.className = "ok";
}

function mostrarDisponibles() {
    const disponibles = funkosActuales.filter(funko => funko.disponible);
    mostrarFunkos(disponibles);
    mensaje.textContent = "Mostrando Funkos disponibles.";
    mensaje.className = "ok";
}

function mostrarNoDisponibles() {
    const noDisponibles = funkosActuales.filter(funko => !funko.disponible);
    mostrarFunkos(noDisponibles);
    mensaje.textContent = "Mostrando Funkos no disponibles.";
    mensaje.className = "ok";
}

async function guardarFunko(evento) {
    evento.preventDefault();

    const nuevoFunko = {
        nombre: nombre.value.trim(),
        tipo: tipo.value,
        numero: numero.value.trim(),
        disponible: disponible.value === "true"
    };

    if (
        nuevoFunko.nombre === "" ||
        nuevoFunko.tipo === "" ||
        nuevoFunko.numero === ""
    ) {
        mensaje.textContent = "Debe completar todos los datos correctamente.";
        mensaje.className = "error";
        return;
    }

    try {
        const respuesta = await fetch(API_URL, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(nuevoFunko)
        });

        if (!respuesta.ok) {
            throw new Error("Error al guardar");
        }

        mensaje.textContent = "Funko guardado correctamente.";
        mensaje.className = "ok";
        formulario.reset();
        cargarFunkos();

    } catch (error) {
        mensaje.textContent = "Error al guardar el Funko.";
        mensaje.className = "error";
        console.error(error);
    }
}

async function eliminarFunko(id) {
    try {
        const respuesta = await fetch(`${API_URL}/${id}`, {
            method: "DELETE"
        });

        if (!respuesta.ok) {
            throw new Error("Error al eliminar");
        }

        mensaje.textContent = "Funko eliminado correctamente.";
        mensaje.className = "ok";
        cargarFunkos();

    } catch (error) {
        mensaje.textContent = "Error al eliminar el Funko.";
        mensaje.className = "error";
        console.error(error);
    }
}

formulario.addEventListener("submit", guardarFunko);
btnCargar.addEventListener("click", cargarFunkos);
btnTodos.addEventListener("click", mostrarTodos);
btnDisponibles.addEventListener("click", mostrarDisponibles);
btnNoDisponibles.addEventListener("click", mostrarNoDisponibles);

cargarFunkos();