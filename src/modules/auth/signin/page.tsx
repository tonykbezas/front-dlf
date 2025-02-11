// import { useAppState } from '@contexts/app-state.context';
// import { useState } from 'react';

// const SignIn = () => {
//   const [credentials, setCredentials] = useState({ username: '', password: '' });
//   const [error, setError] = useState('');

//   const handleSubmit = async (e: React.FormEvent) => {
//     e.preventDefault();
//     const result = await signIn('keycloak', {
//       redirect: false,
//       username: credentials.username,
//       password: credentials.password,
//     });

//     if (result?.error) {
//       setError('Error de autenticación');
//     } else {
//       // Redirigir a la página principal o la página a la que quieres que accedan
//       window.location.href = '/';
//     }
//   };

//   return (
//     <div>
//       <h1>Iniciar sesión</h1>
//       <form onSubmit={handleSubmit}>
//         <div>
//           <label>Usuario</label>
//           <input
//             type="text"
//             value={credentials.username}
//             onChange={(e) => setCredentials({ ...credentials, username: e.target.value })}
//           />
//         </div>
//         <div>
//           <label>Contraseña</label>
//           <input
//             type="password"
//             value={credentials.password}
//             onChange={(e) => setCredentials({ ...credentials, password: e.target.value })}
//           />
//         </div>
//         {error && <div>{error}</div>}
//         <button type="submit">Iniciar sesión</button>
//       </form>
//     </div>
//   );
// };

// export default SignIn;

import SigninContainer from "./containers/signin.container";
import { useEffect, useMemo, useState } from "react";
import { useMediaQueryStyle } from "@utils/helpers/use-media-query-style.hook";
import { Capacitor } from "@capacitor/core";
import { useSession } from "@contexts/session.context";
import { useHistory } from "react-router";

const SigninPage = () => {
  // const [credentials, setCredentials] = useState({ username: '', password: '' });
  // const { userData, platform } = useAppState();

  const history = useHistory();
  const { isAuthenticated } = useSession();
  const isMobile = useMediaQueryStyle("(max-width: 800px)");
  const [platform, setPlatform] = useState(
    Capacitor.getPlatform() === "web"
      ? isMobile
        ? "android"
        : "web"
      : Capacitor.getPlatform()
  );

  const isWebPlatform = useMemo(() => platform === "web", [platform]);

  useEffect(() => {
    setPlatform(
      Capacitor.getPlatform() === "web"
        ? isMobile
          ? "android"
          : "web"
        : Capacitor.getPlatform()
    );
  }, [isMobile]);

  // useEffect(() => {
  //   if (isAuthenticated) {
  //     history.push("/");
  //   }
  // }, [isAuthenticated]);

  return <SigninContainer isWebPlatform={isWebPlatform} />;
  // return (
  //   <div className="flex justify-center items-center min-h-screen bg-gray-100">
  //     <div className="bg-white p-8 rounded-lg shadow-lg w-full max-w-md">
  //       <h2 className="text-2xl font-semibold text-center text-gray-800 mb-6">Iniciar sesión</h2>
  //       <form onSubmit={handleSubmit}>
  //         <div className="mb-4">
  //           <label htmlFor="username" className="block text-sm font-medium text-gray-600">
  //             Correo Electrónico
  //           </label>
  //           <input
  //             id="username"
  //             name="username"
  //             // type="text"
  //             required
  //             value={formData.username}
  //             onChange={handleChange}
  //             className="mt-1 p-3 w-full border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
  //           />
  //         </div>

  //         <div className="mb-6">
  //           <label htmlFor="password" className="block text-sm font-medium text-gray-600">
  //             Contraseña
  //           </label>
  //           <input
  //             id="password"
  //             name="password"
  //             type="password"
  //             required
  //             value={formData.password}
  //             onChange={handleChange}
  //             className="mt-1 p-3 w-full border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
  //           />
  //         </div>

  //         {error && (
  //           <>
  //             <br />
  //             <label>{error}</label>
  //             <br />
  //           </>
  //         )}
  //         <button
  //           type="submit"
  //           className="w-full p-3 bg-blue-500 text-white font-semibold rounded-lg hover:bg-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-500"
  //         >
  //           Iniciar sesión
  //         </button>

  //         <div className="mt-4 text-center">
  //           <a href="#" className="text-sm text-blue-500 hover:underline">
  //             ¿Olvidaste tu contraseña?
  //           </a>
  //         </div>
  //       </form>
  //     </div>
  //   </div>
  // );
};

export default SigninPage;
