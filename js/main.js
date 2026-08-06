const claveCorrecta = "1234";

let contraseñaUsuario = prompt("Ingresá la contraseña");

while (contraseñaUsuario !== claveCorrecta) {

    if (contraseñaUsuario.length < 4) {
        alert("La contraseña debe tener mínimo 4 caracteres");
    } else {
        alert("Contraseña incorrecta");
    }

    contraseñaUsuario = prompt("Ingresá la contraseña nuevamente");

}

alert("Acceso permitido");