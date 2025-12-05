import About from './about/page';
import Contact from './contact/page';
import Footer from './footer/page';
import Home from './home/page';
import Projects from './projects/page';
export default function Homepage() {
  return (
    <div>
    <Home />
    <About />
    <Projects />
    <Contact />
    <Footer />
    </div>
  );
}
