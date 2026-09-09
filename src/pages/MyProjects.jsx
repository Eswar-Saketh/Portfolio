function MyProjects() {
    const projects = [
        {
            title: "Prix — Price Tracking & Wishlist",
            tech: "React • JavaScript • Tailwind CSS",
            description: "Track products, manage personal wishlists, and monitor price changes efficiently.",
            highlights: ["Product tracking & wishlist management", "Clean, responsive user interface", "Interactive status updates"]
        },
        {
            title: "Library Management System",
            tech: "React • SQL • PostgreSQL",
            description: "A complete system to manage books, student records, issue/return cycles, and reservations.",
            highlights: ["Database management with PostgreSQL", "Automated book issue & return workflows", "Structured query & stored procedure integration"]
        },
        {
            title: "Industry Website",
            tech: "React • Tailwind CSS",
            description: "A modern, high-performance responsive business website designed for industry clients.",
            highlights: ["Responsive layout across all devices", "Modern aesthetics and fast load times", "Component-driven design"]
        }
    ];

    return (
        <div className="bg-black text-white min-h-[calc(100vh-80px)] px-6 py-12">
            <div className="max-w-6xl mx-auto">

                <h1 className="text-4xl md:text-5xl font-bold text-red-500 text-center mb-4">
                    My Projects
                </h1>
                <p className="text-gray-400 text-center mb-12 max-w-2xl mx-auto">
                    Here are some of the key projects I have built, showcasing full-stack development, database architecture, and responsive frontend design.
                </p>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {projects.map((project, idx) => (
                        <div
                            key={idx}
                            className="bg-neutral-900 border-2 border-red-500/60 hover:border-red-500 rounded-2xl p-6 flex flex-col justify-between transition-all duration-300 hover:scale-[1.02] shadow-lg hover:shadow-red-500/20"
                        >
                            <div>
                                <h2 className="text-2xl font-bold mb-3 text-white">
                                    {project.title}
                                </h2>

                                <div className="inline-block bg-red-500/10 text-red-400 text-sm font-medium px-3 py-1 rounded-full mb-4 border border-red-500/30">
                                    {project.tech}
                                </div>

                                <p className="text-gray-300 mb-6 leading-relaxed">
                                    {project.description}
                                </p>

                                <ul className="space-y-2 mb-6">
                                    {project.highlights.map((item, i) => (
                                        <li key={i} className="text-sm text-gray-400 flex items-center">
                                            <span className="text-red-500 mr-2">▹</span> {item}
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        </div>
                    ))}
                </div>

            </div>
        </div>
    );
}

export default MyProjects;
