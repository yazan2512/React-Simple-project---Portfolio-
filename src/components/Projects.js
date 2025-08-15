import React from 'react';

function Projects() {
  return (
    <section id="projects" className="container my-5">
      <h2 className="text-center mb-4">Projects</h2>
      <div className="row">
        <div className="col-md-4">
          <div className="card">
            <img src="https://via.placeholder.com/300" className="card-img-top" alt="Project 1" />
            <div className="card-body">
              <h5 className="card-title">Project 1</h5>
              <p className="card-text">Description of the project.</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Projects;
