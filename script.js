function abrirPresente() {
    document.getElementById('modalPresente').style.display = 'flex';
}

function fecharModal() {
    document.getElementById('modalPresente').style.display = 'none';
}

function confirmarPresenca() {
    const mensagem = encodeURIComponent(
        "Agradeço de coração o convite para comemorar os seus 15 anos Marianne. Fiquei muito feliz em ser lembrado(a) nesse momento tão especial. "
    );

    window.open(
        "https://wa.me/5599984817417?text=" + mensagem,
        "_blank"
    );
}


function abrirMapa() {
    // 🔴 COLE AQUI O LINK DO GOOGLE MAPS
    const linkMapa = "https://www.google.com/maps/place/Macanudo+Lanche+e+Bar/@-6.9663963,-46.1720897,17.75z/data=!4m6!3m5!1s0x92d420dfdbceac29:0x2c6fccb57bae7082!8m2!3d-6.9659448!4d-46.172204!16s%2Fg%2F11fx7sr71k?entry=ttu&g_ep=EgoyMDI2MDEyNi4wIKXMDSoKLDEwMDc5MjA2N0gBUAM%3D";
    window.open(linkMapa, "_blank");
}
