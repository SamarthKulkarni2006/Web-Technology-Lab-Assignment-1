import React from "react";
import { createRoot } from "react-dom/client";
import { ContainerScroll } from "@/components/ui/container-scroll-animation";
import { AetherFlowBackground } from "@/components/ui/aether-flow-background";
import { SiteNav } from "@/src/components/site-nav";
import "@/src/index.css";

function Resume() {
  return <>
    <AetherFlowBackground />
    <div className="document-page">
    <header className="document-titlebar"><p className="editorial-section-label">PORTFOLIO / RESUME</p><h1>My Resume</h1></header>
    <SiteNav />
    <ContainerScroll titleComponent={<div className="scroll-page-title"><h1>Samarth A Kulkarni</h1><p>Resume · Education · Skills · Projects</p></div>}>
      <div className="container">
        <h2>Personal Information</h2>
        <p><b>Name:</b> Samarth A Kulkarni</p>
        <p><b>Email:</b> samarthkulkarni375@gmail.com</p>
        <p><b>Phone:</b> 8310309289</p>
        <p><b>Address:</b> Manikanth Nagar, 6th Cross, Dharwad, Karnataka, 580001</p>
        <h2>Career Objective</h2>
        <p>To obtain a challenging position where I can use my technical knowledge and skills to contribute to the growth of the organization and develop my professional career.</p>
        <h2>Educational Qualification</h2>
        <table><thead><tr><th>Qualification</th><th>Institution</th><th>Year</th><th>Percentage</th></tr></thead><tbody>
          <tr><td>B.E.</td><td>Jain College Of Engineering And Technology</td><td>2026 (3rd Year)</td><td>7.3 CGPA (Current)</td></tr>
          <tr><td>PUC</td><td>Prism PU College</td><td>2024</td><td>79.66%</td></tr>
          <tr><td>SSLC</td><td>Shanti Sadan High School</td><td>2022</td><td>80.16%</td></tr>
        </tbody></table>
        <h2>Technical Skills</h2><ul><li>Python</li><li>Database Management</li><li>HTML and CSS</li><li>Excel</li><li>PowerBI</li></ul>
        <h2>Projects</h2><ul><li>Student Management System</li><li>Online Library Management System</li><li>Personal Portfolio Website</li></ul>
        <h2>Achievements</h2><ul><li>Participated in Technical Quiz</li><li>Completed Web Development Workshop</li><li>Participated in Coding Competition</li></ul>
        <h2>Hobbies</h2><ul><li>Reading</li><li>Programming</li><li>Listening to Music</li></ul>
      </div>
    </ContainerScroll>
    <footer className="document-footer"><span>&copy; 2026 Samarth A Kulkarni</span><a href="./index.html">Back to portfolio ↑</a></footer>
    </div>
  </>;
}

createRoot(document.getElementById("root")!).render(<React.StrictMode><Resume /></React.StrictMode>);
