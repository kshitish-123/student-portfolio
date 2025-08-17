import React from 'react';
import { Github, Linkedin, Mail, Heart } from 'lucide-react';

const Footer = () => {
    const currentYear = new Date().getFullYear();

    return (
        <footer className="bg-gray-900 text-white py-12">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid md:grid-cols-3 gap-8 mb-8">
                    <div>
                        <div className="text-2xl font-bold bg-gradient-to-r from-blue-400 to-teal-400 bg-clip-text text-transparent mb-4">
                         Kshitish Nayak
                        </div>
                        <p className="text-gray-300 leading-relaxed">
                            Computer Science Student & Full-Stack Developer passionate about
                            creating innovative solutions and beautiful user experiences.
                        </p>
                    </div>

                    <div>
                        <h3 className="text-lg font-semibold mb-4">Quick Links</h3>
                        <ul className="space-y-2">
                            {['Home', 'About', 'Projects', 'Experience', 'Contact'].map((item) => (
                                <li key={item}>
                                    <a
                                        href={`#${item.toLowerCase()}`}
                                        className="text-gray-300 hover:text-white transition-colors duration-200"
                                        onClick={(e) => {
                                            e.preventDefault();
                                            document.querySelector(`#${item.toLowerCase()}`)?.scrollIntoView({
                                                behavior: 'smooth'
                                            });
                                        }}
                                    >
                                        {item}
                                    </a>
                                </li>
                            ))}
                        </ul>
                    </div>

                    <div>
                        <h3 className="text-lg font-semibold mb-4">Connect With Me</h3>
                        <div className="flex space-x-4 mb-4">
                            <a
                                href="https://github.com/kshitish-123"
                                className="text-gray-300 hover:text-white transition-colors duration-200 transform hover:scale-110"
                            >
                                <Github size={24} />
                            </a>
                            <a
              href="https://www.linkedin.com/in/kshitish-nayak-a116a82a9/?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app"
                                
                                className="text-gray-300 hover:text-white transition-colors duration-200 transform hover:scale-110"
                            >
                                <Linkedin size={24} />
                            </a>
                            <a
              href="https://mail.google.com/mail/u/0/#inbox"
                        
                                className="text-gray-300 hover:text-white transition-colors duration-200 transform hover:scale-110"
                            >
                                <Mail size={24} />
                            </a>
                        </div>
                        <p className="text-gray-300 text-sm">
                            Feel free to reach out for collaborations or just to say hello!
                        </p>
                    </div>
                </div>

                <div className="border-t border-gray-800 pt-8">
                    <div className="flex flex-col md:flex-row justify-between items-center">
                        <p className="text-gray-300 text-sm mb-4 md:mb-0">
                            © {currentYear} Kshitish Nayak. All rights reserved.
                        </p>
                        <p className="text-gray-300 text-sm flex items-center">
                            Made with <Heart size={16} className="text-red-500 mx-1" /> and React
                        </p>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
