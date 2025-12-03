export default function Project({ onBackClick }) {
  // Project data array for easy extension
  const projects = [
    {
      title: "Midterm App Devs",
      description: "A full-stack web application showcasing app development projects.",
      imageUrl: "images/p1.png",
      liveUrl: "https://midtermappdevs.vercel.app/",
      repoUrl: "https://github.com/ryleive039/midtermappdevs"
    },
    {
      title: "3A Product Card",
      description: "A product card UI with modern styling and responsive design.",
      imageUrl: "images/p2.png",
      liveUrl: "https://github.com/ryleive039/3A-productCard-",
      repoUrl: "https://github.com/ryleive039/3A-productCard-"
    },
    {
      title: "Adorable Dogs",
      description: "A cute dog image gallery built with React, featuring adorable dog pictures.",
      imageUrl: "images/p3.png",
      liveUrl: "https://adorable-dogs.netlify.app/",
      repoUrl: null,
    },
    {
      title: "FCFS Scheduling",
      description: "A simulation of the First-Come, First-Served (FCFS) scheduling algorithm.",
      imageUrl: "images/p4.png", 
      liveUrl: "https://ryleive039.github.io/FCFS/",
      repoUrl: "https://github.com/ryleive039/FCFS.git",
    }
  ];

  return (
    <section className="py-12 px-6 max-w-6xl mx-auto" id="projects">
      <div className="flex items-center justify-between mb-10">
        <h2 className="text-4xl font-serif text-center flex-1 text-[#7b4a47] tracking-wide">
          PROJECTS
        </h2>
        <button 
          onClick={onBackClick}
          className="px-4 py-2 bg-[#7b4a47] text-white rounded-full text-sm hover:bg-[#5a342f] transition"
        >
          ← Back
        </button>
      </div>

      <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
        {projects.map(({ title, description, imageUrl, liveUrl, repoUrl }, index) => (
          <div key={index} className="project-card bg-white rounded-lg shadow-lg overflow-hidden hover:shadow-2xl transition-shadow duration-300">
            <a href={liveUrl || repoUrl} target="_blank" rel="noopener noreferrer" className="block">
              <img
                src={imageUrl}
                alt={title}
                className="w-full h-48 object-cover"
              />
            </a>

            <div className="p-6">
              <h3 className="text-xl font-semibold mb-2">{title}</h3>
              <p className="text-gray-700 mb-4">{description}</p>
              
              <div className="flex gap-4">
                {liveUrl && (
                  <a
                    href={liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-4 py-2 bg-[#7b4a47] text-white rounded-md hover:bg-[#5a342f] transition"
                  >
                    Live Demo
                  </a>
                )}
                {repoUrl && (
                  <a
                    href={repoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-4 py-2 border border-[#7b4a47] text-[#7b4a47] rounded-md hover:bg-[#7b4a47] hover:text-white transition"
                  >
                    GitHub Repo
                  </a>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
