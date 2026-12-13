import "./projects.css";
import PCBViewer from "../components/PCBViewer";
import ProjectHeader from "../components/ProjectHeader";

const LUXRAY_SLIDES_EMBED_URL =
  "https://docs.google.com/presentation/d/1UtOfeGN1yZrTWmbutOzvSv_QIrOEfHaBxjbP2yc92Bc/embed?start=false&loop=false";

export default function Luxray() {
  return (
    <main>
      {/* Introduction */}
      <ProjectHeader
        title="luX-Ray"
        image="/img/Luxray/luxray_real.jpg"
        role="Electrical and Computer Technical Lead"
        timeline="July 2026 – December 2026"
        tools={["Leadership", "Altium", "Robotics"]}
      />
      {/* Project */}
      <section className="project-block">
        <h2 className="section-heading">Purpose</h2>

        <p>
          Lumafield's CT scanners must be manually swept for radiation leaks
          before shipping, a process that takes an operator 30 to 60 minutes per
          machine. Our goal is to build an automated gantry system that moves a
          radiation sensor around the exterior of the scanner, replicating this
          manual sweep with a repeatable mechanical motion. The system will flag
          unsafe readings, avoid collisions with the scanner's exterior, and
          free up operator time.
        </p>

        <p>
          For this project, I am the electrical and computer technical lead,
          managing 4 electrical engineers and 3 firmware engineers. My role
          centers on mentoring the team through schematic and layout reviews,
          prototyping decisions, and firmware architecture, while directing the
          electrical and firmware subsystem designs. I lead the
          electromechanical integration between the gantry and its sensors,
          motors, and control electronics. This project pushes me to think
          beyond my own designs and focus on the bigger picture, coordinating
          multiple subsystems while helping my team build the judgement to make
          strong design decisions.
        </p>
      </section>

      <section className="project-block">
        <h2 className="section-heading">Design Process</h2>

        {/* Electrical */}
        <div className="project-part electrical">
          <h3 className="subheading">Electrical</h3>
          <div className="part-body">
            <h4 className="topic">PCB Designs</h4>

            <p>
              The core part of the electrical system consists of two boards. The
              main board handles control for the xyz linear motors, limit
              switches, USB-C connection to the app, E-stop, and LED tower. The
              second board is placed on the end effector and manages the
              rotational movement, IMU, distance sensor, and radeye data. These
              two boards communicate through CAN, sending all data eventually to
              the app.
            </p>
            <p>
              Since all wiring was located on the top part of the frame, over
              120ft was routed through cable chain.
            </p>
            <h4 className="topic">Main PCB</h4>
            <PCBViewer modelPath="/models/MainboardPCB.glb" fullWidth />

            <h4 className="topic">Motorboard PCB</h4>
            <PCBViewer modelPath="/models/MotorboardPCB.glb" fullWidth />
          </div>
        </div>

        {/* Final Result */}
        <div className="project-part result">
          <h3 className="subheading">Final Result</h3>
          <div className="part-body">
            <h4 className="topic">Overview</h4>
            <div className="slides-container">
              <iframe
                src={LUXRAY_SLIDES_EMBED_URL}
                title="luX-Ray Project Slides"
                allowFullScreen
              ></iframe>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
