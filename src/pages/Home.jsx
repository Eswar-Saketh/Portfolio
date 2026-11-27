import { useEffect, useState } from "react";
import mesImage from "../assets/MES.jpeg";

function Home() {
    const text = "Eswar Saketh Maturi";
    const [displayText, setDisplayText] = useState("");

    useEffect(() => {
        let index = 0;

        const typing = setInterval(() => {
            if (index < text.length) {
                setDisplayText(text.substring(0, index + 1));
                index++;
            } else {
                clearInterval(typing);
            }
        }, 100);

        return () => clearInterval(typing);
    }, []);

    return (
        <div className="bg-black text-white min-h-[calc(100vh-80px)]">


            {/* Home Section */}
            <section className="flex flex-col md:flex-row items-center justify-center px-10 py-16 gap-10">

                {/* Profile Image */}
                <div className="rounded-full overflow-hidden border-4 border-red-500">
                    <img
                        className="w-80 h-96 object-cover"
                        src={mesImage}
                        alt="Eswar"
                    />
                </div>

                {/* Content */}
                <div className="max-w-2xl space-y-4">

                    <h1 className="text-5xl font-bold">
                        Hi, It's
                    </h1>

                    <h2 className="text-red-500 text-5xl md:text-6xl font-bold">
                        {displayText}
                        <span className="animate-pulse"></span>
                    </h2>

                    <h3 className="text-3xl font-semibold">
                        I'm a Full Stack Developer
                    </h3>

                    <p>
                        I am a passionate web developer who loves building responsive
                        and user-friendly websites.
                    </p>

                    <p>
                        I specialize in  JavaScript, python, React, DevOps, Linux,
                        and modern frameworks to create clean and efficient digital
                        experiences.
                    </p>
                    <p className="text-gray-400 text-center">
                    </p>

                    <p>
                        Learning and building projects using python, JavaScript,
                        Tailwind CSS, PostgreSQL, React, DevOps, Git, GitHub,
                        and modern web technologies.
                    </p>

                    <p>
                        I am currently learning DSA, Python, and Networking.
                    </p>



                    {/* Social Links */}
                    <div className="flex gap-6 text-3xl pt-4">

                        <a
                            href="https://linkedin.com"
                            target="_blank"
                            rel="noopener noreferrer"
                        >
                            <i className="fa-brands fa-linkedin hover:text-blue-500"></i>
                        </a>

                        <a
                            href="https://github.com"
                            target="_blank"
                            rel="noopener noreferrer"
                        >
                            <i className="fa-brands fa-github hover:text-gray-400"></i>
                        </a>

                        <a
                            href="https://instagram.com"
                            target="_blank"
                            rel="noopener noreferrer"
                        >
                            <i className="fa-brands fa-instagram hover:text-pink-500"></i>
                        </a>

                        <a
                            href="https://twitter.com"
                            target="_blank"
                            rel="noopener noreferrer"
                        >
                            <i className="fa-brands fa-twitter hover:text-blue-400"></i>
                        </a>

                    </div>

                </div>

            </section>

        </div>
    );
}

export default Home;