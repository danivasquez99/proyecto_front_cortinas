import React, { useEffect } from 'react';
import AOS from 'aos';
import 'aos/dist/aos.css';

const About = () => {
  useEffect(() => {
    AOS.init({ duration: 1000 });
  }, []);

  return (
    <section
      className="bg-light py-5"
      style={{ fontFamily: "'Montserrat', sans-serif", minHeight: '100vh' }}
    >
      <div className="container text-center">
        <h1
          className="display-4 fw-bold text-danger mb-4"
          style={{ fontFamily: "'Pacifico', cursive" }}
          data-aos="fade-down"
        >
          Sobre Nosotros
        </h1>
        <p className="lead text-secondary mb-5" data-aos="fade-up">
          Somos un grupo de estudiantes apasionados de la <strong>Universidad de Costa Rica</strong>,
          comprometidos con la excelencia académica y la innovación. Este proyecto forma parte del curso
          <strong> IF-4101: Lenguajes para Aplicaciones Comerciales</strong>.
        </p>

        <div
          className="card shadow-lg border-0 mx-auto bg-danger text-white"
          style={{ maxWidth: '600px' }}
          data-aos="zoom-in"
        >
          <div className="card-body p-4 rounded">
            <img
              src="https://avatars.githubusercontent.com/u/128772500?v=4"
              alt="Antony Monge López"
              className="rounded-circle mb-3"
              width="100"
              height="100"
            />
            <h3 className="card-title">Antony Monge López</h3>
            <p className="fst-italic">Estudiante de Informática Empresarial</p>
            <p>📍 Guápiles, Costa Rica</p>
            <p>💻 Apasionado por el desarrollo de software y la innovación tecnológica.</p>

            <div className="d-flex justify-content-center gap-3 mt-3 flex-wrap">
              <a
                href="https://github.com/AntonyML"
                className="btn btn-light fw-bold"
                target="_blank"
                rel="noopener noreferrer"
              >
                <i className="bi bi-github me-1"></i> GitHub
              </a>
              <a
                href="https://www.facebook.com/profile.php?id=100012312003743"
                className="btn btn-light fw-bold"
                target="_blank"
                rel="noopener noreferrer"
              >
                <i className="bi bi-facebook me-1"></i> Facebook
              </a>
              <a
                href="https://www.instagram.com/tony_m_l_"
                className="btn btn-light fw-bold"
                target="_blank"
                rel="noopener noreferrer"
              >
                <i className="bi bi-instagram me-1"></i> Instagram
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
