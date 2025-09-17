import "./Advisors.css";

interface Advisor {
  id: number;
  name: string;
  specialty: string;
  photoUrl: string;
  contact: string;
}

const advisors: Advisor[] = [
  {
    id: 1,
    name: "Dr. Rajesh Kumar",
    specialty: "Crop Specialist",
    photoUrl: "/images/advisors/rajesh_kumar.jpg",
    contact: "rajesh.kumar@example.com",
  },
  {
    id: 2,
    name: "Dr. Anita Singh",
    specialty: "Soil Health Expert",
    photoUrl: "/images/advisors/anita_singh.jpg",
    contact: "anita.singh@example.com",
  },
  {
    id: 3,
    name: "Mr. Suresh Patel",
    specialty: "Pest Control Advisor",
    photoUrl: "/images/advisors/suresh_patel.jpg",
    contact: "suresh.patel@example.com",
  },
];

export default function Advisors() {
  return (
    <div className="advisors-container">
      <h1>👨‍⚕️ Advisors</h1>
      <div className="advisors-list">
        {advisors.map(({ id, name, specialty, photoUrl, contact }) => (
          <div key={id} className="advisor-card">
            <img src={photoUrl} alt={`${name}`} className="advisor-photo" />
            <div className="advisor-info">
              <h3>{name}</h3>
              <p><strong>Specialty:</strong> {specialty}</p>
              <p><strong>Contact:</strong> {contact}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
