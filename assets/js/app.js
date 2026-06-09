function App() {


const [eventoSeleccionado, setEventoSeleccionado] = React.useState(null);

const eventos = [
    {
        titulo: "Concierto Juvenil",
        descripcion: "Festival musical con artistas nacionales.",
        lugar: "Lima",
        fecha: "15 de Agosto 2026",
        rating: "9.8",
        imagen: "https://picsum.photos/800/500?1",
        detalles: [
            "Ingreso desde las 4:00 PM.",
            "Presentación de bandas emergentes.",
            "Zona gastronómica y cultural.",
            "Concierto principal desde las 8:00 PM."
        ]
    },
    {
        titulo: "Hackatón Nacional",
        descripcion: "Competencia tecnológica para estudiantes.",
        lugar: "Arequipa",
        fecha: "22 de Septiembre 2026",
        rating: "10",
        imagen: "https://picsum.photos/800/500?2",
        detalles: [
            "Registro de participantes.",
            "Formación de equipos.",
            "Desarrollo de proyectos.",
            "Premiación final."
        ]
    },
    {
        titulo: "Festival Cultural",
        descripcion: "Arte, música y tradiciones peruanas.",
        lugar: "Cusco",
        fecha: "10 de Octubre 2026",
        rating: "9.5",
        imagen: "https://picsum.photos/800/500?3",
        detalles: [
            "Exhibiciones artísticas.",
            "Danzas típicas.",
            "Presentaciones musicales.",
            "Feria gastronómica."
        ]
    },
    {
        titulo: "Feria Juvenil",
        descripcion: "Emprendimiento e innovación.",
        lugar: "Trujillo",
        fecha: "5 de Noviembre 2026",
        rating: "9.2",
        imagen: "https://picsum.photos/800/500?4",
        detalles: [
            "Exposición de emprendimientos.",
            "Charlas empresariales.",
            "Networking juvenil.",
            "Premiación de proyectos."
        ]
    },
    {
        titulo: "Comic Fest Perú",
        descripcion: "Convención de anime, videojuegos y cultura pop.",
        lugar: "Lima",
        fecha: "18 de Julio 2026",
        rating: "9.7",
        imagen: "https://picsum.photos/800/500?5",
        detalles: [
            "Concurso de cosplay.",
            "Torneos de videojuegos.",
            "Invitados internacionales.",
            "Zona de merchandising."
        ]
    },
    {
        titulo: "Startup Summit",
        descripcion: "Encuentro de emprendimiento e innovación.",
        lugar: "Lima",
        fecha: "12 de Agosto 2026",
        rating: "9.9",
        imagen: "https://picsum.photos/800/500?6",
        detalles: [
            "Charlas de emprendedores.",
            "Networking.",
            "Presentación de startups.",
            "Rueda de inversionistas."
        ]
    },
    {
        titulo: "Festival de Danza",
        descripcion: "Presentaciones de danzas peruanas y modernas.",
        lugar: "Cusco",
        fecha: "30 de Agosto 2026",
        rating: "9.4",
        imagen: "https://picsum.photos/800/500?7",
        detalles: [
            "Danzas tradicionales.",
            "Concursos juveniles.",
            "Exhibiciones culturales.",
            "Premiación."
        ]
    },
    {
        titulo: "Expo Tecnología",
        descripcion: "Feria tecnológica con las últimas innovaciones.",
        lugar: "Arequipa",
        fecha: "15 de Septiembre 2026",
        rating: "9.8",
        imagen: "https://picsum.photos/800/500?8",
        detalles: [
            "Robótica.",
            "Inteligencia Artificial.",
            "Realidad Virtual.",
            "Conferencias."
        ]
    },
    {
        titulo: "Festival Gastronómico",
        descripcion: "Los mejores sabores del Perú reunidos.",
        lugar: "Trujillo",
        fecha: "10 de Octubre 2026",
        rating: "9.6",
        imagen: "https://picsum.photos/800/500?9",
        detalles: [
            "Degustaciones.",
            "Chefs invitados.",
            "Concurso culinario.",
            "Música en vivo."
        ]
    },
    {
        titulo: "Gaming Fest",
        descripcion: "Evento gamer con torneos y exhibiciones.",
        lugar: "Lima",
        fecha: "5 de Noviembre 2026",
        rating: "10",
        imagen: "https://picsum.photos/800/500?10",
        detalles: [
            "Torneos eSports.",
            "Zona free play.",
            "Invitados especiales.",
            "Premios."
        ]
    }



];

if (eventoSeleccionado) {
    return (
        <div className="min-h-screen bg-gray-100">

            <nav className="bg-blue-950 text-white p-4">
                <h1 className="text-3xl font-black">ConectaFest</h1>
            </nav>

            <div className="max-w-5xl mx-auto bg-white mt-8 rounded-2xl shadow-lg overflow-hidden">

                <img
                    src={eventoSeleccionado.imagen}
                    className="w-full h-[500px] object-cover"
                />

                <div className="p-8">

                    <h2 className="text-5xl font-black">
                        {eventoSeleccionado.titulo}
                    </h2>

                    <p className="mt-4 text-gray-600">
                        {eventoSeleccionado.descripcion}
                    </p>

                    <div className="grid md:grid-cols-3 gap-6 mt-8">

                        <div className="bg-gray-100 p-4 rounded-xl">
                            <strong>Ubicación</strong>
                            <p>{eventoSeleccionado.lugar}</p>
                        </div>

                        <div className="bg-gray-100 p-4 rounded-xl">
                            <strong>Fecha</strong>
                            <p>{eventoSeleccionado.fecha}</p>
                        </div>

                        <div className="bg-gray-100 p-4 rounded-xl">
                            <strong>Calificación</strong>
                            <p>⭐ {eventoSeleccionado.rating}</p>
                        </div>

                    </div>

                    <h3 className="text-3xl font-bold mt-10">
                        Programa del Evento
                    </h3>

                    <ul className="mt-4 space-y-3">

                        {eventoSeleccionado.detalles.map((detalle, index) => (
                            <li key={index}>
                                • {detalle}
                            </li>
                        ))}

                    </ul>

                    <button
                        onClick={() => setEventoSeleccionado(null)}
                        className="mt-10 bg-blue-900 text-white px-6 py-3 rounded-lg"
                    >
                        Volver
                    </button>

                </div>

            </div>

        </div>
    );
}

return (

    <div className="min-h-screen bg-gray-100">

        <nav className="bg-blue-950 text-white shadow-lg">

            <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between">

                <h1 className="text-3xl font-black">
                    ConectaFest
                </h1>

                <div className="flex gap-6">

                    <a href="#inicio">Inicio</a>
                    <a href="#eventos">Eventos</a>
                    <a href="#mapa">Mapa</a>
                    <a href="#contacto">Contacto</a>

                </div>

            </div>

        </nav>

        <section id="inicio" className="text-center py-16">

            <h2 className="text-6xl font-black text-blue-950">
                ConectaFest
            </h2>

            <p className="mt-5 text-xl text-gray-600">
                Conectando jóvenes con conciertos,
                ferias, eventos culturales y hackatones.
            </p>

        </section>

        <section id="eventos" className="max-w-7xl mx-auto px-6 pb-12">

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">

                {eventos.map((evento, index) => (

                    <div
                        key={index}
                        onClick={() => setEventoSeleccionado(evento)}
                        className="bg-white rounded-2xl shadow-lg overflow-hidden cursor-pointer hover:scale-105 transition"
                    >

                        <img
                            src={evento.imagen}
                            className="w-full h-56 object-cover"
                        />

                        <div className="p-5">

                            <h3 className="text-2xl font-bold">
                                {evento.titulo}
                            </h3>

                            <p className="mt-3 text-gray-600">
                                {evento.descripcion}
                            </p>

                        </div>

                    </div>

                ))}

            </div>

        </section>

        <Juego />

        <Contacto />

        <footer className="bg-blue-950 text-white text-center py-8">

            <h3 className="text-2xl font-bold">
                ConectaFest
            </h3>

            <p className="mt-2">
                Plataforma de eventos juveniles del Perú
            </p>

        </footer>

    </div>

);


}

const root = ReactDOM.createRoot(
document.getElementById("root")
);

root.render(<App />);
