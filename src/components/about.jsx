
export default function About({ onBackClick }) {
  return (
    <section className="max-w-5xl mx-auto px-6 py-12 flex flex-col md:flex-row gap-12 font-serif">

      {/* Left Column */}
      <div className="flex flex-col items-center md:items-start gap-6 md:w-1/3">

        {/* Profile Image */}
        <div className="w-48 h-48 rounded-full overflow-hidden border border-[#7b4a47]">
          <img
            src="/profilee.jpg"  // replace with your image path
            alt="Karyl Aladad"
            className="w-full h-full object-cover"
          />
        </div>

        {/* Name */}
        <h1 className="text-3xl font-bold text-[#552f2f] tracking-wide">
          KARYL ALADAD
        </h1>

        {/* Contact Box */}
        <div className="border border-[#d3bdbd] bg-[#f8f2f2] rounded-md p-4 w-full max-w-xs">
          <h3 className="text-[#7b4a47] font-semibold mb-3 uppercase tracking-wide">Contact</h3>
          <ul className="space-y-2 text-sm text-[#4a4a4a]">
            <li className="flex items-center gap-3">
              <svg
                className="w-5 h-5 text-[#7b4a47]"
                fill="currentColor"
                viewBox="0 0 24 24"
              >
                <path d="M3 5a2 2 0 0 1 2-2h2a1 1 0 0 1 1 1v3a1 1 0 0 1-1 1H6v2h2a1 1 0 0 1 1 1v3a1 1 0 0 1-1 1H5a2 2 0 0 1-2-2V5z" />
                <path d="M15 7h6v10h-6z" />
              </svg>
              09553897589
            </li>
            <li className="flex items-center gap-3">
              <svg
                className="w-5 h-5 text-[#7b4a47]"
                fill="currentColor"
                viewBox="0 0 24 24"
              >
                <path d="M4 4h16v16H4z" fill="none" />
                <path d="M20 4H4v16h16V4zM4 4l8 8m8-8l-8 8" />
              </svg>
              karylaladad039@gmail.com
            </li>
            <li className="flex items-center gap-3">
              <svg
                className="w-5 h-5 text-[#7b4a47]"
                fill="currentColor"
                viewBox="0 0 24 24"
              >
                <path d="M12 2a10 10 0 0 0-7.2 17.2l7.2 4.8 7.2-4.8A10 10 0 0 0 12 2z" />
                <path d="M12 12a3 3 0 0 1 3-3v6a3 3 0 0 1-3-3z" />
              </svg>
              Gabi, Cordova, Cebu
            </li>
          </ul>
        </div>
      </div>

      {/* Right Column */}
      <div className="md:w-2/3 relative">

        {/* ABOUT ME Button */}
        <button 
          onClick={onBackClick}
          className="absolute top-0 right-0 bg-[#7b4a47] text-white rounded-full px-6 py-1 text-sm tracking-widest shadow-md hover:bg-[#6a3e3c] transition"
        >
          ← Back
        </button>

        {/* Profile Summary */}
        <section className="mb-8">
          <h2 className="text-[#7b4a47] font-semibold tracking-widest mb-2 text-sm">
            PROFILE SUMMARY
          </h2>
          <p className="text-sm leading-relaxed text-justify">
            I am an Information Technology student at Cordova Public College aspiring to become a web developer. I enjoy creating visually engaging websites and leverage a strong interest in illustration and design.
          </p>
          <p className="text-sm leading-relaxed mt-3 text-justify">
            I am dedicated to continuous learning, always seeking out new tools and best practices in the dynamic fields of development and digital art.
          </p>
        </section>

        {/* Education Attainment */}
        <section className="mb-8">
          <h2 className="text-[#7b4a47] font-semibold tracking-widest mb-3 text-sm">
            EDUCATION ATTAINMENT
          </h2>
          <div className="text-xs leading-relaxed space-y-2">
            <p>
              <strong>Elementary :</strong> Katipunan, Elementary School <br />
              <span className="italic">S.Y. 2016-2017</span>
            </p>
            <p>
              <strong>Junior High School :</strong> Katipunan, National High School <br />
              <span className="italic">S.Y. 2020-2021</span>
            </p>
            <p>
              <strong>Senior High School :</strong> St. Anthony's Academy of Carmen, Inc. <br />
              <span className="italic">S.Y. 2022-2023</span>
            </p>
            <p>
              <strong>College :</strong> Studied at Cordova Public College
            </p>
          </div>
        </section>

       {/* Skills */}
<section>
  <h2 className="text-[#7b4a47] font-semibold tracking-widest mb-3 text-sm">
    SKILLS
  </h2>
  <div className="flex flex-wrap gap-3">
    {["JavaScript", "React/Next.js", "TailwindCSS", "C#", "Figma"].map((skill) => (
      <span
        key={skill}
        className="px-4 py-1 text-xs font-semibold rounded-full bg-[#7b4a47] text-white shadow-md cursor-default select-none"
      >
        {skill}
      </span>
    ))}
  </div>
</section>
      </div>
    </section>
  );
}
