"use client";
import { useState } from "react";
import Link from "next/link";
import { supabase } from "@/lib/supabase";

export default function RecuperarPasswordPage() {
  const [password, setPassword] = useState("");
  const [confirmar, setConfirmar] = useState("");
  const [verPass, setVerPass] = useState(false);
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");
  const [exito, setExito] = useState(false);

  const handleActualizar = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg("");

    if (password.length < 6) {
      return setErrorMsg("La contraseña debe tener al menos 6 caracteres.");
    }
    if (password !== confirmar) {
      return setErrorMsg("Las contraseñas no coinciden.");
    }

    setLoading(true);
    const { error } = await supabase.auth.updateUser({ password });
    setLoading(false);

    if (error) {
      setErrorMsg("No se pudo actualizar: " + error.message);
    } else {
      setExito(true);
    }
  };

  return (
    <div className="min-h-screen bg-white text-zinc-950 flex flex-col justify-between">
      <header className="border-b border-zinc-200/80 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-8 h-16 flex items-center justify-center">
          <Link
            href="/"
            className="text-xl sm:text-2xl font-black tracking-[0.18em] uppercase text-zinc-950"
          >
            FLEW STORE
          </Link>
        </div>
      </header>

      <main className="flex-1 flex items-center justify-center px-4 py-12">
        <div className="w-full max-w-md space-y-6">
          <div className="text-center space-y-2">
            <h1 className="text-2xl font-black uppercase tracking-tight">
              Nueva Contraseña
            </h1>
            <p className="text-xs text-zinc-500">
              Escribe tu nueva contraseña para volver a entrar a tu cuenta.
            </p>
          </div>

          {exito ? (
            <div className="bg-emerald-50 border border-emerald-200 rounded-2xl p-6 text-center space-y-4">
              <p className="text-sm font-bold text-emerald-800">
                ¡Contraseña actualizada correctamente!
              </p>
              <Link
                href="/login"
                className="inline-block w-full bg-zinc-950 text-white font-black text-xs uppercase tracking-[0.15em] py-3.5 rounded-full"
              >
                Ir a Iniciar Sesión →
              </Link>
            </div>
          ) : (
            <form onSubmit={handleActualizar} className="space-y-4">
              <div className="space-y-1.5">
                <label className="block text-[11px] font-black uppercase tracking-wider text-zinc-700">
                  Nueva contraseña
                </label>
                <div className="relative">
                  <input
                    required
                    type={verPass ? "text" : "password"}
                    placeholder="Mínimo 6 caracteres"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="w-full bg-zinc-50 border border-zinc-200 focus:border-zinc-950 px-4 py-3.5 rounded-2xl text-sm outline-none"
                  />
                  <button
                    type="button"
                    onClick={() => setVerPass(!verPass)}
                    className="absolute right-3.5 top-1/2 -translate-y-1/2 text-xs font-bold text-zinc-500"
                  >
                    {verPass ? "Ocultar" : "Ver"}
                  </button>
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="block text-[11px] font-black uppercase tracking-wider text-zinc-700">
                  Confirmar contraseña
                </label>
                <input
                  required
                  type={verPass ? "text" : "password"}
                  placeholder="Repite la contraseña"
                  value={confirmar}
                  onChange={(e) => setConfirmar(e.target.value)}
                  className="w-full bg-zinc-50 border border-zinc-200 focus:border-zinc-950 px-4 py-3.5 rounded-2xl text-sm outline-none"
                />
              </div>

              {errorMsg && (
                <div className="text-xs text-red-700 bg-red-50 border border-red-200 p-3 rounded-2xl font-medium">
                  {errorMsg}
                </div>
              )}

              <button
                type="submit"
                disabled={loading}
                className="w-full bg-zinc-950 text-white font-black text-xs uppercase tracking-[0.15em] py-4 rounded-full hover:bg-zinc-800 transition disabled:opacity-50"
              >
                {loading ? "Guardando..." : "Guardar nueva contraseña →"}
              </button>
            </form>
          )}
        </div>
      </main>

      <footer className="border-t border-zinc-100 py-6 text-center text-[11px] text-zinc-400">
        FLEW STORE MX • Pachuca & Todo México
      </footer>
    </div>
  );
}