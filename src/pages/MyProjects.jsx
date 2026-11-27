
function MyProjects() {
    const projects = [
        {
            title: "STARSHIP 3D — Spaceship Experience",
            tech: "React • Three.js • React Three Fiber",
            status: "In Progress",
            description:
                "A cinematic 3D spaceship exploration experience featuring an immersive space environment and interactive spaceship concepts.",
            highlights: [
                "Cinematic space-themed interface",
                "Interactive 3D spaceship showroom concept",
                "Spaceship exploration experience",
                "React-based 3D development"
            ]
        },
        {
            title: "Prix — Price Tracking & Wishlist",
            tech: "React • JavaScript • Tailwind CSS",
            status: "Project",
            description:
                "Track products, manage personal wishlists, and monitor price changes efficiently.",
            highlights: [
                "Product tracking and wishlist management",
                "Clean, responsive user interface",
                "Interactive status updates"
            ]
        },
        {
            title: "Library Management System",
            tech: "React • SQL • PostgreSQL",
            status: "Project",
            description:
                "A system to manage books, student records, book issue and return cycles, and reservations.",
            highlights: [
                "Database management with PostgreSQL",
                "Book issue and return workflows",
                "SQL queries and stored procedures",
                "Structured database operations"
            ]
        },
        {
            title: "Industry Website",
            tech: "React • Tailwind CSS",
            status: "Project",
            description:
                "A modern, responsive business website designed to present industry services and information.",
            highlights: [
                "Responsive layout across devices",
                "Modern user interface",
                "Component-driven design",
                "Clean website structure"
            ]
        }
    ];

    return (
        <div className="bg-black text-white min-h-[calc(100vh-80px)] px-6 py-12">
            <div className="max-w-6xl mx-auto">

                {/* Page Heading */}
                <h1 className="text-4xl md:text-5xl font-bold text-red-500 text-center mb-4">
                    My Projects
                </h1>

                <p className="text-gray-400 text-center mb-12 max-w-2xl mx-auto">
                    A collection of my development projects showcasing
                    frontend development, database management,
                    interactive applications, and 3D web experiences.
                </p>

                {/* Projects Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">

                    {projects.map((project, idx) => (
                        <div
                            key={idx}
                            className="bg-neutral-900 border-2 border-red-500/60 hover:border-red-500 rounded-2xl p-6 flex flex-col justify-between transition-all duration-300 hover:scale-[1.02] shadow-lg hover:shadow-red-500/20"
                        >
                            <div>
                                {/* Project Title */}
                                <h2 className="text-2xl font-bold mb-3 text-white">
                                    {project.title}
                                </h2>

                                {/* Project Status */}
                                <span
                                    className={`inline-block text-xs font-semibold px-3 py-1 rounded-full mb-4 border ${project.status === "In Progress"
                                        ? "bg-yellow-500/10 text-yellow-400 border-yellow-500/30"
                                        : "bg-red-500/10 text-red-400 border-red-500/30"
                                        }`}
                                >
                                    {project.status}
                                </span>

                                {/* Technologies */}
                                <div className="mb-4">
                                    <span className="inline-block bg-red-500/10 text-red-400 text-sm font-medium px-3 py-1 rounded-full border border-red-500/30">
                                        {project.tech}
                                    </span>
                                </div>

                                {/* Description */}
                                <p className="text-gray-300 mb-6 leading-relaxed">
                                    {project.description}
                                </p>

                                {/* Project Highlights */}
                                <ul className="space-y-2 mb-6">
                                    {project.highlights.map((item, i) => (
                                        <li
                                            key={i}
                                            className="text-sm text-gray-400 flex items-start"
                                        >
                                            <span className="text-red-500 mr-2">
                                                ▹
                                            </span>
                                            <span>{item}</span>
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
