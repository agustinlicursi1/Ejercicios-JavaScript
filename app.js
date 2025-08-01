//Variables
let numeroSecreto = 8;
let numeroUsuario = prompt('Dame un número entre 1 y 10, por favor: ');
console.log(numeroUsuario);

//Este código realiza la comparación entre números
if (numeroUsuario == numeroSecreto)
{
    //Si es verdadera la condición, ocurre esto
    alert(`¡Acertaste! El número secreto es: ${numeroUsuario}`);
    //Con comilla invertida se puede colocar variables en los pop-ups
}
else
{
    //Si la condición es falsa, ocurre esto
    alert('No acertaste el número');
}