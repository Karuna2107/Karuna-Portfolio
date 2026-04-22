// filepath: c:\Users\91935\Desktop\Portfolio-Atish\my-portfolio\src\pages\experience\Experience.jsx
import { motion } from "framer-motion";
import PageHeader from "../../components/PageHeader";
import Footer from "../../components/Footer";

const internships = [
  {
    company: "Eduskills",
    role: "Full Stack Development Intern",
    duration: "Completed",
    location: "Remote",
    highlights: [
      "Completed Full Stack Development internship under Eduskills program.",
      "Worked on frontend development using HTML, CSS, JavaScript, and React.",
      "Developed backend services using Node.js and Express.js.",
      "Gained hands-on experience with databases and full-stack project structure.",
      "Built and deployed real-world web applications.",
    ],
  },
  {
    company: "MongoDB",
    role: "MongoDB Atlas Certification",
    duration: "Completed",
    location: "Online",
    highlights: [
      "Successfully completed MongoDB Atlas certification.",
      "Learned cloud database management using MongoDB Atlas.",
      "Worked with NoSQL database concepts and document-based storage.",
      "Performed CRUD operations and database deployment on cloud.",
      "Understood database scaling, security, and performance optimization.",
    ],
  },
];

const Experience = () => {
  return (
    <section className="experience" style={{ color: "var(--text-color)" }}>
      <div className="container" style={{ marginTop: "2rem" }}>
        <PageHeader title="Experience" description="Internship & Certifications" />

        <div className="row" style={{ marginTop: "1.5rem", rowGap: "1rem" }}>
          {internships.map((item, index) => (
            <div className="col-12" key={`${item.company}-${item.role}`}>
              <motion.article
                initial={{ y: 18, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.35, delay: index * 0.1 }}
                style={{
                  border: "1px solid var(--grey)",
                  borderRadius: "12px",
                  padding: "1rem 1.2rem",
                  background: "var(--bg2-color)",
                  color: "var(--text-color)",
                }}
              >
                <h4 style={{ marginBottom: "0.35rem", color: "var(--text-color)" }}>
                  {item.role}
                </h4>
                <p style={{ marginBottom: "0.5rem", color: "var(--hl-color)" }}>
                  {item.company} • {item.location}
                </p>
                <p style={{ marginBottom: "0.8rem", opacity: 0.85, color: "var(--text-color)" }}>
                  {item.duration}
                </p>

                <ul style={{ margin: 0, paddingLeft: "1.1rem" }}>
                  {item.highlights.map((point) => (
                    <li key={point} style={{ marginBottom: "0.45rem", color: "var(--text-color)" }}>
                      {point}
                    </li>
                  ))}
                </ul>
              </motion.article>
            </div>
          ))}
        </div>
      </div>

      <Footer />
    </section>
  );
};

export default Experience;