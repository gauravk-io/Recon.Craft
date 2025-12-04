import React, { useState } from 'react';
import { MapPin, Home, Layers } from 'lucide-react';

import Project1 from '../assets/Recon_Project1.jpg';
import Project2 from '../assets/Recon_Project2.jpg';
import Project4 from '../assets/Recon_Project4.jpg';
import Project5 from '../assets/Recon_Project5.jpg';
import Project6 from '../assets/Recon_Project6.jpg';
import Project7 from '../assets/Recon_Project7.jpg';
import Project8 from '../assets/Recon_Project8.jpg';
import Project9 from '../assets/Recon_Project9.jpg';
import Project10 from '../assets/Recon_Project10.jpg';
import Project11 from '../assets/Recon_Project11.jpg';
import Project12 from '../assets/Recon_Project12.jpg';
import Project14 from '../assets/Recon_Project14.jpg';
import Project15 from '../assets/Recon_Project15.jpg';
import Project16 from '../assets/Recon_Project16.jpg';
import Project17 from '../assets/Recon_Project17.jpg';
import Project18 from '../assets/Recon_Project18.jpg';
const projects = [
  { id: 1, name: 'Sector 92 Villa', location: 'Noida', size: '360 sq. yards', status: 'Completed', image: Project1, description: 'A modern villa featuring contemporary architecture and spacious interiors.' },
  { id: 2, name: 'Sector 39 Villa', location: 'Amritsar', size: '162 sq. yards', status: 'Completed', image: Project2, description: 'Compact yet luxurious villa designed for urban living.' },
  { id: 3, name: 'Sector 108 Villa', location: 'Noida', size: '298.99 sq. yards', status: 'Under Construction', image: Project8, description: 'Spacious villa with modern amenities, currently under construction.' },
  { id: 4, name: 'Sector 50 Villa', location: 'Pune', size: '400 sq. yards', status: 'Completed', image: Project4, description: 'Elegant villa with premium finishes and landscaped gardens.' },
  { id: 5, name: 'Sector 62 Villa', location: 'Banaras', size: '250 sq. yards', status: 'Completed', image: Project5, description: 'Modern villa combining comfort, style, and functionality.' },
  { id: 6, name: 'Sector 75 Villa', location: 'Delhi', size: '310 sq. yards', status: 'Under Construction', image: Project6, description: 'Villa with open-plan design and eco-friendly features.' },
  { id: 7, name: 'Sector 85 Villa', location: 'Noida', size: '275 sq. yards', status: 'Completed', image: Project7, description: 'A contemporary villa perfect for modern family living.' },
  { id: 8, name: 'Sector 90 Villa', location: 'Punjab', size: '320 sq. yards', status: 'Completed', image: Project11, description: 'Luxury villa with spacious interiors and beautiful architecture.' },
  { id: 9, name: 'Sector 101 Villa', location: 'Gurugram', size: '280 sq. yards', status: 'Under Construction', image: Project9, description: 'Modern villa with high-end design elements and amenities.' },
  { id: 10, name: 'Sector 110 Villa', location: 'Noida', size: '350 sq. yards', status: 'Completed', image: Project10, description: 'Spacious villa with premium interiors and landscaped garden.' },
  { id: 11, name: 'Sector 115 Villa', location: 'Mirzapur', size: '200 sq. yards', status: 'Under Construction', image: Project1, description: 'Compact villa designed for urban families seeking luxury.' },
  { id: 12, name: 'Sector 120 Villa', location: 'Noida', size: '330 sq. yards', status: 'Completed', image: Project12, description: 'Villa with modern architecture, designed for comfort and style.' },
  { id: 13, name: 'Sector 130 Villa', location: 'Banglore', size: '310 sq. yards', status: 'Completed', image: Project1, description: 'Elegant villa with a blend of contemporary and classic design.' },
  { id: 14, name: 'Sector 140 Villa', location: 'Noida', size: '290 sq. yards', status: 'Under Construction', image: Project14, description: 'Villa with high-quality construction and modern amenities.' },
  { id: 15, name: 'Sector 150 Villa', location: 'Delhi', size: '360 sq. yards', status: 'Completed', image: Project15, description: 'Luxury villa with open spaces, gardens, and premium finishes.' },
  { id: 16, name: 'Sector 160 Villa', location: 'Agra', size: '310 sq. yards', status: 'Completed', image: Project16, description: 'Modern villa combining aesthetic design and functionality.' },
  { id: 17, name: 'Sector 170 Villa', location: 'Noida', size: '325 sq. yards', status: 'Under Construction', image: Project17, description: 'Villa with innovative design and premium features under construction.' },
  { id: 18, name: 'Sector 180 Villa', location: 'Jaipur', size: '300 sq. yards', status: 'Completed', image: Project18, description: 'Spacious villa offering comfort, luxury, and modern design.' },
];

