// import Cryptr from 'cryptr';

// export function encrypt(text: string) {
//   const secretKey = process.env.NEXTAUTH_SECRET;
//   if (secretKey) {
//     const encryptor = new Cryptr(secretKey);
//     return encryptor.encrypt(text);
//   }
//   return '';
// }

// export function decrypt(text: string) {
//   const secretKey = process.env.NEXTAUTH_SECRET;
//   // const keyyy = `${process.env.AUTH_KEYCLOAK_SECRET}`;
//   // console.log({ secretKey, keyyy });
//   if (secretKey) {
//     const encryptor = new Cryptr(secretKey);
//     // console.log({ text, encry: encryptor.decrypt(text) });
//     return encryptor.decrypt(text);
//   }
//   return '';
// }

// import * as CryptoJS from 'crypto-js';

// const password = "usuario@contraseña";  // La contraseña del usuario
// const salt = CryptoJS.lib.WordArray.random(128 / 8);  // Generamos un salt aleatorio

// Derivamos una clave de 256 bits utilizando PBKDF2
// const key = CryptoJS.PBKDF2(password, salt, {
//   keySize: 256 / 32,
//   iterations: 10000, // Número de iteraciones para hacerlo más seguro
// });

// Datos a cifrar
// const data = "Datos sensibles que se deben cifrar";

// Ciframos los datos usando la clave derivada
// const encryptedData = CryptoJS.AES.encrypt(data, key).toString();

// Para descifrar los datos, usamos la misma clave derivada
// const decryptedData = CryptoJS.AES.decrypt(encryptedData, key).toString(CryptoJS.enc.Utf8);

// console.log("Datos cifrados:", encryptedData);
// console.log("Datos descifrados:", decryptedData);

// export const encrypt = (data: any) => {
//   const userDerivativeValue = '';
//   if (userDerivativeValue) {
//     // const encryptor = CryptoJS.AES.encrypt(data, key).toString();;
//     // return encryptor.encrypt(text);
//     return CryptoJS.AES.encrypt(data, userDerivativeValue).toString();
//   }
//   return "";
// };

// export const decrypt = (text: string) => {
//   const secretKey = process.env.NEXTAUTH_SECRET;
//   // const keyyy = `${process.env.AUTH_KEYCLOAK_SECRET}`;
//   // console.log({ secretKey, keyyy });
//   if (secretKey) {
//     const encryptor = new Cryptr(secretKey);
//     // console.log({ text, encry: encryptor.decrypt(text) });
//     return encryptor.decrypt(text);
//   }
//   return "";
// };
