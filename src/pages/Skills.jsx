import skillsImage from "../assets/skills.jpg";

function Skills() {
    return (
        <div className="bg-black text-white min-h-[calc(100vh-80px)]">
            {/* Skills Section */}
            <section className="flex flex-col md:flex-row items-center justify-center px-10 py-16 gap-10">

                {/* Skills Image */}
                <img
                    className="w-80 h-96 object-cover rounded-2xl shadow-lg border-2 border-red-500"
                    src={skillsImage}
                    alt="Skills"
                />

                {/* Skills Content */}
                <div className="max-w-2xl space-y-4 text-lg">

                    <h1 className="text-4xl font-bold text-red-500 mb-6">
                        Skills
                    </h1>

                    <p>
                        <strong className="text-red-400">Frontend Development:</strong>{" "}
                        HTML, CSS, Tailwind CSS, React, Responsive Web Design
                    </p>

                    <p>
                        <strong className="text-red-400">JavaScript Development:</strong>{" "}
                        DOM Manipulation, ES6+, Array Methods, Event Handling
                    </p>

                    <p>
                        <strong className="text-red-400">Database Management:</strong>{" "}
                        SQL, PostgreSQL
                    </p>

                    <p>
                        <strong className="text-red-400">Backend Logic:</strong>{" "}
                        Writing PL/pgSQL Functions & Business Logic Implementation
                    </p>

                    <p>
                        <strong className="text-red-400">Problem Solving:</strong>{" "}
                        Debugging Code, Python, Logical Thinking
                    </p>

                    <p>
                        <strong className="text-red-400">Version Control & Tools:</strong>{" "}
                        Git, GitHub, VS Code
                    </p>

                    <p>
                        <strong className="text-red-400">Other:</strong>{" "}
                        Linux
                    </p>

                </div>

            </section>
        </div>
    );
}

export default Skills;
