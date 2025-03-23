export const keycloakSessionLogOut = async () => {
  try {
    await fetch('/api/auth/logout');
    window && window?.location?.replace('');
  } catch (error) {
    throw new Error(`No se pudo cerrar la sesión error en la comunicación con el servidor.`);
  }
};
