
import { useRef, useState } from "react";
import emailjs from "@emailjs/browser";

function Contact() {
    const form = useRef();

    const [status, setStatus] = useState("");
    const [loading, setLoading] = useState(false);


    const sendEmail = (e) => {
        e.preventDefault();

        if (["service_4r6zvny","template_4w8416i","1krr_YWDhlPosgeUo"].some(id => id.startsWith("YOUR_"))) {
          setStatus("Please configure EmailJS IDs.");
          setLoading(false);
          return;
        }
        setLoading(true);
        setStatus("");

        emailjs
            .sendForm(
                "service_4r6zvny",
                "template_4w8416i",
                form.current,
                {
                    publicKey: "1krr_YWDhlPosgeUo",
                }
            )
            .then(() => {
                setStatus("Message sent successfully!");
                form.current.reset();
            })
            .catch(() => {
                setStatus("Failed to send message. Please try again.");
            })
            .finally(() => {
                setLoading(false);
            });
    };

    return (
        <div className="bg-black text-white min-h-[calc(100vh-80px)] px-6 py-16">

            <div className="max-w-3xl mx-auto">

                <h1 className="text-4xl md:text-5xl font-bold text-gray-200 text-center mb-4">
                    Let's Connect
                </h1>

                <p className="text-gray-400 text-center mb-10">
                    Have a question or an opportunity?
                    Send me a message.
                </p>

                <form
                    ref={form}
                    onSubmit={sendEmail}
                    className="bg-neutral-900 border border-red-500/40 rounded-2xl p-6 md:p-10 space-y-6"
                >

                    <div>
                        <label className="block text-gray-300 mb-2">
                            Your Name
                        </label>

                        <input
                            type="text"
                            name="from_name"
                            required
                            placeholder="Enter your name"
                            className="w-full bg-black border border-gray-700 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-red-500"
                        />
                    </div>

                    <div>
                        <label className="block text-gray-300 mb-2">
                            Your Email
                        </label>

                        <input
                            type="email"
                            name="reply_to"
                            required
                            placeholder="Enter your email"
                            className="w-full bg-black border border-gray-700 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-red-500"
                        />
                    </div>

                    <div>
                        <label className="block text-gray-300 mb-2">
                            Subject
                        </label>

                        <input
                            type="text"
                            name="subject"
                            required
                            placeholder="Enter the subject"
                            className="w-full bg-black border border-gray-700 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-red-500"
                        />
                    </div>

                    <div>
                        <label className="block text-gray-300 mb-2">
                            Message
                        </label>

                        <textarea
                            name="message"
                            required
                            rows="6"
                            placeholder="Write your message here..."
                            className="w-full bg-black border border-gray-700 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-red-500 resize-none"
                        />
                    </div>

                    <button
                        type="submit"
                        disabled={loading}
                        className="w-full bg-red-500 hover:bg-red-600 disabled:opacity-50 text-white font-semibold py-3 rounded-lg transition duration-300"
                    >
                        {loading ? "Sending..." : "Send Message"}
                    </button>

                    {status && (
                        <p className="text-center text-sm text-red-400">
                            {status}
                        </p>
                    )}

                </form>

            </div>
        </div>
    );
}

export default Contact;
