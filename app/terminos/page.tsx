import Link from "next/link";

export default function TerminosPage() {
  return (
    <main className="min-h-screen bg-white text-zinc-950 px-6 py-12 md:py-16">
      <div className="max-w-3xl mx-auto">
        {/* Encabezado */}
        <div className="mb-10 pb-6 border-b border-zinc-200 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h1 className="text-2xl md:text-3xl font-black uppercase tracking-tight">
              Términos y Condiciones de Uso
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
            Bienvenido a <strong>Flew Store</strong> (en adelante, &quot;el Sitio&quot; o
            &quot;la Tienda&quot;), operado desde Pachuca de Soto, Hidalgo, México. Al
            acceder, navegar o realizar una compra en nuestro sitio web{" "}
            <a
              href="https://flewstore.vercel.app"
              className="font-semibold text-zinc-950 underline"
            >
              https://flewstore.vercel.app
            </a>{" "}
            aceptas quedar sujeto a los siguientes Términos y Condiciones. Te
            recomendamos leerlos detenidamente antes de realizar cualquier pedido.
          </p>

          <section className="space-y-2">
            <h2 className="text-base font-black text-zinc-950 uppercase tracking-wide">
              1. Identidad y Contacto
            </h2>
            <p>
              Para cualquier duda, aclaración o reclamación relacionada con tus compras o
              el uso de este Sitio, ponemos a tu disposición los siguientes medios
              oficiales:
            </p>
            <ul className="list-disc pl-5 space-y-1">
              <li>
                <strong>Nombre comercial:</strong> Flew Store
              </li>
              <li>
                <strong>Correo electrónico:</strong>{" "}
                <a href="mailto:flewstore@gmail.com" className="underline">
                  flewstore@gmail.com
                </a>
              </li>
              <li>
                <strong>WhatsApp / Teléfono:</strong> +52 55 3931 3183
              </li>
              <li>
                <strong>Instagram:</strong>{" "}
                <a
                  href="https://www.instagram.com/flew_store_/"
                  target="_blank"
                  rel="noreferrer"
                  className="underline"
                >
                  @flew_store_
                </a>
              </li>
            </ul>
          </section>

          <section className="space-y-2">
            <h2 className="text-base font-black text-zinc-950 uppercase tracking-wide">
              2. Productos y Autenticidad
            </h2>
            <p>
              Nos especializamos en la venta de ropa, calzado y accesorios deportivos 100%
              originales de marcas reconocidas.
            </p>
            <ul className="list-disc pl-5 space-y-1">
              <li>
                Las fotografías de los productos son ilustrativas; hacemos nuestro mejor
                esfuerzo por mostrar los colores y detalles con precisión.
              </li>
              <li>
                Todos los productos publicados están sujetos a disponibilidad de
                inventario. En el caso excepcional de que un artículo se agote de forma
                simultánea a tu compra, te notificaremos de inmediato para ofrecerte un
                cambio de producto o el reembolso total de tu dinero.
              </li>
            </ul>
          </section>

          <section className="space-y-2">
            <h2 className="text-base font-black text-zinc-950 uppercase tracking-wide">
              3. Pedidos Especiales (Sobre Pedido) y Anticipos
            </h2>
            <p>
              Contamos con el servicio de búsqueda y adquisición de prendas o marcas
              específicas a solicitud del cliente bajo las siguientes condiciones:
            </p>
            <ul className="list-disc pl-5 space-y-1">
              <li>
                <strong>Anticipo:</strong> Para iniciar la gestión de un pedido especial,
                se requiere un anticipo del 50% (o el porcentaje/monto acordado
                previamente por escrito vía WhatsApp) del valor total del artículo. El
                monto restante deberá liquidarse previo al envío nacional o al momento de
                la entrega personal.
              </li>
              <li>
                <strong>Tiempos de entrega:</strong> Los tiempos estimados de llegada se
                informarán antes de recibir el anticipo y pueden variar por procesos de
                importación, aduanas o paquetería externa.
              </li>
              <li>
                <strong>Cancelaciones en pedidos especiales:</strong> Debido a que estos
                artículos se adquieren exclusivamente bajo solicitud del cliente, una vez
                confirmada la compra con el proveedor no se aceptan cancelaciones ni
                reembolsos del anticipo por cambio de opinión. Si por causas ajenas a ti
                nos resulta imposible conseguir la prenda en el tiempo acordado, se te
                reembolsará el 100% de tu anticipo.
              </li>
            </ul>
          </section>

          <section className="space-y-2">
            <h2 className="text-base font-black text-zinc-950 uppercase tracking-wide">
              4. Precios y Métodos de Pago
            </h2>
            <ul className="list-disc pl-5 space-y-1">
              <li>
                Todos los precios están expresados en Pesos Mexicanos (MXN) e incluyen los
                impuestos aplicables.
              </li>
              <li>
                Los costos de envío se calculan de acuerdo a la paquetería de tu elección
                (salvo en entregas personales gratuitas).
              </li>
              <li>
                Nos reservamos el derecho de modificar los precios sin previo aviso,
                respetando siempre el precio vigente al momento en que confirmes tu orden.
              </li>
              <li>
                <strong>Formas de pago aceptadas:</strong>
                <ul className="list-circle pl-5 mt-1 space-y-1">
                  <li>
                    <strong>Tarjetas de crédito y débito:</strong> Procesadas de forma
                    segura a través de las pasarelas integradas en nuestra tienda.
                  </li>
                  <li>
                    <strong>Transferencia electrónica (SPEI):</strong> Al elegir este
                    método, contarás con un plazo de 24 horas para enviar tu comprobante
                    de pago vía WhatsApp; de lo contrario, la orden podrá cancelarse
                    automáticamente para liberar el inventario.
                  </li>
                  <li>
                    <strong>Efectivo:</strong> Disponible exclusivamente para entregas
                    personales acordadas en Pachuca y Mineral de la Reforma, o mediante
                    pago en tiendas de conveniencia (OXXO) si está habilitado en la
                    pasarela de pago.
                  </li>
                </ul>
              </li>
            </ul>
          </section>

          <section className="space-y-2">
            <h2 className="text-base font-black text-zinc-950 uppercase tracking-wide">
              5. Envíos y Entregas
            </h2>
            <p>
              Realizamos envíos a toda la República Mexicana y entregas locales bajo las
              siguientes modalidades:
            </p>
            <ul className="list-disc pl-5 space-y-1">
              <li>
                <strong>Entregas personales sin costo:</strong> Disponibles únicamente en
                puntos públicos acordados dentro de Pachuca y Mineral de la Reforma,
                Hidalgo, en fechas y horarios confirmados previamente con el cliente.
              </li>
              <li>
                <strong>Envíos nacionales:</strong> Se realizan mediante paqueterías
                externas. Una vez recolectado el paquete, te compartiremos tu número de
                guía para rastreo. El tiempo de entrega habitual es de 5-10 días hábiles
                dependiendo del destino y la paquetería de tu elección.
              </li>
              <li>
                Es responsabilidad del cliente verificar que la dirección de entrega y
                datos de contacto ingresados en Flew Store sean correctos y completos.
              </li>
            </ul>
          </section>

          <section className="space-y-2">
            <h2 className="text-base font-black text-zinc-950 uppercase tracking-wide">
              6. Cambios, Devoluciones y Garantías
            </h2>
            <p>
              De conformidad con la Ley Federal de Protección al Consumidor, aceptamos
              cambios o devoluciones bajo las siguientes reglas:
            </p>
            <ul className="list-disc pl-5 space-y-1">
              <li>
                <strong>Plazo:</strong> Cuentas con 7 días naturales posteriores a la
                recepción de tu pedido para solicitar un cambio de talla o devolución.
              </li>
              <li>
                <strong>Condiciones de la prenda:</strong> El artículo debe encontrarse
                completamente nuevo, sin uso, sin lavar, libre de olores (perfume,
                desodorante, sudor, humo), con todas sus etiquetas originales adheridas y
                en su empaque original. Por higiene, no hay cambios ni devoluciones en
                ropa interior, calcetines, tops sin protección o accesorios de uso íntimo.
              </li>
              <li>
                <strong>Defectos de fábrica o error en envío:</strong> Si recibes un
                producto con algún defecto de origen o distinto al que pediste, cubriremos
                los gastos de envío para su cambio o te reembolsaremos el total pagado.
              </li>
              <li>
                <strong>Cambios por talla o preferencia:</strong> Si solicitas un cambio
                por elección de talla o modelo, los costos de paquetería (ida y vuelta)
                correrán por cuenta del cliente (en entregas personales en Pachuca o
                Mineral de la Reforma el cambio de talla en punto acordado no tiene costo).
              </li>
            </ul>
          </section>

          <section className="space-y-2">
            <h2 className="text-base font-black text-zinc-950 uppercase tracking-wide">
              7. Propiedad Intelectual
            </h2>
            <p>
              Todo el contenido propio del Sitio (logotipos de Flew Store, diseños
              gráficos, textos y fotografías propias) es propiedad de Flew Store. Las
              marcas comerciales de los productos vendidos (como Gymshark, YoungLA, Darc
              Sport, entre otras) son propiedad de sus respectivos titulares y se muestran
              únicamente con fines descriptivos de los artículos originales que
              comercializamos.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-base font-black text-zinc-950 uppercase tracking-wide">
              8. Privacidad y Protección de Datos
            </h2>
            <p>
              Los datos personales que nos proporcionas al comprar o registrarte en el
              Sitio se utilizan exclusivamente para procesar, cobrar y entregar tus
              pedidos, conforme a lo establecido en nuestro{" "}
              <Link
                href="/privacidad"
                className="font-semibold text-zinc-950 underline"
              >
                Aviso de Privacidad
              </Link>{" "}
              disponible en el pie de página de esta tienda y en cumplimiento con la Ley
              Federal de Protección de Datos Personales en Posesión de los Particulares.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-base font-black text-zinc-950 uppercase tracking-wide">
              9. Legislación Aplicable y Jurisdicción
            </h2>
            <p>
              Estos Términos y Condiciones se rigen por las leyes vigentes de los Estados
              Unidos Mexicanos. Para cualquier controversia, las partes se someten a la
              competencia de la Procuraduría Federal del Consumidor (PROFECO) y a los
              tribunales competentes de Pachuca de Soto, Hidalgo.
            </p>
          </section>
        </div>
      </div>
    </main>
  );
}