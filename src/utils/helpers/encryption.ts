import Cryptr from 'cryptr';

export function encrypt(text: string) {
  const secretKey = process.env.NEXTAUTH_SECRET;
  if (secretKey) {
    const encryptor = new Cryptr(secretKey);
    return encryptor.encrypt(text);
  }
  return '';
}

export function decrypt(text: string) {
  const secretKey = process.env.NEXTAUTH_SECRET;
  // const keyyy = `${process.env.AUTH_KEYCLOAK_SECRET}`;
  // console.log({ secretKey, keyyy });
  if (secretKey) {
    const encryptor = new Cryptr(secretKey);
    // console.log({ text, encry: encryptor.decrypt(text) });
    return encryptor.decrypt(text);
  }
  return '';
}

