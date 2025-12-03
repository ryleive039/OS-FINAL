export default function Profile({ onAboutClick }) {
  return (
    <section
      className="relative flex flex-col md:flex-row items-center justify-between gap-12 py-16 px-8 md:px-16 lg:px-32"
      id="home"
    >
      {/* Profile Image */}
      <div className="z-10 w-96 h-96 md:w-80 md:h-80 lg:w-96 lg:h-96 overflow-hidden rounded-3xl shadow-md flex-shrink-0">
        <img
          src="/profile.jpg"
          alt="Profile"
          className="w-full h-full object-cover"
        />
      </div>

      {/* Profile Info */}
      <div className="z-10 flex-1 text-center md:text-left">
        {/* ABOUT ME button */}
        <button 
          onClick={onAboutClick}
          className="bg-[#7b4a47] text-white px-6 py-3 rounded-full text-sm md:text-base mb-6 font-semibold shadow hover:bg-[#5a342f] transition"
        >
          View Resume
        </button>

        {/* Name */}
        <h1 className="text-3xl md:text-4xl lg:text-5xl font-serif tracking-wide mb-2">
          KARYL <span className="ml-2">ALADAD</span>
        </h1>

        {/* Role */}
        <h2 className="text-lg md:text-xl lg:text-2xl text-[#7b4a47] uppercase font-light mb-6 tracking-wide">
          Web Developer
        </h2>

        {/* Description */}
        <p className="text-gray-700 leading-relaxed mb-8 text-base md:text-lg lg:text-xl max-w-xl">
          I am a BSIT student aspiring to become a web developer.
          I enjoy creating websites and have a strong interest in illustration and design.
        </p>

        {/* Social Icons */}
        <div className="flex gap-6 justify-center md:justify-start">
          {/* Facebook */}
          <a
            href="https://www.facebook.com/karyl.aladad.2024/"
            className="w-12 h-12 flex items-center justify-center rounded-full bg-white shadow hover:bg-[#7b4a47] hover:text-white transition transform hover:scale-110"
            aria-label="Facebook"
          >
            <svg xmlns="http://www.w3.org/2000/svg" fill="currentColor" viewBox="0 0 24 24"
              className="w-6 h-6">
              <path d="M22 12a10 10 0 1 0-11.5 9.9v-7h-2v-3h2v-2.3c0-2 1.2-3.1 3-3.1 
                       .9 0 1.8.1 1.8.1v2h-1c-1 0-1.3.6-1.3 1.2V12h2.3l-.4 3h-1.9v7A10 10 0 0 0 22 12z"/>
            </svg>
          </a>

          {/* Instagram */}
          <a
            href="https://www.instagram.com/_ryleiveee_/"
            className="w-12 h-12 flex items-center justify-center rounded-full bg-white shadow hover:bg-[#7b4a47] hover:text-white transition transform hover:scale-110"
            aria-label="Instagram"
          >
            <svg xmlns="http://www.w3.org/2000/svg" fill="currentColor"
              viewBox="0 0 24 24" className="w-6 h-6">
              <path d="M7 2C4.2 2 2 4.2 2 7v10c0 2.8 2.2 5 5 5h10c2.8 0 5-2.2 5-5V7c0-2.8-2.2-5-5-5H7zm10 2c1.7 0 3 
                       1.3 3 3v10c0 1.7-1.3 3-3 3H7c-1.7 0-3-1.3-3-3V7c0-1.7 1.3-3 3-3h10zM12 7a5 5 0 1 0 
                       0 10 5 5 0 0 0 0-10zm0 2c1.7 0 3 1.3 3 3s-1.3 3-3 3a3 3 0 1 1 0-6zm4.5-3a1.5 1.5 
                       0 1 0 0 3 1.5 1.5 0 0 0 0-3z"/>
            </svg>
          </a>

          {/* GitHub */}
          <a
            href="https://github.com/ryleive039?tab=repositories"
            className="w-12 h-12 flex items-center justify-center rounded-full bg-white shadow hover:bg-[#7b4a47] hover:text-white transition transform hover:scale-110"
            aria-label="GitHub"
          >
            <svg xmlns="http://www.w3.org/2000/svg" fill="currentColor"
              viewBox="0 0 24 24" className="w-6 h-6">
              <path d="M12 .5A12 12 0 0 0 8.2 23.9c.6.1.8-.2.8-.5v-2c-3.3.7-4-1.6-4-1.6-.5-1.2-1.2-1.6-1.2-1.6-1-.7.1-.7.1-.7 
                       1.2.1 1.9 1.2 1.9 1.2 1.1 1.9 2.9 1.3 3.6 1 .1-.8.4-1.3.7-1.6-2.7-.3-5.6-1.4-5.6-6.2 
                       0-1.3.5-2.4 1.2-3.3-.1-.3-.5-1.6.1-3.2 0 0 1-.3 3.3 1.2a11 11 0 0 1 6 0c2.3-1.5 3.3-1.2 
                       3.3-1.2.6 1.6.2 2.9.1 3.2.8.9 1.2 2 1.2 3.3 0 4.8-2.9 5.9-5.6 6.2.4.3.8 1 .8 2v3c0 
                       .3.2.6.8.5A12 12 0 0 0 12 .5z"/>
            </svg>
          </a>
        </div>
      </div>
    </section>
  );
}
