function Eventos() {

    return (

        <section className="max-w-7xl mx-auto px-6 py-10">

            <h2 className="text-5xl font-black text-center text-principal mb-12">
                Eventos Destacados
            </h2>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">

                {eventos.map((evento, index) => (

                    <div
                        key={index}
                        className="bg-white rounded-2xl overflow-hidden shadow-lg hover:scale-105 transition duration-300"
                    >

                        <img
                            src={evento.imagen}
                            alt={evento.titulo}
                            className="w-full h-64 object-cover"
                        />

                        <div className="p-5">

                            <h3 className="text-2xl font-bold">
                                {evento.titulo}
                            </h3>

                            <p className="mt-3 text-gray-600">
                                {evento.descripcion}
                            </p>

                            <div className="mt-5 flex justify-between">

                                <span className="bg-green-100 text-green-700 px-3 py-1 rounded-full">
                                    {evento.lugar}
                                </span>

                                <span className="bg-yellow-100 px-3 py-1 rounded-full">
                                    ⭐ {evento.rating}
                                </span>

                            </div>

                        </div>

                    </div>

                ))}

            </div>

        </section>

    );

}