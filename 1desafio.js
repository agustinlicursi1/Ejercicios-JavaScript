    // 1 - Alerta de bienvenida
    alert("¡Bienvenida y bienvenido a nuestro sitio web!");

    // 2 - Variable nombre
    let nombre = "Lua";

    // 3 - Variable edad
    let edad = 25;

    // 4 - Variable numeroDeVentas
    let numeroDeVentas = 50;

    // 5 - Variable saldoDisponible
    let saldoDisponible = 1000;

    // 6 - Alerta de error
    alert("¡Error! Completa todos los campos");

    // 7 - Variable mensajeDeError + alerta
    let mensajeDeError = "¡Error! Completa todos los campos";
    alert(mensajeDeError);

    // 8 - Prompt para pedir nombre
    nombre = prompt("¿Cuál es tu nombre?");

    // 9 - Prompt para pedir edad
    edad = prompt("¿Cuál es tu edad?");

    // 10 - Verificar si puede obtener licencia
    if (edad >= 18) {
      alert("¡Puedes obtener tu licencia de conducir!");
    }