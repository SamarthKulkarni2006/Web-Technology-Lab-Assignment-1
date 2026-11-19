import React from "react";
import { createRoot } from "react-dom/client";
import { ContainerScroll } from "@/components/ui/container-scroll-animation";
import { AetherFlowBackground } from "@/components/ui/aether-flow-background";
import { SiteNav } from "@/src/components/site-nav";
import "@/src/index.css";

function Biodata() {
  return <>
    <AetherFlowBackground />
    <div className="document-page">
    <header className="document-titlebar"><p className="editorial-section-label">PORTFOLIO / BIO-DATA</p><h1>My Bio-data</h1></header>
    <SiteNav />
    <ContainerScroll titleComponent={<div className="scroll-page-title"><h1>Samarth A Kulkarni</h1><p>Personal Bio-data</p></div>}>
      <div className="container">
        <h2>Personal Details</h2>
        <table className="biodata"><tbody>
          <tr><th>Name</th><td>Samarth A Kulkarni</td></tr>
          <tr><th>Date of Birth</th><td>21/07/2006</td></tr>
          <tr><th>Gender</th><td>Male</td></tr>
          <tr><th>Nationality</th><td>Indian</td></tr>
          <tr><th>Languages Known</th><td>English, Kannada, Hindi</td></tr>
          <tr><th>Hobbies</th><td>Reading, Music, Programming</td></tr>
          <tr><th>Address</th><td>Manikanth Nagar, 6th Cross, Dharwad, Karnataka, 580001</td></tr>
          <tr><th>Email</th><td>samarthkulkarni375@gmail.com</td></tr>
          <tr><th>Phone</th><td>8310309289</td></tr>
        </tbody></table>
        <h2>Declaration</h2>
        <p>I hereby declare that the information provided above is true and correct to the best of my knowledge and belief.</p>
        <p><b>Place:</b> Dharwad</p><p><b>Date:</b> 16/11/2026</p>
        <p><b>Signature:</b></p><p>Samarth A Kulkarni</p>
      </div>
    </ContainerScroll>
    <footer className="document-footer"><span>&copy; 2026 Samarth A Kulkarni</span><a href="./index.html">Back to portfolio ↑</a></footer>
    </div>
  </>;
}

createRoot(document.getElementById("root")!).render(<React.StrictMode><Biodata /></React.StrictMode>);
