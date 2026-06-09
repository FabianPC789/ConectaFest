function Navbar() {
return (


    <nav className="bg-principal text-white shadow-lg">

        <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">

            <div>

                <h1 className="text-3xl font-black">
                    ConectaFest
                </h1>

                <p className="text-sm text-gray-300">
                    Eventos Juveniles del Perú
                </p>

            </div>

            <div className="flex gap-6 font-semibold">

                <a href="#inicio">
                    Inicio
                </a>

                <a href="#eventos">
                    Eventos
                </a>

                <a href="#contacto">
                    Contacto
                </a>
                
                <a href="#juego">
                    Juego
                </a>

            </div>

        </div>

    </nav>

);


}
