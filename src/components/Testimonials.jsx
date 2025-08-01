import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination } from "swiper/modules";
import "swiper/css";
import "swiper/css/pagination";

const feedbacks = [
  {
    name: "Alice",
    role: "CEO",
    quote:
      "Lorem ipsum dolor sit amet consectetur. In enim cursus odio accumsan. Id leo urna velit neque mattis id tellus arcu condimentum.",
    image: "Ellipse 10.png",
  },
  {
    name: "Rohit",
    role: "CEO",
    quote:
      "Augue dictum dolor elementum convallis dignissim malesuada commodo ultrices.",
    image: "Ellipse 11.png",
  },
  {
    name: "Alice",
    role: "CEO",
    quote:
      "Lorem ipsum dolor sit amet consectetur. In enim cursus odio accumsan. Id leo urna velit neque mattis id tellus arcu condimentum.",
    image: "Ellipse 10.png",
  },
];

const Testimonials = () => {
  return (
    <section id="Testimonials" className="py-5">
      <div className="container text-center">
        <h2 className="fw-bold mb-3">Testimonials</h2>
        <p
          className="mb-4 desc-text"
          style={{ maxWidth: "600px", margin: "0 auto" }}
        >
          Lorem ipsum dolor sit amet consectetur. Tristique amet sed massa nibh
          lectus netus in. Aliquet donec morbi convallis pretium
        </p>

        {/* Inline custom style for Swiper bullets */}
        <style>
          {`
            .swiper-pagination-bullet {
              width: 30px;
              height: 8px;
              background-color: #FD6F00;
              border-radius: 5px;
              opacity: 0.4;
              transition: all 0.3s ease;
              margin: 0 6px !important;
            }

            .swiper-pagination-bullet-active {
              opacity: 1;
              background-color: #FD6F00;
            }
          `}
        </style>

        <Swiper
          modules={[Pagination]}
          pagination={{ clickable: true }}
          spaceBetween={50}
          slidesPerView={1}
          breakpoints={{
            768: {
              slidesPerView: 1.5,
              centeredSlides: true,
            },
          }}
        >
          {feedbacks.map((f, i) => (
            <SwiperSlide key={i}>
              <div
                className="bg-white p-4 rounded shadow-sm"
                style={{
                  maxWidth: "700px",
                  margin: "0 auto",
                  transition: "transform 0.3s",
                }}
              >
                <div className="d-flex flex-column flex-md-row align-items-center gap-3">
                  <img
                    src={f.image}
                    className="rounded-circle"
                    width="80"
                    height="80"
                    alt={f.name}
                    style={{ objectFit: "cover" }}
                  />
                  <div className="text-start">
                    <p
                      className="text-muted mb-2"
                      style={{ position: "relative" }}
                    >
                      <span
                        style={{
                          color: "#FD6F00",
                          fontSize: "1.5rem",
                          fontWeight: "bold",
                          marginRight: "5px",
                        }}
                      >
                        &ldquo;
                      </span>
                      {f.quote}
                      <span
                        style={{
                          color: "#FD6F00",
                          fontSize: "1.5rem",
                          fontWeight: "bold",
                          marginLeft: "5px",
                        }}
                      >
                        &rdquo;
                      </span>
                    </p>
                    <h6 className="fw-bold mb-0">{f.name}</h6>
                    <small className="text-muted">{f.role}</small>
                  </div>
                </div>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </section>
  );
};

export default Testimonials;
