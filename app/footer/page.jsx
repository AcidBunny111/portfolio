export default function Footer() {
  return (
    <footer className="bg-black text-white py-8">
      <div className="container mx-auto flex flex-col md:flex-row justify-between items-center px-4">
        <div className="mb-6 md:mb-0 text-center md:text-left">
          <h1 className="text-xl font-bold mb-4">Muhammad Abdullah</h1>
          <p className="text-gray-400">Web Developer & Designer</p>
        </div>

        <div className="text-center md:text-right">
          <h2 className="font-bold mb-4 text-center">SOCIALS</h2>
          <div className="flex justify-center md:justify-end gap-4">
            <a href="https://www.youtube.com/@acidbunny7935" target="_blank" rel="noopener noreferrer">
              <img src="/youtube.png" alt="YouTube" className="w-6 h-6" />
            </a>
            <a href="https://twitter.com" target="_blank" rel="noopener noreferrer">
              <img src="/twitter.png" alt="Twitter" className="w-6 h-6" />
            </a>
            <a href="https://www.instagram.com/_abdullah_re/" target="_blank" rel="noopener noreferrer">
              <img src="/insta.png" alt="Instagram" className="w-6 h-6" />
            </a>
            <a href="https://www.linkedin.com/in/muhammad-abdullah-4b5914247/" target="_blank" rel="noopener noreferrer">
              <img src="/linkedin.png" alt="LinkedIn" className="w-6 h-6" />
            </a>
            <a href="https://github.com/AcidBunny111" target="_blank" rel="noopener noreferrer">
              <img src="/git.png" alt="GitHub" className="w-6 h-6" />
            </a>
          </div>
        </div>
      </div>

      <hr className="border-gray-700 my-6" />
      <p className="text-center text-gray-400 text-sm">
        &copy; 2024 Muhammad Abdullah. All rights reserved.
      </p>
    </footer>
  );
}
