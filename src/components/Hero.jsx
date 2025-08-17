import React from 'react';
import { ArrowDown, Github, Linkedin, Mail } from 'lucide-react';

const Hero = () => {
  return (
    <section
      id="home"
      className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 via-white to-teal-50"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="text-center">
          <div className="mb-8">
         <div className="w-32 h-32 mx-auto mb-6 rounded-full bg-gradient-to-r from-blue-500 to-teal-400 flex items-center justify-center shadow-2xl">
  <img
    className="w-32 h-32 rounded-full object-cover"
    src="https://media.licdn.com/dms/image/v2/D5603AQFXWex3ynbaXA/profile-displayphoto-shrink_100_100/B56ZQCZJ4VGQAU-/0/1735206937714?e=1758153600&v=beta&t=XsW2ULUg-8BiS_fT1am7DJVuL92bSxFMdv2i_sBjzBw"
    alt="photo"
  />
</div>

          </div>

          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-gray-900 mb-6 leading-tight">
            Hi, I'm{' '}
            <span className="bg-gradient-to-r from-blue-600 to-teal-500 bg-clip-text text-transparent">
              Kshitish Nayak
            </span>
          </h1>

          <p className="text-xl sm:text-2xl text-gray-600 mb-8 max-w-3xl mx-auto leading-relaxed">
            Computer Science Student & Full-Stack Developer
          </p>

          <p className="text-lg text-gray-500 mb-12 max-w-2xl mx-auto leading-relaxed">
            Passionate about creating innovative solutions and beautiful user experiences.
            Currently pursuing my degree while building real-world applications.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
            <button
              className="bg-gradient-to-r from-blue-600 to-blue-700 text-white px-8 py-4 rounded-full hover:from-blue-700 hover:to-blue-800 transition-all duration-300 transform hover:scale-105 shadow-lg font-medium"
              onClick={() => {
                document.querySelector('#projects')?.scrollIntoView({
                  behavior: 'smooth',
                });
              }}
            >
              View My Work
            </button>
            <button
              className="border-2 border-gray-300 text-gray-700 px-8 py-4 rounded-full hover:border-blue-600 hover:text-blue-600 transition-all duration-300 font-medium"
              onClick={() => {
                document.querySelector('#contact')?.scrollIntoView({
                  behavior: 'smooth',
                });
              }}
            >
              Get In Touch
            </button>
          </div>

          <div className="flex justify-center space-x-6 mb-16">
            <a
              href="https://github.com/kshitish-123"
              className="text-gray-600 hover:text-blue-600 transition-colors duration-200"
            >
              <Github size={24} />
            </a>
            <a
              href="https://www.linkedin.com/in/kshitish-nayak-a116a82a9/?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app"
              className="text-gray-600 hover:text-blue-600 transition-colors duration-200"
            >
              <Linkedin size={24} />
            </a>
            <a
              href="https://mail.google.com/mail/u/0/#inbox"
              className="text-gray-600 hover:text-blue-600 transition-colors duration-200"
            >
              <Mail size={24} />
            </a>
          </div>

          <div className="animate-bounce">
            <ArrowDown
              size={32}
              className="mx-auto text-gray-400 cursor-pointer hover:text-blue-600 transition-colors duration-200"
              onClick={() => {
                document.querySelector('#about')?.scrollIntoView({
                  behavior: 'smooth',
                });
              }}
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
