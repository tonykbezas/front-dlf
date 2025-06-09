export default function StadisticsPage() {
  return (
    <div className="text-center flex justify-center items-center h-full w-full">
      {/* <div className="border border-gray-100 rounded-xl shadow-2xl opacity-99 p-8 bg-gradient-to-r from-black  to-purple-950 text-white w-full h-full p-20"> */}
      <div className="p-8 w-full h-full p-20">
        <h1 className="text-4xl font-bold">
          Deleyf
        </h1>
          <br />
          <hr />
          <h2 className="pt-6 text-2xl"><b>Facturación Electrónica Ecuatoriana</b></h2>
        <br />
        <hr />
        <p className="mt-4 max-w-xl m-auto">
          Sistema de gestión de comprobantes electrónicos ecuatorianos{" "}
          <b>(Facturas, Notas de venta, Notas de credito, etc.)</b>, para
          pequeñas, medianas y grandes empreas.
        </p>
      </div>
    </div>
  );
}
