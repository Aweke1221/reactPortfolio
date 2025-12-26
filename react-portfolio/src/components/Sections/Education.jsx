// src/components/Sections/Education.jsx
import React from 'react';
import { motion } from 'framer-motion';
import { FaUniversity, FaGraduationCap, FaCalendar, FaMapMarkerAlt } from 'react-icons/fa';
import SectionTitle from '../common/SectionTitle';

const Education = () => {
  const education = [
    {
      id: 1,
      degree: "Bachelor of Science in Computer Science",
      institution: "University of Technology",
      location: "New York, USA",
      duration: "2021 - Present",
      gpa: "3.8/4.0",
      description: [
        "Expected graduation: May 2025",
        "Specializing in Software Engineering and Web Technologies",
        "Relevant coursework: Data Structures, Algorithms, Database Systems, Web Development",
        "Dean's List: Fall 2022, Spring 2023"
      ]
    },
    {
      id: 2,
      degree: "Mobile App Development Specialization",
      institution: "Coursera",
      location: "Online",
      duration: "2023",
      description: [
        "Completed 6-course specialization in Flutter development",
        "Built multiple cross-platform mobile applications",
        "Learned state management, API integration, and app deployment"
      ]
    },
    {
      id: 3,
      degree: "Full Stack Web Development Bootcamp",
      institution: "Code Academy",
      location: "Online",
      duration: "2022",
      description: [
        "Intensive 6-month program covering modern web technologies",
        "Built full-stack applications with React, Node.js, and MongoDB",
        "Learned agile development methodologies and team collaboration"
      ]
    }
  ];

  return (
    <section id="education" className="py-20 bg-gray-50">
      <div className="container mx-auto px-4">
        <SectionTitle 
          title="Education & Certifications"
          subtitle="My academic background and learning achievements"
        />

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {education.map((edu, index) => (
            <motion.div
              key={edu.id}
              className="bg-white rounded-xl p-6 shadow-lg hover:shadow-xl transition-shadow"
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ y: -5 }}
            >
              <div className="flex items-start mb-6">
                <div className="p-3 bg-primary/10 rounded-lg">
                  <FaGraduationCap className="text-primary text-2xl" />
                </div>
                <div className="ml-4">
                  <h3 className="text-xl font-bold">{edu.degree}</h3>
                  <p className="text-primary font-medium">{edu.institution}</p>
                </div>
              </div>

              <div className="space-y-4 mb-6">
                <div className="flex items-center text-gray-600">
                  <FaCalendar className="mr-3" />
                  <span>{edu.duration}</span>
                </div>
                <div className="flex items-center text-gray-600">
                  <FaMapMarkerAlt className="mr-3" />
                  <span>{edu.location}</span>
                </div>
                {edu.gpa && (
                  <div className="flex items-center text-gray-600">
                    <FaUniversity className="mr-3" />
                    <span>GPA: {edu.gpa}</span>
                  </div>
                )}
              </div>

              <ul className="space-y-2">
                {edu.description.map((item, i) => (
                  <li key={i} className="flex items-start text-sm text-gray-600">
                    <span className="text-accent mr-2 mt-1">•</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>

        {/* Additional Achievements */}
        <motion.div 
          className="mt-16 bg-gradient-to-r from-primary to-accent rounded-xl p-8 text-white"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
        >
          <h3 className="text-2xl font-bold mb-6">Additional Achievements</h3>
          <div className="grid md:grid-cols-3 gap-6">
            {[
              { title: "Hackathon Winner", desc: "First place in University Hackathon 2023" },
              { title: "Open Source Contributor", desc: "Contributed to 3 open-source projects" },
              { title: "Tech Blog Writer", desc: "Published 10+ technical articles on Medium" }
            ].map((achievement, index) => (
              <div key={index} className="text-center">
                <div className="text-3xl font-bold mb-2">{achievement.title}</div>
                <p className="opacity-90">{achievement.desc}</p>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Education;