const zonaResultado = document.getElementById('zonaResultadoEstructurada');

function ejercicioPalindromo(valor) {
    if (!valor || !valor.trim()) {
        zonaResultado.innerText = "Error: Entrada vacía.";
        return;
    }

    let textoLimpio = valor.toLowerCase()
                           .normalize("NFD")
                           .replace(/[\u0300-\u036f]/g, "")
                           .replace(/\s+/g, '');
    let textoInvertido = textoLimpio.split('').reverse().join('');

    if (textoLimpio === textoInvertido) {
        zonaResultado.innerText = `Resultado:\n"${valor}" SÍ es un palíndromo.`;
    } else {
        zonaResultado.innerText = `Resultado:\n"${valor}" NO es un palíndromo.`;
    }
}

function ejercicioNumeroMayor(valor) {
    if (!valor || !valor.trim()) {
        zonaResultado.innerText = "Error: No has ingresado datos numéricos.";
        return;
    }

    let numeros = valor.split(',')
                       .map(n => parseFloat(n.trim()))
                       .filter(n => !isNaN(n));

    if (numeros.length === 0) {
        zonaResultado.innerText = "Error: No se encontraron números válidos.";
        return;
    }

    let numeroMayor = Math.max(...numeros);
    zonaResultado.innerText = `Resultado:\nDe la lista [${numeros.join(', ')}], el número mayor es: ${numeroMayor}`;
}

function ejercicioMostrarVocales(valor) {
    if (!valor || !valor.trim()) {
        zonaResultado.innerText = "Error: Entrada vacía.";
        return;
    }
    let coincidencias = valor.match(/[aeiouáéíóúüAEIOUÁÉÍÓÚÜ]/g);

    if (coincidencias) {
        zonaResultado.innerText = `Vocales encontradas:\n${coincidencias.join(', ')}`;
    } else {
        zonaResultado.innerText = "Resultado:\nNo se encontraron vocales.";
    }
}

function ejercicioContarVocales(valor) {
    if (!valor || !valor.trim()) {
        zonaResultado.innerText = "Error: Entrada vacía.";
        return;
    }

    let textoMinusc = valor.toLowerCase();
    let contadores = { a: 0, e: 0, i: 0, o: 0, u: 0 };

    for (let letra of textoMinusc) {
        if (letra === 'a' || letra === 'á') contadores.a++;
        if (letra === 'e' || letra === 'é') contadores.e++;
        if (letra === 'i' || letra === 'í') contadores.i++;
        if (letra === 'o' || letra === 'ó') contadores.o++;
        if (letra === 'u' || letra === 'ú' || letra === 'ü') contadores.u++;
    }

    zonaResultado.innerText = `Frecuencias en "${valor}":\n` +
                              `A: ${contadores.a} | E: ${contadores.e} | I: ${contadores.i} | O: ${contadores.o} | U: ${contadores.u}`;
}

document.addEventListener("DOMContentLoaded", () => {
    const btnMostrar = document.getElementById("btnMostrar");
    const urlInput = document.getElementById("urlInput");
    
    if (btnMostrar) {
        btnMostrar.addEventListener("click", () => {
            const url = urlInput.value;
            if (!url) {
                alert("Por favor, introduce una URL para la petición AJAX.");
                return;
            }
            
            ejecutarPeticionAsincrona(url);
        });
    }
});

function ejecutarPeticionAsincrona(url) {
    const zonaEstados = document.getElementById("zonaEstados");
    const zonaCodigo = document.getElementById("zonaCodigo");
    const zonaCabeceras = document.getElementById("zonaCabeceras");
    const zonaContenidos = document.getElementById("zonaContenidos");

    if(zonaEstados) {
        zonaEstados.innerText = "Cargando...";
        zonaEstados.classList.add("active");
    }

    fetch(url)
        .then(response => {
            if(zonaCodigo) zonaCodigo.innerText = response.status;
            if(zonaEstados) zonaEstados.innerText = "Completada";
            
            // Mostrar cabeceras simuladas o reales
            let headersText = "";
            response.headers.forEach((value, key) => { headersText += `${key}: ${value}\n`; });
            if(zonaCabeceras) zonaCabeceras.innerText = headersText || "Contenido de cabeceras obtenido.";

            return response.text();
        })
        .then(data => {
            if(zonaContenidos) zonaContenidos.innerText = data.slice(0, 1000); // Muestra los primeros 1000 caracteres
        })
        .catch(err => {
            if(zonaEstados) zonaEstados.innerText = "Error";
            if(zonaCodigo) zonaCodigo.innerText = "ERR";
            if(zonaContenidos) zonaContenidos.innerText = "No se pudo conectar con el servidor: " + err.message;
        });
}