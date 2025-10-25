
import './App.css';
import { MdFlight } from "react-icons/md";
import { BsBank } from "react-icons/bs"; 
import { CiCoffeeCup } from "react-icons/ci";
import { LuListTodo } from "react-icons/lu"; 
import { TiWeatherPartlySunny } from "react-icons/ti";
import profilePic from './image/1.jpg';

import { MdEmail } from "react-icons/md";
import { FaLinkedin } from "react-icons/fa";

<img src="/1.jpg" alt="Mahek Gandhi" className="profile-pic" />

const App = () => {
  return (
    <div>
     <h1 className='ap'> My Portfolio </h1>
      <nav>
        <ul>
        <a href="#about" >About Me</a>
        <a href="#projects">Projects</a>
        <a href="#skills">Skills</a>
        <a href="#contact">Contact</a>
        </ul>
      </nav>
     
<section id="about">  
  <h2 className='about'>About Me</h2>
  <div className="about-container">
    <img src={profilePic} alt="Mahek Gandhi" className="profile-pic" />
    <p className='p1'>
      Hi, I'm Mahek Gandhi, an IT engineering student passionate about coding, problem-solving, and building innovative tech solutions.
    </p>
  </div>
</section>

      <section id="projects">
  <h2 className='pro'> My Projects</h2>
  <p className='p2'>I enjoy the process of creation and am always exploring new ideas! Below, you can find some of my favorite projects.</p>
  <div className="projects-container">
    <div className="project-box"><MdFlight /> Flight Reservation</div>
    <div className="project-box"><BsBank /> Virtual Banking</div>
    <div className="project-box"><LuListTodo /> To Do List</div>
    <div className="project-box"><CiCoffeeCup /> Blueberry Cafe</div>
    <div className="project-box"><TiWeatherPartlySunny /> Weather Report</div>
  </div>
</section>


      <section id="skills">
  <h2 className="skill">Skills</h2>
  <div className="skills-container">
    <div className="skill-box">HTML</div>
    <div className="skill-box">CSS</div>
    <div className="skill-box">SQL</div>
    <div className="skill-box">Java</div>
    <div className="skill-box">JavaScript</div>
    <div className="skill-box">React</div>
    <div className="skill-box">MERN</div>
  </div>
</section>


<section id="contact">
  <h2 className='con'>Contact</h2>
  <div className="contact-container">
    <div className="contact-item">
      <MdEmail className="contact-icon" />
      <a href="mailto:mahekg2402@gmail.com">mahekg2402@gmail.com</a>
    </div>
    <div className="contact-item">
      <FaLinkedin className="contact-icon" />
      <a 
        href="https://www.linkedin.com/in/mahek-gandhi-76311428b/" 
        target="_blank" 
        rel="noopener noreferrer"
      >
        linkedin.com/in/MAHEK GANDHI
      </a>
    </div>
  </div>
</section>


    </div>
  );
};

export default App;

