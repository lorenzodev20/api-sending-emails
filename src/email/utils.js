const emailValidate = (email) => {
    // Expresión regular para validar el formato del email
    const regex = /^[a-zA-Z0-9áéíóúÁÉÍÓÚñÑ_.+-]+@[a-zA-Z0-9-]+\.[a-zA-Z0-9-.]+$/;

    // Validar el formato del email
    if (!regex.test(email)) {
        return {
            rps: false,
            msg: 'El formato de email es inválido'
        };
    }

    // Separar el nombre de usuario y el dominio del email
    let partes = email.split("@");
    let usuario = partes[0];
    let dominio = partes[1];

    // Validar que el usuario y el dominio no estén vacíos
    if (usuario.length === 0 || dominio.length === 0) {
        return {
            rps: false,
            msg: 'El email esta vacio'
        };
    }

    // Validar que el usuario y el dominio no contengan caracteres especiales
    let caracteresEspeciales = /[!#$%&'*+/=?^_`{|}~]/;

    if (caracteresEspeciales.test(usuario) || caracteresEspeciales.test(dominio)) {
        return {
            rps: false,
            msg: 'El formato de email es inválido'
        };
    }

    return {
        rps: true,
        msg: 'El email es válido'
    };
}

module.exports.EmailUtils = {
    emailValidate
}