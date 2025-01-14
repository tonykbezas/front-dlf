export const appInformation = {
  appName: "Deleyf",
  logoName: "deleyf",
  rootPath: "/dashboard",
};

export const defaultHttpMessage =
  "Error al realizar la petición, por favor intente más tarde";

export const defaultHttpMessageByStatusCode: { [statusCode: number]: string } =
  {
    // 1xx Informational
    100: "Continuar",
    101: "Cambiando protocolos",
    102: "Procesando",
    103: "Avisos anticipados",

    // 2xx Success
    200: "Éxito",
    201: "Creado",
    202: "Aceptado",
    203: "Información no autorizada",
    204: "Sin contenido",
    205: "Restablecer contenido",
    206: "Contenido parcial",
    207: "Multi estado",
    208: "Ya informado",
    226: "Mensaje instantáneo utilizado",

    // 3xx Redirection
    300: "Múltiples opciones",
    301: "Movido permanentemente",
    302: "Encontrado",
    303: "Ver otro",
    304: "No modificado",
    305: "Usar proxy",
    306: "Cambiar proxy",
    307: "Redireccionamiento temporal",
    308: "Redireccionamiento permanente",

    // 4xx Client Errors
    400: "Solicitud incorrecta",
    401: "No autorizado",
    402: "Pago requerido",
    403: "Prohibido",
    404: "No encontrado",
    405: "Método no permitido",
    406: "No aceptable",
    407: "Autenticación de proxy requerida",
    408: "Tiempo de espera de solicitud",
    409: "Conflicto",
    410: "Desaparecido",
    411: "Longitud requerida",
    412: "Condición previa fallida",
    413: "Carga útil demasiado grande",
    414: "URI demasiado largo",
    415: "Tipo de medio no soportado",
    416: "Rango no satisfactorio",
    417: "Expectativa fallida",
    418: "Soy una tetera",
    421: "Solicitud mal dirigida",
    422: "Entidad no procesable",
    423: "Bloqueado",
    424: "Dependencia fallida",
    425: "Demasiado pronto",
    426: "Actualización requerida",
    428: "Condición previa requerida",
    429: "Demasiadas solicitudes",
    431: "Campos de encabezado de solicitud demasiado grandes",
    451: "No disponible por razones legales",

    // 5xx Server Errors
    500: "Error interno del servidor",
    501: "No implementado",
    502: "Puerta de enlace incorrecta",
    503: "Servicio no disponible",
    504: "Tiempo de espera de la puerta de enlace",
    505: "Versión HTTP no soportada",
    506: "La variante también negocia",
    507: "Almacenamiento insuficiente",
    508: "Bucle detectado",
    510: "No extendido",
    511: "Se requiere autenticación de red",

    // // Default for unknown status codes
    //   return 'Unknown status';
  };

export const DefaultValues = {
  DEFAULT_DESCRIPTION_TEXT: "-",
};
