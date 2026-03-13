import Image from "next/image";

export default function Home() {
  return (
    <div className="min-h-screen bg-[#050509] text-white" style={{ fontFamily: 'sans-serif' }}>
      <header className="min-h-screen flex items-center bg-[radial-gradient(circle_at_top_left,#f6a7c7,transparent_55%),radial-gradient(circle_at_bottom_right,#b3122a,transparent_55%),#050509]">
        <div className="mx-auto w-full max-w-5xl px-6 grid gap-10 md:grid-cols-[1.1fr,0.9fr] items-center">
          <div>
            <p className="uppercase tracking-[0.16em] text-xs text-gray-300 mb-3">
              Modelo urbano · Moto · Noche
            </p>
            <h1 className="text-4xl md:text-5xl font-extrabold mb-4">
              Héctor <span className="text-[#f6a7c7]">Night Rider</span>
            </h1>
            <p className="text-sm md:text-base max-w-md text-gray-100 mb-6">
              Moda nocturna, ciudad encendida y actitud sobre dos ruedas.
              Sesiones, campañas y contenido que se siente tan real como la calle.
            </p>
            <div className="flex flex-wrap gap-4">
              <a
                href="#contacto"
                className="px-5 py-2.5 rounded-full text-sm font-semibold bg-gradient-to-tr from-[#f6a7c7] to-[#b3122a] text-black"
              >
                Trabaja con Héctor
              </a>
              <a
                href="#galeria"
                className="px-5 py-2.5 rounded-full text-sm font-semibold border border-gray-400 text-gray-200"
              >
                Ver galería
              </a>
            </div>
          </div>
          <div className="rounded-3xl overflow-hidden border border-white/20 shadow-[0_24px_60px_rgba(0,0,0,0.7)]">
            <Image
              src="/hector.jpg"
              alt="Héctor sobre una moto en la ciudad de noche"
              width={900}
              height={1200}
            />
          </div>
        </div>
      </header>
      <main>
        <section id="sobre" className="py-16">
          <div className="mx-auto w-full max-w-5xl px-6 grid gap-10 md:grid-cols-[1.1fr,0.9fr] items-center">
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-white/10 bg-white/5 text-xs mb-3">
                <span className="h-2 w-2 rounded-full bg-[#f6a7c7]" />
                <span>Estilo urbano</span>
              </div>
              <h2 className="text-2xl font-semibold mb-3">Sobre Héctor</h2>
              <p className="text-sm md:text-base text-gray-200">
                Héctor combina moda urbana, actitud nocturna y moto para crear
                imágenes con energía real. Ideal para marcas que buscan campañas
                con carácter y personalidad propia.
              </p>
              <ul className="flex flex-wrap gap-2 mt-4 text-xs md:text-sm">
                {["Moda urbana", "Street & moto", "Campañas digitales", "Contenido social"].map(
                  (item) => (
                    <li
                      key={item}
                      className="px-3 py-1 rounded-full bg-white/5 text-gray-100"
                    >
                      {item}
                    </li>
                  )
                )}
              </ul>
            </div>
            <div className="rounded-3xl overflow-hidden border border-white/20 shadow-[0_24px_60px_rgba(0,0,0,0.7)]">
              <Image
                src="/hector-secundaria.jpg"
                alt="Retrato de Héctor en la ciudad"
                width={900}
                height={1200}
              />
            </div>
          </div>
        </section>

        <section id="galeria" className="py-16 bg-white/5">
          <div className="mx-auto w-full max-w-5xl px-6">
            <h2 className="text-2xl font-semibold mb-2">Galería destacada</h2>
            <p className="text-sm text-gray-200">
              Algunas tomas del mood nocturno sobre ruedas.
            </p>
            <div className="grid gap-4 mt-6 grid-cols-2 md:grid-cols-3">
              {Array.from({ length: 6 }).map((_, i) => (
                <div
                  key={i}
                  className="rounded-2xl min-h-[120px] bg-white/5 border border-white/10"
                />
              ))}
            </div>
          </div>
        </section>

        <section id="servicios" className="py-16">
          <div className="mx-auto w-full max-w-5xl px-6">
            <h2 className="text-2xl font-semibold mb-4">
              Colaboraciones & servicios
            </h2>
            <div className="grid gap-4 md:grid-cols-3">
              {[
                {
                  title: "Sesiones editoriales",
                  text: "Producciones enfocadas en moda urbana, moto y ciudad.",
                },
                {
                  title: "Campañas de marca",
                  text: "Contenido para lanzamientos, colecciones y redes sociales.",
                },
                {
                  title: "Contenido continuo",
                  text: "Paquetes mensuales para mantener tu feed encendido.",
                },
              ].map((card) => (
                <div
                  key={card.title}
                  className="p-4 rounded-2xl bg-white/5 border border-white/10"
                >
                  <h3 className="font-semibold mb-2 text-sm md:text-base">
                    {card.title}
                  </h3>
                  <p className="text-xs md:text-sm text-gray-200">{card.text}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
        <section id="contacto" className="py-16 bg-white/5">
          <div className="mx-auto w-full max-w-5xl px-6">
            <h2 className="text-2xl font-semibold mb-3">Contacto</h2>
            <p className="text-sm text-gray-200 max-w-md">
              ¿Tienes una marca, proyecto o idea? Escríbele a Héctor.
            </p>
            <form className="mt-6 max-w-md space-y-4">
              <div>
                <label
                  htmlFor="nombre"
                  className="block text-[0.7rem] uppercase tracking-[0.12em] text-gray-400 mb-1"
                >
                  Nombre
                </label>
                <input
                  id="nombre"
                  name="nombre"
                  type="text"
                  className="w-full px-3 py-2 rounded-lg bg-black/40 border border-white/20 text-sm"
                  placeholder="Tu nombre"
                />
              </div>
              <div>
                <label
                  htmlFor="email"
                  className="block text-[0.7rem] uppercase tracking-[0.12em] text-gray-400 mb-1"
                >
                  Correo
                </label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  className="w-full px-3 py-2 rounded-lg bg-black/40 border border-white/20 text-sm"
                  placeholder="tu@email.com"
                />
              </div>
              <div>
                <label
                  htmlFor="mensaje"
                  className="block text-[0.7rem] uppercase tracking-[0.12em] text-gray-400 mb-1"
                >
                  Mensaje
                </label>
                <textarea
                  id="mensaje"
                  name="mensaje"
                  className="w-full px-3 py-2 rounded-lg bg-black/40 border border-white/20 text-sm min-h-[120px]"
                  placeholder="Cuenta un poco de tu proyecto"
                />
              </div>
              <button
                type="submit"
                className="px-5 py-2.5 rounded-full text-sm font-semibold bg-gradient-to-tr from-[#f6a7c7] to-[#b3122a] text-black"
              >
                Enviar mensaje
              </button>
            </form>
          </div>
        </section>
      </main>

      <footer className="py-6 text-center text-xs text-gray-400 border-t border-white/10 mt-10">
        Héctor Night Rider · Landing en Next.js · desplegada en Vercel
      </footer>
    </div>
  );
}
