import React from 'react';
import './projects.css';
import project1 from './image/my-first-project.jpeg';
import project2 from './image/my-second-project.jpeg';
import project3 from './image/my-third-project.jpeg';
import project4 from './image/my-fourth-project.jpeg';

function Projects() {
  const projects = [
    { id: 1, image: project1, title: "My first project", description: "Templatanto wobatis. مقدمة من HTML و CSS انشاء موقع الكتروني لتعلم هذا القالب اجتماع تعليمي بصيغة", date: "2023-04-15" },
    { id: 2, image: project2, title: "My second project", description: "من البسة و اكسسوارات و عطورات انشاء موقع ويب لتجارة الكترونية لمجموعة براندات شهيرة", date: "2024-07-20" },
    { id: 3, image: project3, title: "My third project", description: "تصميم واجهة موقع لكتب الاطفال", date: "2024-09-10" },
    { id: 4, image: project4, title: "My fourth project", description: "تصميم واجهة تطبيق كتب رقمية", date: "2025-01-05" },
  ];

  return (
    <div className="projects-page">
      <h1>MY PROJECTS</h1>
      <div className="projects-container">
        {projects.map((project) => (
          <div key={project.id} className="project-card">
            <img src={project.image} alt={project.title} className="project-image" />
            <div className="project-content">
              <h2>{project.title}</h2>
              <p>{project.description}</p>
              <p className="project-date">تاريخ الإنجاز: {project.date}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Projects;