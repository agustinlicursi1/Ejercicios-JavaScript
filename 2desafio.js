/*1. Pregunta al usuario qué día de la semana es. Si la respuesta es "Sábado"
    o "Domingo", muestra "¡Buen fin de semana!". De lo contrario, muestra "¡Buena semana!".*/
    
    let dia = prompt('¿Qué día de la semana es?');
    console.log(`El usuario dijo que hoy es ${dia}`);

    if (dia == 'Sábado')
    {
        alert('¡Buen fin de semana!');
    }
    else if (dia == 'Domingo')
    {
        alert('¡Buen fin de semana!');
    }
    else
    {
        alert('¡Buena semana!');
    }

/*2. Verifica si un número ingresado por el usuario es positivo o negativo.
Muestra una alerta informativa*/

    let numero = prompt('Por favor, ingrese un número');
    console.log(`El usuario ingresó el número ${numero}`);

    if (numero < 0)
    {
        alert("El número " + numero + " es negativo");
    }
    else if (numero > 0)
    {
        alert("El número " + numero + " es positivo");
    }
    else
    {
        alert("El número ingresado es 0");
    }

/*3. Crea un sistema de puntuación para un juego. Si la puntuación es mayor o
igual a 100, muestra "¡Felicidades, has ganado!". En caso contrario, muestra
"Intentalo nuevamente para ganar".*/

    let puntaje = prompt("Ingresa el puntaje obtenido");
    console.log(`El usuario ha colocado que obtuvo ${puntaje} puntos`);

    if (puntaje >= 100)
    {
        alert("¡Felicidades, has ganado!");
    }
    else
    {
        alert("Intentalo nuevamente para ganar");
    }

/*4. Crea un mensaje que informe al usuario sobre el saldo de su cuenta,
utilizando un template string para incluir el valor del saldo*/

    let saldo = 25000;
    let nombrePersona = prompt("Ingrese su nombre por favor:");
    console.log(`El nombre del usuario es ${nombrePersona}`);

    alert(`Hola, ${nombrePersona}. Tu saldo actual es de ${saldo}`);

/*5. Pide al usuario que ingrese su nombre mediante un prompt. Luego, muestra
una alerta de bienvenida usando ese nombre*/

let nombreUsuario2 = prompt("Buenas tardes, ingresa tu nombre por favor:");
console.log(`El usuario ingresó el nombre: ${nombreUsuario2}`);

alert(`¡Bienvenido ${nombreUsuario2}!`);