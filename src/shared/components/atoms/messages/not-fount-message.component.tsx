const NotFoundMessageComponent = () => {
  return (
    <div className="flex flex-col justify-center items-center w-full h-full gap-2">
      <h1 className="font-bold">404 - Página no encontrada</h1>
      <p className="flex flex-col justify-center items-center">
        Lo sentimos, la página que buscas no existe.
      </p>
    </div>
  );
};

export default NotFoundMessageComponent;
