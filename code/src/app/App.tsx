import { useState } from 'react';
import { Menu, X, ArrowRight, GraduationCap, Code, Palette, MapPin, Mail, Phone, Linkedin, Github, ExternalLink } from 'lucide-react';
import { ImageWithFallback } from './components/figma/ImageWithFallback';

// Portfolio Images
import profileImg from 'figma:asset/7278a65e62c21e1d7619dbd5ce291c235e5f3010.png';
import poetryNightPoster from 'figma:asset/57f050aedb161cc880d3aac6f0e5995abc7cf732.png';
import caringForMindBook from 'figma:asset/03812518a3e26bcd04bfd4b6019e3627647293c3.png';
import fitnessProgramPoster from 'figma:asset/a1bc0702cd4241f7ef40de50eb6a0b2cd8f54e7c.png';

const PROFILE_IMAGE = profileImg;
const ABOUT_IMAGE = profileImg;
const ARTWORK_1 = poetryNightPoster;
const ARTWORK_2 = caringForMindBook;
const ARTWORK_3 = fitnessProgramPoster;

const skills = ['Graphic Design', 'Web Development', 'App Development', 'Data Analysis'];

export default function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setIsMenuOpen(false);
    }
  };

  const navItems = [
    { name: 'Home', id: 'home' },
    { name: 'About', id: 'about' },
    { name: 'Portfolio', id: 'portfolio' },
    { name: 'Websites', id: 'websites' },
    { name: 'Contact', id: 'contact' },
  ];

  const artworks = [
    {
      id: 1,
      title: 'Poster for Poetry Night',
      image: ARTWORK_1,
    },
    {
      id: 2,
      title: 'Brading for the launch of caring to your mind book',
      image: ARTWORK_2,
    },
    {
      id: 3,
      title: 'Poster for Malawa\'s Fitness Program',
      image: ARTWORK_3,
    },
  ];

  const websites = [
    {
      id: 1,
      url: 'https://paulinemalawa.github.io/Motivational-App/',
      title: 'Motivational App',
      description: 'A web application designed to inspire and motivate users with daily quotes and affirmations.',
    },
    {
      id: 2,
      url: 'https://techland-61264a.netlify.app/#home',
      title: 'TechLand',
      description: 'A modern landing page showcasing technology solutions and services.',
    },
  ];

  return (
    <div className="min-h-screen bg-black text-white">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 bg-black/80 backdrop-blur-sm z-50 border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-4">
          <div className="flex items-center justify-between">
            <button
              onClick={() => scrollToSection('home')}
              className="text-lg sm:text-xl font-serif"
            >
              Pauline Malawa
            </button>

            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center gap-6 lg:gap-8">
              {navItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => scrollToSection(item.id)}
                  className="text-sm text-gray-400 hover:text-white transition-colors"
                >
                  {item.name}
                </button>
              ))}
            </div>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="md:hidden text-white"
            >
              {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>

          {/* Mobile Navigation */}
          {isMenuOpen && (
            <div className="md:hidden pt-4 pb-2 flex flex-col gap-3">
              {navItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => scrollToSection(item.id)}
                  className="text-sm text-gray-400 hover:text-white transition-colors text-left"
                >
                  {item.name}
                </button>
              ))}
            </div>
          )}
        </div>
      </nav>

      {/* Home Section */}
      <section id="home" className="min-h-screen flex items-center pt-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 sm:py-16 w-full">
          <div className="grid md:grid-cols-2 gap-8 sm:gap-12 items-center">
            {/* Left side - Text */}
            <div className="space-y-6 sm:space-y-8">
              <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-serif leading-tight">
                Welcome to<br />
                my Portfolio
              </h1>
              
              <div className="inline-block px-4 sm:px-6 py-2 sm:py-3 border border-white/20 rounded-full">
                <p className="text-sm">
                  Pauline Malawa / Graphic Designer / Web Developer / App Development / Data Analysis
                </p>
              </div>

              <button
                onClick={() => scrollToSection('contact')}
                className="inline-flex items-center gap-2 text-base sm:text-lg hover:gap-4 transition-all"
              >
                <ArrowRight size={20} />
                Work with me today
              </button>
            </div>

            {/* Right side - Image */}
            <div className="flex justify-center">
              <div className="relative w-64 h-64 sm:w-80 sm:h-80 md:w-96 md:h-96">
                <div className="absolute inset-0 bg-gradient-to-br from-gray-800 to-gray-900 rounded-full overflow-hidden">
                  <ImageWithFallback
                    src={PROFILE_IMAGE}
                    alt="Pauline Malawa"
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="min-h-screen py-16 sm:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-16 sm:space-y-24">
          {/* Who is Pauline */}
          <div className="grid md:grid-cols-2 gap-8 sm:gap-12 items-center">
            <div className="space-y-4 sm:space-y-6">
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-serif">
                Who is Pauline?
              </h2>
              <p className="text-gray-300 text-base sm:text-lg leading-relaxed">
                I’m a graphic designer and web developer with skills in app development
                and data analysis. I combine creativity and technical expertise to
                create visual designs, build websites and apps, and use data to guide
                decisions.
              </p>
              <p className="text-gray-300 text-base sm:text-lg leading-relaxed">
                I create unique solutions that captivate audiences and drive
                results.
              </p>
            </div>

            <div className="flex justify-center">
              <div className="relative w-64 h-80 sm:w-72 sm:h-96 md:w-80 md:h-[28rem]">
                <div className="absolute inset-0 bg-gradient-to-br from-gray-700 to-gray-900 rounded-[200px] overflow-hidden">
                  <ImageWithFallback
                    src={ABOUT_IMAGE}
                    alt="Pauline at work"
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* My Background */}
          <div className="space-y-6 sm:space-y-8">
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-serif">
              My Background
            </h2>

            <div className="flex items-start gap-3">
              <GraduationCap className="text-gray-400 mt-1 flex-shrink-0" size={24} />
              <div>
                <h3 className="text-lg sm:text-xl mb-3 sm:mb-4">Education</h3>
                <ul className="space-y-2 text-sm sm:text-base text-gray-300">
                  <li>•IBENGA  GIRLS' SECONDARY SCHOOL (2018-2022)</li>
                  <li>• THE COPPERBELT UNIVERSITY (2024-PRESENT)</li>
                  <li>• Certified Graphics designer</li>
                  <li>• Certified Web Developer</li>
                  <li>• Certified Data Analyst</li>
                  <li>• Certified App Developer</li>
                </ul>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <Code className="text-gray-400 mt-1 flex-shrink-0" size={24} aria-hidden="true" />
              <div>
                <h3 className="text-lg sm:text-xl mb-3 sm:mb-4">Skills</h3>
                <ul className="list-disc space-y-2 pl-5 text-sm sm:text-base text-gray-300">
                  {skills.map((skill) => <li key={skill}>{skill}</li>)}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Portfolio Section */}
      <section id="portfolio" className="py-16 sm:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="space-y-8 sm:space-y-12">
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-serif">My Art</h2>

            <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-6 sm:gap-8">
              {artworks.map((artwork) => (
                <div key={artwork.id} className="space-y-4 group">
                  <div className="relative aspect-[3/4] bg-gradient-to-br from-gray-800 to-gray-900 rounded-3xl overflow-hidden">
                    <ImageWithFallback
                      src={artwork.image}
                      alt={artwork.title}
                      className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                    />
                  </div>
                  <div className="flex items-start gap-2">
                    <Palette size={20} className="text-gray-400 mt-1 flex-shrink-0" />
                    <p className="text-sm text-gray-300">{artwork.title}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Websites Section */}
      <section id="websites" className="py-16 sm:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="space-y-8 sm:space-y-12">
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-serif">
              A few of my websites
            </h2>

            <div className="space-y-6 sm:space-y-8">
              {websites.map((website) => (
                <a
                  key={website.id}
                  href={website.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block group"
                >
                  <div className="border border-white/10 rounded-2xl p-6 sm:p-8 hover:border-white/30 transition-all hover:bg-white/5">
                    <div className="flex items-start justify-between gap-4">
                      <div className="space-y-3 flex-1 min-w-0">
                        <h3 className="text-xl sm:text-2xl group-hover:text-gray-300 transition-colors">
                          {website.title}
                        </h3>
                        <p className="text-gray-400 text-sm">
                          {website.description}
                        </p>
                        <p className="text-xs sm:text-sm text-gray-500 font-mono break-all">
                          {website.url}
                        </p>
                      </div>
                      <ExternalLink 
                        size={24} 
                        className="text-gray-400 group-hover:text-white transition-colors flex-shrink-0"
                      />
                    </div>
                  </div>
                </a>
              ))}
            </div>

            <div className="mt-8 sm:mt-12 p-6 sm:p-8 border border-white/10 rounded-2xl bg-white/5">
              <p className="text-sm sm:text-base text-gray-400 text-center">
                Want to see more? Visit my GitHub profile or reach out to discuss your project.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-16 sm:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="space-y-8 sm:space-y-12">
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-serif">
              Reach Out<br />
              to Me
            </h2>

            <div className="grid sm:grid-cols-2 gap-8 sm:gap-12 max-w-4xl">
              {/* Contact Information */}
              <div className="space-y-6 sm:space-y-8">
                <div className="space-y-3 sm:space-y-4">
                  <h3 className="text-lg sm:text-xl text-gray-400">Address</h3>
                  <div className="flex items-start gap-3">
                    <MapPin size={20} className="text-gray-400 mt-1 flex-shrink-0" />
                    <p className="text-base sm:text-lg">
                      Km 133 Daresalaam St.<br />
                      Luanshya, Zambia
                    </p>
                  </div>
                </div>

                <div className="space-y-3 sm:space-y-4">
                  <h3 className="text-lg sm:text-xl text-gray-400">Email</h3>
                  <div className="flex items-start gap-3">
                    <Mail size={20} className="text-gray-400 mt-1 flex-shrink-0" />
                    <a 
                      href="mailto:malawakabanda@gmail.com" 
                      className="text-base sm:text-lg hover:text-gray-300 transition-colors break-all"
                    >
                      malawakabanda@gmail.com
                    </a>
                  </div>
                </div>

                <div className="space-y-3 sm:space-y-4">
                  <h3 className="text-lg sm:text-xl text-gray-400">Phone</h3>
                  <div className="flex items-start gap-3">
                    <Phone size={20} className="text-gray-400 mt-1 flex-shrink-0" />
                    <a 
                      href="tel:+260969902041" 
                      className="text-base sm:text-lg hover:text-gray-300 transition-colors"
                    >
                      +260 969102041
                    </a>
                  </div>
                </div>
              </div>

              {/* Social Links */}
              <div className="space-y-6 sm:space-y-8">
                <div className="space-y-3 sm:space-y-4">
                  <h3 className="text-lg sm:text-xl text-gray-400">LinkedIn</h3>
                  <a
                    href="https://www.linkedin.com/in/pauline-malawa-35a0a12ab?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-3 text-base sm:text-lg hover:text-gray-300 transition-colors group"
                  >
                    <Linkedin size={20} className="text-gray-400 flex-shrink-0" />
                    <span className="break-all">linkedin.com/in/pauline-malawa</span>
                    <ArrowRight size={16} className="opacity-0 group-hover:opacity-100 transition-opacity flex-shrink-0" />
                  </a>
                </div>

                <div className="space-y-3 sm:space-y-4">
                  <h3 className="text-lg sm:text-xl text-gray-400">GitHub</h3>
                  <a
                    href="https://github.com/paulinemalawa"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-3 text-base sm:text-lg hover:text-gray-300 transition-colors group"
                  >
                    <Github size={20} className="text-gray-400 flex-shrink-0" />
                    <span className="break-all">github.com/paulinemalawa</span>
                    <ArrowRight size={16} className="opacity-0 group-hover:opacity-100 transition-opacity flex-shrink-0" />
                  </a>
                </div>
              </div>
            </div>

            {/* CTA Section */}
            <div className="mt-12 sm:mt-16 p-6 sm:p-8 border border-white/20 rounded-2xl bg-gradient-to-br from-gray-900 to-black">
              <div className="flex items-center gap-3 text-lg sm:text-xl">
                <ArrowRight size={24} />
                <p>Let's collaborate</p>
              </div>
              <p className="mt-4 text-sm sm:text-base text-gray-400">
                I'm always open to discussing new projects, creative ideas, or opportunities to be part of your visions.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