const Projects = () => {
  const [filter, setFilter] = useState('All');

  const filteredProjects = projects.filter(project => filter === 'All' || project.status === filter);

  return (
    <div className="w-full bg-red-100 text-gray-900">
      {/* Hero Section */}
      <section className="relative w-full h-[40vh] flex flex-col justify-center items-center bg-gradient-to-r from-teal-300 to-purple-500 text-white text-center px-6">
        <h1 className="text-5xl md:text-6xl font-extrabold mb-4">Our Projects</h1>
        <p className="text-lg md:text-xl max-w-3xl">
          Explore our collection of completed and ongoing projects. Each villa reflects our commitment to quality, luxury, and innovation.
        </p>
      </section>

      {/* Filter Buttons */}
      <section className="py-8 px-6 md:px-20 flex justify-center gap-6">
        {['All', 'Completed', 'Under Construction'].map(status => (
          <button
            key={status}
            onClick={() => setFilter(status)}
            className={`px-6 py-2 rounded-lg font-semibold transition duration-300 ${
              filter === status ? 'bg-indigo-800 text-white' : 'bg-gray-200 text-gray-700 hover:bg-indigo-400 hover:text-white'
            }`}
          >
            {status}
          </button>
        ))}
      </section>

      {/* Projects Grid */}
      <section className="py-12 px-6 md:px-20">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-12">
          {filteredProjects.map(project => (
            <div key={project.id} className="bg-gray-50 rounded-xl shadow-lg overflow-hidden transform transition duration-300 hover:scale-105 hover:shadow-2xl cursor-pointer">
              <img
                src={project.image}
                alt={project.name}
                className="w-full h-64 object-cover transform transition duration-300 hover:scale-110"
              />
              <div className="p-6">
                <h3 className="text-2xl font-semibold text-indigo-700 mb-2">{project.name}</h3>
                <p className="text-gray-700 mb-2 flex items-center">
                  <MapPin className="mr-2" /> {project.location} | {project.size}
                </p>
                <p className="text-gray-600 mb-4">{project.description}</p>
                <div className="flex items-center justify-between text-sm text-gray-500">
                  <span className="flex items-center">
                    <Home className="mr-1" /> {project.status}
                  </span>
                  <span className="flex items-center">
                    <Layers className="mr-1" /> {project.status === 'Completed' ? 'Completed' : 'Under Construction'}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-10 px-6 md:px-20 text-center bg-indigo-500 text-white">
        <h2 className="text-4xl font-bold mb-6">Ready to Build Your Dream Home?</h2>
        <p className="text-lg mb-8">Let’s create something extraordinary together.</p>
        <a
          href="/contact"
          className="bg-yellow-400 text-gray-900 px-8 py-4 rounded-lg font-bold hover:bg-yellow-200 hover:scale-105 transform transition duration-300 inline-block"
        >
          Contact Us
        </a>
      </section>
    </div>
  );
};

export default Projects;
