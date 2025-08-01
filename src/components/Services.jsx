import React from "react";

const services = [
  {
    icon: "Vector.png",
    title: "UI/UX",
    desc: "User-centered designs & seamless experience.",
  },
  {
    icon: "Vector (1).png",
    title: "Web Design",
    desc: "Responsive, visually appealing websites.",
  },
  {
    icon: "Group 18.png",
    title: "App Design",
    desc: "Mobile-first apps with clean UI and UX.",
  },
  {
    icon: "Vector (2).png",
    title: "Graphic Design",
    desc: "Creative visuals for digital branding.",
  },
];

const Services = () => {
  return (
    <section id="Services" className="py-5 ">
      <div className="container text-center">
        <h2 className="fw-bold mb-3">Services</h2>
        <p className="mb-4 desc-text">
         Lorem ipsum dolor sit amet consectetur. Mollis erat duis aliquam mauris est 
                   risus lectus.  Phasellus consequat urna tellus
        </p>
        <div className="row justify-content-center">
          {services.map((service, index) => (
            <div className="col-md-3 col-sm-6 mb-4" key={index}>
              <div className="p-4 h-100 border rounded shadow-sm bg-white service-card transition-hover">
                <img
                  src={service.icon}
                  alt={service.title}
                  width="60"
                  height="60"
                  className="mb-3"
                />
                <h5 className="fw-semibold">{service.title}</h5>
                <p className="text-muted">{service.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
