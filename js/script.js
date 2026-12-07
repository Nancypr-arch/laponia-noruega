// =====================================
// ESPERAR A QUE CARGUE LA PÁGINA
// =====================================

document.addEventListener("DOMContentLoaded", function () {

    // =====================================
    // EFECTO HOVER EN TARJETAS
    // =====================================

    const tarjetas =
    document.querySelectorAll('.card, .tarjeta-cultura');

    tarjetas.forEach(tarjeta => {

        tarjeta.addEventListener('mouseover', function(){

            tarjeta.style.transition = '0.3s ease';
            tarjeta.style.transform = 'scale(1.1)';
            tarjeta.style.boxShadow =
            '0 10px 25px rgba(0,0,0,0.25)';

        });

        tarjeta.addEventListener('mouseout', function(){

            tarjeta.style.transform = 'scale(1)';
            tarjeta.style.boxShadow = 'none';

        });

    });

    // =====================================
    // MENSAJE DE BIENVENIDA
    // =====================================

const mensajeBienvenida =
document.getElementById("mensajeBienvenida");

const selectorIdioma =
document.getElementById("idioma");

if(mensajeBienvenida && selectorIdioma){

    function actualizarMensaje(){

        const hora = new Date().getHours();

        const idioma = selectorIdioma.value;

        if(idioma === "es"){

            if(hora < 12){

                mensajeBienvenida.textContent =
                "☀️ Buenos días. Bienvenido a Laponia Noruega";

            }else if(hora < 18){

                mensajeBienvenida.textContent =
                "❄️ Buenas tardes. Descubre la magia de Laponia Noruega";

            }else{

                mensajeBienvenida.textContent =
                "🌙 Buenas noches. Explora las auroras boreales de Laponia Noruega";

            }

        }else{

            if(hora < 12){

                mensajeBienvenida.textContent =
                "☀️ Good morning. Welcome to Lapland Norway";

            }else if(hora < 18){

                mensajeBienvenida.textContent =
                "❄️ Good afternoon. Discover the magic of Lapland Norway";

            }else{

                mensajeBienvenida.textContent =
                "🌙 Good evening. Explore the northern lights of Lapland Norway";

            }

        }

    }

    actualizarMensaje();

    selectorIdioma.addEventListener("change", actualizarMensaje);

}
    // =====================================
    // SLIDER DE IMÁGENES
    // =====================================

    const slider =
    document.getElementById("slider");

    if(slider){

        const imagenes = [

            "../imagenes/auroras_experiencias.png",

            "../imagenes/paseoconhuskies_experiencias.png",

            "../imagenes/paseocontrineo_experiencias.png",

            "../imagenes/navidadartica_experiencias.png",

            "../imagenes/culturasamicomunidad.png"

        ];

        let indice = 0;

        setInterval(function(){

            indice++;

            if(indice >= imagenes.length){

                indice = 0;

            }

            slider.src = imagenes[indice];

        }, 3000);

    }

});


// =====================================
// FORMULARIO DE CONTACTO
// =====================================

const formulario =
document.getElementById("formulario-contacto");

const mensaje =
document.getElementById("mensaje-enviado");

if(formulario){

    formulario.addEventListener("submit", function(event){

        event.preventDefault();

        mensaje.textContent =
        "✅ Gracias por contactarnos. Hemos recibido tu consulta.";

    });

}
