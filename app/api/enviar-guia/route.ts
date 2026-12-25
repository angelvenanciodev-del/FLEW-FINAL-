import { NextResponse } from "next/server";
import nodemailer from "nodemailer";

function obtenerLinkRastreo(paqueteria: string, guia: string) {
  const p = paqueteria.toLowerCase();
  if (p.includes("estafeta")) {
    return `https://www.estafeta.com/herramientas/rastreo?waybill=${encodeURIComponent(guia)}`;
  }
  if (p.includes("dhl")) {
    return `https://www.dhl.com/mx-es/home/rastreo.html?tracking-id=${encodeURIComponent(guia)}`;
  }
  if (p.includes("fedex")) {
    return `https://www.fedex.com/fedextrack/?trknbr=${encodeURIComponent(guia)}`;
  }
  if (p.includes("correos")) {
    // Opcional: puedes cambiarlo a `https://t.17track.net/es#nums=${encodeURIComponent(guia)}` para que abra el rastreo directo
    return `https://www.correosdemexico.gob.mx/SSLServicios/SeguimientoEnvio/Seguimiento.aspx`;
  }
  return "";
}

export async function POST(req: Request) {
  try {
    const emailUser = process.env.EMAIL_USER;
    const emailPass = process.env.EMAIL_PASS;

    if (!emailUser || !emailPass) {
      return NextResponse.json(
        { error: "Falta configurar EMAIL_USER o EMAIL_PASS en el servidor" },
        { status: 500 }
      );
    }

    const { email, nombre, id_pedido, paqueteria, numero_guia } = await req.json();

    if (!email || !paqueteria || !numero_guia) {
      return NextResponse.json(
        { error: "Faltan datos para enviar el correo" },
        { status: 400 }
      );
    }

    const linkRastreo = obtenerLinkRastreo(paqueteria, numero_guia);

    const transporter = nodemailer.createTransport({
      service: "gmail",
      auth: {
        user: emailUser,
        pass: emailPass,
      },
    });

    await transporter.sendMail({
      from: `"Flew Store" <${emailUser}>`,
      to: email,
      subject: `Tu pedido #${id_pedido} ya va en camino — Flew Store`,
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 520px; margin: 0 auto; padding: 24px; color: #09090b;">
          <h1 style="font-size: 20px; letter-spacing: 0.15em; text-transform: uppercase; margin-bottom: 16px;">
            FLEW STORE
          </h1>
          <p style="font-size: 14px;">¡Hola <strong>${nombre || "cliente"}</strong>!</p>
          <p style="font-size: 14px; color: #3f3f46;">
            Tu pedido <strong>#${id_pedido}</strong> ya fue despachado y va en camino.
          </p>
          <div style="background: #f4f4f5; border-radius: 16px; padding: 16px; margin: 20px 0;">
            <p style="margin: 0 0 8px 0; font-size: 13px;"><strong>Paquetería:</strong> ${paqueteria}</p>
            <p style="margin: 0; font-size: 13px;"><strong>Número de guía:</strong> <span style="font-family: monospace;">${numero_guia}</span></p>
          </div>
          ${
            linkRastreo
              ? `<a href="${linkRastreo}" style="display: inline-block; background: #09090b; color: #ffffff; text-decoration: none; font-weight: bold; font-size: 12px; letter-spacing: 0.1em; text-transform: uppercase; padding: 12px 24px; border-radius: 9999px;">Rastrear mi pedido</a>`
              : ""
          }
          <p style="font-size: 12px; color: #71717a; margin-top: 24px;">
            También puedes consultar el estado de tu envío en tu cuenta de Flew Store.
          </p>
        </div>
      `,
    });

    return NextResponse.json({ ok: true });
  } catch (err: any) {
    return NextResponse.json(
      { error: err?.message || "Error interno" },
      { status: 500 }
    );
  }
}