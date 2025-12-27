import Image from "next/image";

export default function Projects() {
  const projects = [
    {
      title: "Digital Impacts Webpage",
      description:
        "Digital Impacts is a non-profit organization focused on leveraging technology for social good. This project involved creating a responsive and user-friendly website to showcase their initiatives and impact.",
      image: "/digital-impacts-project.png",
      link: "https://github.com/AcidBunny111/Digital-Impacts",
    },
    {
      title: "College Admission Form",
      description:
        "A college admission form project built using react, featuring form validation and responsive design.",
      image: "/college-form.png",
      link: "https://github.com/AcidBunny111/Admission-Form",
    },
    {
      title: "Calculator",
      description:
        "A Calculator made on React next.",
      image: "/burger-builder.png",
      link: "https://github.com/AcidBunny111/Calculator",
    },
  ];

  return (
    <div className="text-center px-4 md:px-16 bg-white">
      <div className="mt-20">
        <h1 className="text-4xl font-bold mb-2">Projects</h1>
        <hr className="w-24 mx-auto border-2 border-blue-500 my-4" />
      </div>

    
      {projects.map((project, index) => (
        <div
          key={index}
          className="flex flex-col md:flex-row items-center justify-center gap-10 my-16"
        >
      
          <div className="w-full md:w-1/2 h-[300px] relative rounded-lg overflow-hidden shadow-lg">
            <Image
              src={project.image}
              alt={project.title}
              fill
              className="object-cover"
            />
          </div>


          <div className="flex-1 flex flex-col justify-center text-center md:text-left">
            <h3 className="text-2xl font-bold mb-4">{project.title}</h3>
            <p className="text-gray-600 mb-6">{project.description}</p>
            <a
              href={project.link}
              target="_blank"
              rel="noopener noreferrer"
            >
              <button className="px-6 py-3 bg-blue-600 text-white font-bold rounded-lg hover:bg-blue-700 transition">
                View Project
              </button>
            </a>
          </div>
        </div>
      ))}
    </div>
  );
}
