import React from 'react';
import { Calendar, MapPin, Award } from 'lucide-react';

const Experience = () => {
    const education = [
        {
            degree: 'Bachelor of Technology in Computer Science',
            school: 'Gandhi engineering college',
            location: 'Bhubaneswar',
            period: '2022 - Present',
            gpa: '8.5/10',
            description: 'Relevant coursework: Data Structures, Algorithms, Web Development, Database Systems, Machine Learning'
        },
        {
        degree: 'Odisha Council of Higher Secondary School',
            school: 'Jhadeswar +2 residental college',
            location: 'Balsore',
            period: '2010 - 2022',
            Marks:85.17,
            description: 'Valedictorian, Computer Science Club President, National Honor Society'
        },
        {
            degree: 'Higer secondary School',
            school: 'Podadiha High School',
            location: 'Balsore',
            period: '2019 - 2020',
            Marks:76.50,
            description: 'Valedictorian, Computer Science Club President, National Honor Society'
        }
    ];

    const experience = [
     {
  title: 'Python Java Intern',
  company: 'Ybi Foundation',
  location: 'Delhi',
  period: 'Jun 2024 - Aug 2024',
  description:
    'Worked as a Python and Java development intern, contributing to backend modules, automation scripts, and improving application performance.',
  achievements: [
    'Developed and optimized Python scripts for data processing and automation',
    'Built and debugged Java modules for core application features',
    'Collaborated with the team to integrate APIs and improve system reliability',
  ],
},

       {
  title: 'Angular Developer',
  company: 'Infosys',
  location: 'Bhubaneswar',
  period: 'Jun 2 – Jun 30',
  description:
    'Worked on developing and maintaining web applications using Angular. Assisted in implementing UI components, debugging issues, and optimizing application performance.',
  achievements: [
    'Developed responsive UI components using Angular and TypeScript',
    'Integrated RESTful APIs and improved data handling efficiency',
    'Fixed critical bugs and enhanced application stability within deadlines',
  ],
},
        {
            title: 'MERN stack development',
            company: 'Seeree institude pvt.ltd',
            location: 'Bhubaneswar',
            period: 'july- Present',
            description: 'Build custom websites and web applications for small businesses and startups using modern web technologies.',
            achievements: ['Completed 10+ projects', 'Maintained 100% client satisfaction', 'Generated $15k+ in revenue']
        }
    ];

    const certifications = [
        'java programming certified',
        'angular Certified',
        ' React Developer Certificate',
        'TATA simulation certificate'
    ];

    return (
        <section id="experience" className="py-20 bg-white">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center mb-16">
                    <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
                        Education & Experience
                    </h2>
                    <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                        My academic journey and professional experience in technology
                    </p>
                </div>

                <div className="grid lg:grid-cols-2 gap-12">
{/* Education */}

                    <div>
                        <h3 className="text-2xl font-bold text-gray-900 mb-8 flex items-center">
                            <Award className="mr-3 text-blue-600" />
                            Education
                        </h3>

                        <div className="space-y-6">
                            {education.map((edu, index) => (
                                <div key={index} className="bg-blue-50 rounded-xl p-6 border-l-4 border-blue-600">
                                    <h4 className="text-lg font-bold text-gray-900 mb-2">
                                        {edu.degree}
                                    </h4>
                                    <div className="text-blue-600 font-semibold mb-2">
                                        {edu.school}
                                    </div>
                                    <div className="flex flex-col sm:flex-row sm:items-center text-gray-600 text-sm mb-3 gap-2">
                                        <div className="flex items-center">
                                            <MapPin size={16} className="mr-1" />
                                            {edu.location}
                                        </div>
                                        <div className="flex items-center">
                                            <Calendar size={16} className="mr-1" />
                                            {edu.period}
                                        </div>
                                    </div>
                                    <div className="text-sm text-gray-500 mb-2">
                                        GPA: {edu.gpa}
                                    </div>
                                    <p className="text-gray-700 leading-relaxed">
                                        {edu.description}
                                    </p>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Experience */}
                    <div>
                        <h3 className="text-2xl font-bold text-gray-900 mb-8">
                            Work Experience
                        </h3>

                        <div className="space-y-6">
                            {experience.map((exp, index) => (
                                <div key={index} className="bg-gray-50 rounded-xl p-6 border-l-4 border-teal-500">
                                    <h4 className="text-lg font-bold text-gray-900 mb-2">
                                        {exp.title}
                                    </h4>
                                    <div className="text-teal-600 font-semibold mb-2">
                                        {exp.company}
                                    </div>
                                    <div className="flex flex-col sm:flex-row sm:items-center text-gray-600 text-sm mb-3 gap-2">
                                        <div className="flex items-center">
                                            <MapPin size={16} className="mr-1" />
                                            {exp.location}
                                        </div>
                                        <div className="flex items-center">
                                            <Calendar size={16} className="mr-1" />
                                            {exp.period}
                                        </div>
                                    </div>
                                    <p className="text-gray-700 leading-relaxed mb-3">
                                        {exp.description}
                                    </p>
                                    <ul className="list-disc list-inside text-sm text-gray-600 space-y-1">
                                        {exp.achievements.map((achievement, achievementIndex) => (
                                            <li key={achievementIndex}>{achievement}</li>
                                        ))}
                                    </ul>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>

                {/* Certifications */}
                <div className="mt-16">
                    <h3 className="text-2xl font-bold text-gray-900 mb-8 text-center">
                        Certifications
                    </h3>
                    <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
                        {certifications.map((cert, index) => (
                            <div key={index} className="bg-gradient-to-r from-orange-50 to-orange-100 rounded-lg p-4 text-center border border-orange-200">
                                <span className="text-orange-800 font-semibold">{cert}</span>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Experience;
