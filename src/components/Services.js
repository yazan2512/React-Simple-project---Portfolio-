import React from 'react';

function Services() {
  return (
    <section id="services" className="container my-5">
      <h2 className="text-center mb-4">Services</h2>
      <div className="row">
        <div className="col-md-4 text-center">
          <h4>Web Development</h4>
          <p>Responsive and modern websites using React.</p>
        </div>
        <div className="col-md-4 text-center">
          <h4>UI/UX Design</h4>
          <p>Attractive, user-friendly, and accessible designs.</p>
        </div>
        <div className="col-md-4 text-center">
          <h4>SEO Optimization</h4>
          <p>Boost your website ranking in search results.</p>
        </div>
      </div>
    </section>
  );
}

export default Services;
