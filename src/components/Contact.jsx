import React, { useState } from "react";
import { Mail, Phone, MapPin, Send, CheckCircle } from "lucide-react";

const Contact = () => {
    const [formData, setFormData] = useState({
        name: "",
        email: "",
        subject: "",
        message: "",
    });
    const [isSubmitted, setIsSubmitted] = useState(false);
    const [result, setResult] = useState("");

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value,
        });
    };

    const onSubmit = async (event) => {
        event.preventDefault();
        setResult("Sending....");
        const formData = new FormData(event.target);

        formData.append("access_key", "89d1bd8c-3b93-4575-aaba-9990e16e3bf2");

        const response = await fetch("https://api.web3forms.com/submit", {
            method: "POST",
            body: formData
        });

        const data = await response.json();

        if (data.success) {
            setResult("Form Submitted Successfully");
            setIsSubmitted(true);
            event.target.reset();
        } else {
            console.log("Error", data);
            setResult(data.message);
        }
    };

    const contactInfo = [
        {
            icon: <Mail className="w-6 h-6" />,
            title: "Email",
            content: "nayakkshitish171@gmail.com",
            href: "mailto:nayakkshitish171@gmail.com",
        },
        {
            icon: <Phone className="w-6 h-6" />,
            title: "Phone",
            content: "+91-8260031014",
            href: "tel:+918260031014",
        },
        {
            icon: <MapPin className="w-6 h-6" />,
            title: "Location",
            content: "Bhubaneswar",
            href: "#",
        },
    ];

    return (
        <section
            id="contact"
            className="py-20 bg-gradient-to-br from-blue-50 to-teal-50"
        >
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center mb-16">
                    <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
                        Get In Touch
                    </h2>
                    <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                        I'm always interested in new opportunities and collaborations.
                        Let's connect!
                    </p>
                </div>

                <div className="grid lg:grid-cols-2 gap-12">
                    {/* Contact Information */}
                    <div className="space-y-8">
                        <div>
                            <h3 className="text-2xl font-bold text-gray-900 mb-6">
                                Let's Start a Conversation
                            </h3>
                            <p className="text-gray-600 leading-relaxed mb-8">
                                Whether you have a project in mind, want to discuss
                                opportunities, or just want to say hello, I'd love to hear from
                                you. I typically respond within 24 hours.
                            </p>
                        </div>

                        <div className="space-y-6">
                            {contactInfo.map((info, index) => (
                                <a
                                    key={index}
                                    href={info.href}
                                    className="flex items-center p-4 bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow duration-300 group"
                                >
                                    <div className="text-blue-600 mr-4 group-hover:scale-110 transition-transform duration-200">
                                        {info.icon}
                                    </div>
                                    <div>
                                        <h4 className="font-semibold text-gray-900 mb-1">
                                            {info.title}
                                        </h4>
                                        <p className="text-gray-600">{info.content}</p>
                                    </div>
                                </a>
                            ))}
                        </div>

                        <div className="bg-white rounded-xl p-6 shadow-md">
                            <h4 className="font-bold text-gray-900 mb-3">
                                Why Work With Me?
                            </h4>
                            <ul className="space-y-2 text-gray-600">
                                <li className="flex items-center">
                                    <CheckCircle size={16} className="text-green-500 mr-2" />
                                    Quick turnaround on projects
                                </li>
                                <li className="flex items-center">
                                    <CheckCircle size={16} className="text-green-500 mr-2" />
                                    Modern, responsive designs
                                </li>
                                <li className="flex items-center">
                                    <CheckCircle size={16} className="text-green-500 mr-2" />
                                    Clean, maintainable code
                                </li>
                                <li className="flex items-center">
                                    <CheckCircle size={16} className="text-green-500 mr-2" />
                                    Excellent communication
                                </li>
                            </ul>
                        </div>
                    </div>

                    {/* Contact Form */}
                    <div className="bg-white rounded-2xl p-8 shadow-lg">
                        {isSubmitted ? (
                            <div className="text-center py-12">
                                <CheckCircle
                                    size={64}
                                    className="text-green-500 mx-auto mb-4"
                                />
                                <h3 className="text-2xl font-bold text-gray-900 mb-2">
                                    Message Sent!
                                </h3>
                                <p className="text-gray-600">
                                    Thank you for reaching out. I'll get back to you soon!
                                </p>
                            </div>
                        ) : (
                            <form onSubmit={onSubmit} className="space-y-6">
                                <div className="grid md:grid-cols-2 gap-6">
                                    <div>
                                        <label
                                            htmlFor="name"
                                            className="block text-sm font-medium text-gray-700 mb-2"
                                        >
                                            Full Name
                                        </label>
                                        <input
                                            type="text"
                                            id="name"
                                            name="name"
                                            value={formData.name}
                                            onChange={handleChange}
                                            required
                                            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200"
                                            placeholder="Your name"
                                        />
                                    </div>

                                    <div>
                                        <label
                                            htmlFor="email"
                                            className="block text-sm font-medium text-gray-700 mb-2"
                                        >
                                            Email Address
                                        </label>
                                        <input
                                            type="email"
                                            id="email"
                                            name="email"
                                            value={formData.email}
                                            onChange={handleChange}
                                            required
                                            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200"
                                            placeholder="your.email@example.com"
                                        />
                                    </div>
                                </div>

                                <div>
                                    <label
                                        htmlFor="subject"
                                        className="block text-sm font-medium text-gray-700 mb-2"
                                    >
                                        Subject
                                    </label>
                                    <input
                                        type="text"
                                        id="subject"
                                        name="subject"
                                        value={formData.subject}
                                        onChange={handleChange}
                                        required
                                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200"
                                        placeholder="What's this about?"
                                    />
                                </div>

                                <div>
                                    <label
                                        htmlFor="message"
                                        className="block text-sm font-medium text-gray-700 mb-2"
                                    >
                                        Message
                                    </label>
                                    <textarea
                                        id="message"
                                        name="message"
                                        value={formData.message}
                                        onChange={handleChange}
                                        required
                                        rows="6"
                                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 resize-none"
                                        placeholder="Tell me about your project or question..."
                                    />
                                </div>

                                <button
                                    type="submit"
                                    className="w-full bg-gradient-to-r from-blue-600 to-blue-700 text-white px-8 py-4 rounded-lg hover:from-blue-700 hover:to-blue-800 transition-all duration-300 transform hover:scale-105 shadow-lg font-medium flex items-center justify-center"
                                >
                                    <Send size={20} className="mr-2" />
                                    Send Message
                                </button>

                                {/* Feedback Message */}
                                {result && (
                                    <p className="text-center text-sm text-gray-600 mt-4">
                                        {result}
                                    </p>
                                )}
                            </form>
                        )}
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Contact;
