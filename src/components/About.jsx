import React from 'react';
import { Code, Palette, Server, Smartphone } from 'lucide-react';

const About = () => {
    const skills = [
        {
            category: 'Frontend',
            icon: <Code className="w-6 h-6" />,
            technologies: ['React', 'TypeScript', 'Tailwind CSS', 'Next.js']
        },
        {
            category: 'Backend',
            icon: <Server className="w-6 h-6" />,
            technologies: ['Node.js', 'Express', 'Python', 'PostgreSQL']
        },
        {
            category: 'Mobile',
            icon: <Smartphone className="w-6 h-6" />,
            technologies: ['React Native', 'Flutter', 'iOS', 'Android']
        },
        {
            category: 'Design',
            icon: <Palette className="w-6 h-6" />,
            technologies: ['Figma', 'Adobe XD', 'UI/UX', 'Prototyping']
        }
    ];

    return (
        <section id="about" className="py-20 bg-white">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center mb-16">
                    <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
                        About Me
                    </h2>
                    <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                        Learn more about my journey, skills, and what drives my passion for technology
                    </p>
                </div>

                <div className="grid lg:grid-cols-2 gap-12 items-center">
                    <div>
                        <div className="w-full h-80 bg-gradient-to-br from-blue-100 to-teal-100 rounded-2xl flex items-center justify-center mb-8 lg:mb-0">
                            <div className="w-48 h-48 bg-gradient-to-r from-blue-500 to-teal-400 rounded-full flex items-center justify-center shadow-2xl">
  <img
    className="w-48 h-48 rounded-full object-cover"
    src="https://media.licdn.com/dms/image/v2/D5603AQFXWex3ynbaXA/profile-displayphoto-shrink_100_100/B56ZQCZJ4VGQAU-/0/1735206937714?e=1758153600&v=beta&t=XsW2ULUg-8BiS_fT1am7DJVuL92bSxFMdv2i_sBjzBw"
    alt="photo"
  />
  
</div>

                        </div>
                    </div>

                    <div className="space-y-6">
                        <h3 className="text-2xl font-bold text-gray-900 mb-4">
                            Passionate Developer & Lifelong Learner
                        </h3>

                        <p className="text-gray-600 leading-relaxed">
                            I'm a dedicated Computer Science student with a deep passion for creating innovative
                            digital solutions. My journey in technology began with curiosity and has evolved into
                            a commitment to building applications that make a positive impact.
                        </p>

                        <p className="text-gray-600 leading-relaxed">
                            When I'm not coding, you'll find me exploring new technologies, contributing to
                            open-source projects, or mentoring fellow students. I believe in continuous learning
                            and staying at the forefront of technological advancement.
                        </p>

                        <div className="grid grid-cols-2 gap-6 mt-8">
                            {skills.map((skill, index) => (
                                <div key={index} className="bg-gray-50 rounded-xl p-6 hover:bg-blue-50 transition-colors duration-300">
                                    <div className="flex items-center mb-3">
                                        <div className="text-blue-600 mr-3">
                                            {skill.icon}
                                        </div>
                                        <h4 className="font-semibold text-gray-900">
                                            {skill.category}
                                        </h4>
                                    </div>
                                    <div className="space-y-1">
                                        {skill.technologies.map((tech, techIndex) => (
                                            <span key={techIndex} className="inline-block bg-white text-gray-700 text-sm px-3 py-1 rounded-full mr-2 mb-1">
                                                {tech}
                                            </span>
                                        ))}
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default About;
