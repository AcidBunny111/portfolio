import Image from "next/image";

export default function Home() {
  return (
    <div>
      <nav className="flex items-center justify-between p-2 bg-white fixed top-0 left-0 w-full z-50">
        <div className="flex items-center space-x-4">
          <Image
            className="img rounded-full"
            src="/me.jpg"
            alt="Logo"
            width={100}
            height={100}
          />
          <p className="text-xl font-bold hover:text-[#0062C9] hover:cursor-pointer">Muhammad Abdullah</p>
        </div>


        <div>
          <ul className="flex space-x-7 text-xl font-medium">
            <li>
              <a className="hover:text-[#0062C9]" href="/">Home</a>
            </li>
            <li>
              <a className="hover:text-[#0062C9]" href="/about">About</a>
            </li>
            <li>
              <a className="hover:text-[#0062C9]" href="/projects">projects</a>
            </li>
            <li>
              <a className="hover:text-[#0062C9]" href="/contact">Contact</a>
            </li>
          </ul>
        </div>
      </nav>


      <div>
        <div className="relative h-screen">




          <Image
            src="/bg.svg"
            alt="background"
            fill
            className="object-cover"
          />


          <div className="fixed top-1/2 left-0 transform -translate-y-1/2 flex flex-col space-y-2 border border-white/90 bg-white/10 rounded-md p-1 backdrop-blur-sm z-20">
            <a
              href="https://www.instagram.com/_abdullah_re/"
              className="flex items-center justify-center w-12 h-12 border border-white rounded-md"
            >
              <Image src="/insta.png" alt="Instagram" width={24} height={24} />
            </a>

            <a
              href="https://github.com/AcidBunny111"
              className="flex items-center justify-center w-12 h-12 border border-white rounded-md"
            >
              <Image src="/git.png" alt="GitHub" width={24} height={24} />
            </a>

            <a
              href="https://www.youtube.com/@acidbunny7935"
              className="flex items-center justify-center w-12 h-12 border border-white rounded-md"
            >
              <Image src="/youtube.png" alt="YouTube" width={24} height={24} />
            </a>

            <a
              href="https://www.linkedin.com/in/muhammad-abdullah-4b5914247/"
              className="flex items-center justify-center w-12 h-12 border border-white rounded-md"
            >
              <Image src="/linkedin.png" alt="LinkedIn" width={24} height={24} />
            </a>

            <a
              href="https://twitter.com"
              className="flex items-center justify-center w-12 h-12 border border-white rounded-md"
            >
              <Image src="/twitter.png" alt="Twitter" width={24} height={24} />
            </a>
          </div>

          <div className="absolute inset-0 bg-blue-500 opacity-70"></div>


          <div className="relative z-10 flex flex-col items-center justify-center h-full text-white  p-4 text-center" >
            <h1 className="text-5xl font-bold">Hey, My name is Muhammad Abdullah</h1>
            <p className="mt-10 text-s font-bold"> Curiosity on how the websites work led me here, I am really intruiged by coding languages in general and want to learn as much as I possibly can. </p>

            <a href="/projects">
              <button className="mt-10 px-6 py-3 bg-white text-blue-800 font-bold rounded-lg hover:cursor-pointer">
                PROJECTS
              </button>
            </a>

          </div>
        </div>
      </div>
    </div>
  );
}
