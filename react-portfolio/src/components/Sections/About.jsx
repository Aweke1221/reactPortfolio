import React from 'react';

const About = () => {
  return (
    <section id="about" className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">About Me</h2>
          <div className="w-20 h-1 bg-gradient-to-r from-blue-600 to-green-500 mx-auto rounded-full"></div>
        </div>
        
        <div className="flex flex-col lg:flex-row items-center gap-12">
          <div className="lg:w-1/3">
            <div className="relative">
              <div className="w-64 h-64 rounded-full overflow-hidden mx-auto shadow-2xl">
                <img 
                  src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=400&q=80" 
                  alt="Alex Chen" 
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="absolute -bottom-4 -right-4 bg-blue-600 text-white px-6 py-2 rounded-lg">
                <span className="font-bold">Student</span>
                <span className="block text-sm">Developer</span>
              </div>
            </div>
          </div>
          
          <div className="lg:w-2/3">
            <h3 className="text-2xl font-bold mb-6">Hello! I'm Alex Chen</h3>
            <p className="text-gray-600 mb-4">
              I'm a passionate Computer Science student with a strong interest in web and mobile 
              development. Currently pursuing my degree while working on various projects to 
              enhance my skills and gain practical experience.
            </p>
            <p className="text-gray-600 mb-6">
              My journey in programming started during my first year of university, and since then, 
              I've been continuously learning and building applications. I enjoy the process of 
              turning ideas into reality through code.
            </p>
            
            <div className="grid grid-cols-2 md:grid-cols-3 gap-6 mt-8">
              <div className="text-center">
                <div className="text-3xl font-bold text-blue-600">20+</div>
                <div className="text-gray-600">Projects</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-blue-600">5+</div>
                <div className="text-gray-600">Technologies</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-blue-600">2+</div>
                <div className="text-gray-600">Years Experience</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;