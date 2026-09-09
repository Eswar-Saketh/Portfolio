import contactImage from "../assets/contact.jpg";

function Contact() {
    return (
        <div className="bg-black text-white min-h-[calc(100vh-80px)]">
            {/* Contact Section */}
            <section className="flex flex-col md:flex-row items-center justify-center px-10 py-16 gap-10">

                {/* Contact Image */}
                <div>
                    <img
                        className="w-80 h-96 object-cover rounded-2xl shadow-lg border-2 border-red-500"
                        src={contactImage}
                        alt="Contact"
                    />
                </div>

                {/* Contact Content */}
                <div className="max-w-2xl space-y-5 text-lg">

                    <h1 className="text-4xl font-bold text-red-500 mb-6">
                        Contact Info
                    </h1>

                    <div className="space-y-3">
                        <p>
                            <strong className="text-red-400">Email:</strong>{" "}
                            <a href="mailto:eswarsakethm@gmail.com" className="text-gray-300 hover:text-red-400 underline ml-1">
                                eswarsakethm@gmail.com
                            </a>
                        </p>

                        <p>
                            <strong className="text-red-400">Phone:</strong>{" "}
                            <a href="tel:+917382645455" className="text-gray-300 hover:text-red-400 ml-1">
                                +91 7382645455
                            </a>
                        </p>

                        <p>
                            <strong className="text-red-400">Location:</strong>{" "}
                            <span className="text-gray-300 ml-1">Hyderabad, India</span>
                        </p>
                    </div>

                </div>

            </section>
        </div>
    );
}

export default Contact;
