import React from 'react';

const AboutMe = () => {
  return (
    <section id="About" className="py-5">
      <div className="container">
        <div className="row align-items-center g-4">
          {/* Left Column: Profile Image */}
          <div className="col-lg-6 d-flex justify-content-center">
            <div className="circle-wrapper">
              <img
                src="/image2.png"
                alt="About Me"
                className="profile-image"
              />
            </div>
          </div>

          {/* Right Column: Text and Skills */}
          <div className="col-lg-6 px-lg-5 px-3">
            <h3 className="fw-bold mb-3">About Me</h3>
            <p className="fw-bold  dark-mode-text mb-4 desc-text">
              Lorem ipsum dolor sit amet consectetur. Tristique amet sed massa nibh lectus netus in.
              Aliquet donec morbi convallis pretium. Turpis tempus pharetra.
            </p>

            <SkillBar skill="UX" percent={90} />
            <SkillBar skill="Website Design" percent={85} />
            <SkillBar skill="App Design" percent={80} />
            <SkillBar skill="Graphic Design" percent={75} />
          </div>
        </div>
      </div>
    </section>
  );
};

const SkillBar = ({ skill, percent }) => {
  return (
    <div className="mb-3">
      <div className="d-flex justify-content-between">
        <span>{skill}</span>
        <span>{percent}%</span>
      </div>
      <div className="progress">
        <div
          className="progress-bar"
          role="progressbar"
          style={{ width: `${percent}%`, backgroundColor: '#FD6F00' }}
        ></div>
      </div>
    </div>
  );
};

export default AboutMe;
