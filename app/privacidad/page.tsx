import Link from "next/link";

export default function PrivacidadPage() {
  return (
    <main className="min-h-screen bg-white text-zinc-950 px-6 py-12 md:py-16">
      <div className="max-w-3xl mx-auto">
        {/* Encabezado */}
        <div className="mb-10 pb-6 border-b border-zinc-200 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h1 className="text-2xl md:text-3xl font-black uppercase tracking-tight">
              Aviso de Privacidad
            </h1>
            <p className="text-xs text-zinc-500 font-medium mt-1">
              Última actualización: 28 de diciembre de 2026
            </p>
          </div>
          <Link
            href="/"
            className="text-xs font-bold uppercase tracking-wider px-4 py-2 rounded-full border border-zinc-300 hover:border-zinc-950 transition w-fit"
          >
            ← Volver a la tienda
          </Link>
        </div>

        {/* Contenido */}
        <div className="space-y-8 text-sm text-zinc-700 leading-relaxed">
          <p>
            En cumplimiento con la{" "}
            <strong>
              Ley Federal de Protección de Datos Personales en Posesión de los
              Particulares
            </strong>
            , <strong>Flew Store</strong>, con domicilio de operación en Pachuca
            de Soto, Hidalgo, México, es responsable del tratamiento y
            protección de los datos personales que nos proporcionas a través de{" "}
            <a
              href="https://flewstore.vercel.app"
              className="font-semibold text-zinc-950 underline"
            >
              https://flewstore.vercel.app
            </a>
            .
          </p>

          <section className="space-y-2">
            <h2 className="text-base font-black text-zinc-950 uppercase tracking-wide">
              1. Datos personales que recabamos
            </h2>
            <p>Para procesar tus pedidos y brindarte atención, podemos recabar:</p>
            <ul className="list-disc pl-5 space-y-1">
              <li>Nombre completo.</li>
              <li>Correo electrónico.</li>
              <li>Número de teléfono / WhatsApp.</li>
              <li>Dirección de envío (calle, colonia, ciudad, estado y código postal).</li>
              <li>Historial de pedidos y comprobantes de pago (en caso de transferencia SPEI).</li>
            </ul>
            <p className="text-xs text-zinc-500">
              Nota: No almacenamos datos completos de tarjetas bancarias ni códigos CVV.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-base font-black text-zinc-950 uppercase tracking-wide">
              2. Finalidad del uso de tus datos
            </h2>
            <ul className="list-disc pl-5 space-y-1">
              <li>Procesar, confirmar y dar seguimiento a tus compras y pedidos especiales.</li>
              <li>Coordinar envíos nacionales por paquetería o entregas personales en Pachuca y Mineral de la Reforma.</li>
              <li>Atender dudas, cambios, devoluciones o garantías.</li>
              <li>Prevenir fraudes y cumplir con obligaciones legales aplicables.</li>
            </ul>
          </section>

          <section className="space-y-2">
            <h2 className="text-base font-black text-zinc-950 uppercase tracking-wide">
              3. Transferencia de datos
            </h2>
            <p>
              Tus datos personales únicamente se comparten con terceros cuando es
              estrictamente necesario para completar tu compra, como{" "}
              <strong>empresas de paquetería</strong> (para la entrega de tu
              pedido) y <strong>pasarelas de pago</strong>. No vendemos ni
              rentamos tu información a terceros.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-base font-black text-zinc-950 uppercase tracking-wide">
              4. Derechos ARCO y contacto
            </h2>
            <p>
              Tienes derecho a <strong>Acceder, Rectificar, Cancelar u Oponerte</strong>{" "}
              al uso de tus datos personales (Derechos ARCO). Para ejercerlos o
              solicitar la eliminación de tu cuenta, escríbenos a:
            </p>
            <ul className="list-disc pl-5 space-y-1">
              <li>
                <strong>Correo electrónico:</strong>{" "}
                <a href="mailto:flewstore@gmail.com" className="underline">
                  flewstore@gmail.com
                </a>
              </li>
              <li>
                <strong>WhatsApp:</strong> +52 55 3931 3183
              </li>
            </ul>
          </section>

          <section className="space-y-2">
            <h2 className="text-base font-black text-zinc-950 uppercase tracking-wide">
              5. Cambios al Aviso de Privacidad
            </h2>
            <p>
              Nos reservamos el derecho de actualizar este Aviso de Privacidad en
              cualquier momento. Cualquier cambio será publicado directamente en
              esta misma página.
            </p>
          </section>
        </div>
      </div>
    </main>
  );
}