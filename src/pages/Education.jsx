import educationImage from "../assets/Education.jpg";

function Education() {
    return (
        <div className="bg-black text-white min-h-[calc(100vh-80px)]">
            {/* Education Section */}
            <section className="flex flex-col md:flex-row items-center justify-center px-10 py-16 gap-10">

                {/* Education Image */}
                <div>
                    <img
                        className="w-80 h-96 object-cover rounded-2xl shadow-lg border-2 border-red-500"
                        src={educationImage}
                        alt="Education"
                    />
                </div>

                {/* Education Content */}
                <div className="max-w-2xl space-y-6 text-lg">

                    <h1 className="text-4xl font-bold text-red-500 mb-6">
                        Education Details
                    </h1>

                    {/* Schooling */}
                    <div className="border-l-4 border-red-500 pl-4 py-1">
                        <h2 className="text-2xl font-semibold text-white">
                            Schooling
                        </h2>

                        <p className="text-gray-300">
                            St. Johns High School, Bantumilli
                        </p>
                    </div>

                    {/* Intermediate */}
                    <div className="border-l-4 border-red-500 pl-4 py-1">
                        <h2 className="text-2xl font-semibold text-white">
                            Intermediate
                        </h2>

                        <p className="text-gray-300">
                            Chennai Senior Secondary School, Chennai (Tamil Nadu)
                        </p>
                    </div>

                </div>

            </section>
        </div>
    );
}

export default Education;
