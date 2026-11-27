
import { Link } from "react-router-dom";

function Footer() {
    const email = "eswarsakethm@gmail.com";

    return (
        <footer className="bg-neutral-950 text-white border-t border-red-500/30 px-6 py-10">

            <div className="max-w-6xl mx-auto text-center">

                <h2 className="text-3xl font-bold text-red-500 mb-3">
                    Let's Connect
                </h2>

                <p className="text-gray-400 mb-6">
                    Have a project, opportunity, or just want to say hello?
                    Feel free to contact me.
                </p>

                <Link
                    to="/contact"
                    className="inline-block px-6 py-3 bg-red-500 text-white font-semibold rounded-lg hover:bg-red-600 transition duration-300"
                >
                    Contact Me
                </Link>

                <div className="mt-6">
                    <a
                        href={`mailto:${email}`}
                        className="text-red-400 hover:text-red-500 transition"
                    >
                        {email}
                    </a>
                </div>

                <div className="border-t border-white/10 mt-8 pt-6">
                    <p className="text-gray-500 text-sm">
                        © {new Date().getFullYear()} Eswar Saketh Maturi.
                        All rights reserved.
                    </p>
                </div>

            </div>

        </footer>
    );
}

export default Footer;
