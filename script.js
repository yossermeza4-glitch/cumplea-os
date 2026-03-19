const pastel = document.getElementById("pastel");
const velas = document.getElementById("velas");
const modal = document.getElementById("modalDeseo");

// Apagar velas
pastel.addEventListener("mouseover", () => {
    document.querySelectorAll(".numero").forEach(n => {
        n.style.opacity = "0.3";
    });

    modal.style.display = "block";

    // 🔥 ESTA LÍNEA ES LA IMPORTANTE
    document.getElementById("musica").play();
});


// Enviar deseo
function enviarDeseo() {
    let deseo = document.getElementById("deseoInput").value;
    alert("✨ Tu deseo fue pedido 💖");
    modal.style.display = "none";
}

// Regalo con efecto typing
function abrirRegalo() {
    let texto = "💖 Feliz cumpleaños mi amor, un dia como hoy hace 22 años llegate a este mundo con muchos propositos, que deseo que cumplas con cada uno de ellos. Este dia es demaciado especial para ti pero dejame decirte que lo es aun mas para mi ya que ahora tengo el privilegio de tener a una mujer tan linda y hermosa como tu gracias por existir y gracias por llegar a mi vida eres lo mas bello del universo simplemente una obra perfecta de Dios. Te deseo lo mejor de esta vida que Dios te bendiga siempre y que te cuide tambien que te ayude en tus planes y lo que nadie pueda ver con amor y cariño feliz cumpleaños amor nunca dejes de creer en ti espero que siempre me permitas estar en tu dia tan especial y poder agradecer a Dios por traerte a este mundo y darme la oportunidad de coicidir y acompañarte en todos tus dias, tambien quiero que sepas que no importa cunatos años tengas y sigas cumpliendo para mi siempre seras mi niña tierna y hermosa, eso nunca cambiara. Eres lo mejor que me ha pasado en la vida TE AMO MY LOVE💖";
    let i = 0;
    let contenedor = document.getElementById("mensajeRegalo");
    contenedor.innerHTML = "";

    let intervalo = setInterval(() => {
        contenedor.innerHTML += texto[i];
        i++;
        if (i >= texto.length) clearInterval(intervalo);
    }, 50);
}

const canvas = document.getElementById("canvas");
const ctx = canvas.getContext("2d");

canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

let particles = [];

function crearExplosion() {
    let x = Math.random() * canvas.width;
    let y = Math.random() * canvas.height / 2;

    for (let i = 0; i < 50; i++) {
        particles.push({
            x: x,
            y: y,
            dx: (Math.random() - 0.5) * 6,
            dy: (Math.random() - 0.5) * 6,
            size: Math.random() * 4
        });
    }
}

// Crear fuegos cada segundo
setInterval(crearExplosion, 1000);

function animar() {
    ctx.fillStyle = "rgba(0,0,0,0.2)";
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    particles.forEach((p, i) => {
        p.x += p.dx;
        p.y += p.dy;

       ctx.fillStyle = Math.random() > 0.5 ? "pink" : "red" ;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fill();
    });

    requestAnimationFrame(animar);
}

animar();