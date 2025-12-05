export default function About() {
  return (
    <div className="bg-gray-100 min-h-screen flex flex-col items-center justify-center p-8">
      <div className="mb-10">
        <h1 className="text-4xl font-bold mb-2 text-center">About Me</h1>
        <hr className="border-t-4 border-blue-500 w-20 mx-auto"  />
        <p className="text-center max-w-xl">
          4th Semester Student in IBIT- University of the Punjab pursuing my degree in BBIT.
          ICT-PF-OOP-DLD as my relevant subjects in the field of development.
        </p>
      </div>

      <div className="flex flex-col md:flex-row gap-10 items-center">
        <div className="flex-1 text-center md:text-left">
          <h2 className="text-2xl font-semibold mb-4">Get to know me!</h2>
          <p className="mb-6 max-w-md mx-auto md:mx-0">
            Hey! It's Abdullah and I'm a Mern-Stack Web Developer located in Lahore-Pakistan. 
            I've done remote projects for myself, Learned the stack at PNY-Arfa.
            <br />
            Before this I was working in Sales as well as content writing as a freelancer. 
            After learning C++ properly in University, my love for coding languages and programming awakened and led me here!
          </p>
          <a href="/contact">
            <button className="mt-4 px-6 py-3 bg-blue-500 text-white font-bold rounded-lg hover:bg-blue-600 transition">
              Contact
            </button>
          </a>
        </div>

        <div className="flex-1 text-center">
          <h2 className="text-2xl font-semibold mb-4">My Skills</h2>
          <div className="flex flex-wrap justify-center gap-2">
            {["HTML", "CSS", "Javascript", "C++", "React", "Next.js", "Node.js"].map(skill => (
              <span key={skill} className="px-4 py-2 bg-gray-200 text-black font-bold rounded">
                {skill}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
