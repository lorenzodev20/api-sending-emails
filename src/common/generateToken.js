const express = require('express');
const CryptoJS = require("crypto-js");
module.exports.GenerateToken = {
    generate: () => {
        // Genera una clave secreta de 32 bytes (256 bits)
        const secretKey = CryptoJS.lib.WordArray.random(32).toString(CryptoJS.enc.Hex);
        console.log('Secret Key:', secretKey);
    }
}

