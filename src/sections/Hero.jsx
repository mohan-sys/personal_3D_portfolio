import { words } from '../constants';
import Button from '/src/components/Button.jsx';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';

const Hero = () => {
  useGSAP(() => {
    gsap.fromTo(
      '.hero-text h1',
      { y: 40, opacity: 0 },
      { y: 0, opacity: 1, stagger: 0.15, duration: 1.2, ease: 'power4.out' }
    );
    gsap.fromTo(
      '#hero p',
      { y: 20, opacity: 0 },
      { y: 0, opacity: 1, duration: 1.0, delay: 0.5, ease: 'power3.out' }
    );
    gsap.fromTo(
      '#hero .hero-buttons',
      { y: 20, opacity: 0 },
      { y: 0, opacity: 1, duration: 1.0, delay: 0.7, ease: 'power3.out' }
    );
  });

  return (
    <section id="hero" className="relative overflow-hidden">
      <div className="absolute top-0 left-0 z-10">
        <img src="/images/bg.png" alt="background" />
      </div>

      <div className="hero-layout">
        <header className="flex flex-col justify-center md:w/full w-screen md:pl-20 pl-5">
          <div className="flex flex-col gap-7">
            <div className="hero-text">
              <h1>
                Shaping
                <span className="slide">
                  <span className="wrapper">
                    {words.map((word) => (
                      <span key={word.text} className="flex items-center md:gap-3 gap-1 pb-2">
                        <img
                          src={word.imgPath}
                          alt={word.text}
                          className="xl:size-12 md:size-10 size-7 md:p-2 p-1 rounded-full bg-white-50"
                        />
                        <span>{word.text}</span>
                      </span>
                    ))}
                  </span>
                </span>
              </h1>
              <h1>into real projects</h1>
              <h1>that Deliver Results</h1>
            </div>

            <p className="text-white-50 md:text-xl relative z-10 pointer-events-none">
              Hi, I'm Mohan, a MSc in CS graduate and a passionate Full-Stack Developer.
              Let's collaborate to bring your vision to life!
            </p>

            <div className="hero-buttons flex flex-col md:flex-row gap-4">
              <Button
                className="md:w-80 md:h-16 w-60 h-12"
                id="button"
                text="See my work"
                targetId="experience"
              />

              <a
                href="https://www.linkedin.com/in/mohanrajloganathan/"
                target="_blank"
                rel="noreferrer noopener"
                className="md:w-48 md:h-16 w-60 h-12 flex items-center justify-center gap-2 rounded-lg bg-white-50 text-black font-semibold text-sm md:text-base uppercase tracking-wide hover:bg-black-50 hover:text-white-50 transition-colors duration-300"
              >
                <img src="/images/linkedin.png" alt="" className="w-5 h-5 object-contain" />
                LinkedIn
              </a>

              <a
                href="https://github.com/mohan-sys/"
                target="_blank"
                rel="noreferrer noopener"
                className="md:w-48 md:h-16 w-60 h-12 flex items-center justify-center gap-2 rounded-lg bg-white-50 text-black font-semibold text-sm md:text-base uppercase tracking-wide hover:bg-black-50 hover:text-white-50 transition-colors duration-300"
              >
                <img src="/images/github.png" alt="" className="w-5 h-5 object-contain" />
                GitHub
              </a>
            </div>
          </div>
        </header>
      </div>
    </section>
  );
};

export default Hero;
