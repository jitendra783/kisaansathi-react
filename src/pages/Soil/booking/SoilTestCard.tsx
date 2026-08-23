import { useNavigate } from "react-router-dom";
import "./SoilTestCard.css";

export default function SoilTestCard() {

    const navigate = useNavigate();

    return (

        <section className="soil-booking-card">

            <div className="booking-content">

                <span className="booking-badge">

                    🌱 Government Approved Soil Testing

                </span>

                <h2>

                    Know Your Soil.
                    Increase Your Yield.

                </h2>

                <p>

                    Book a professional soil test and receive a complete
                    Soil Health Card with nutrient analysis, fertilizer
                    recommendations, crop suggestions and irrigation advice.

                </p>

                <div className="booking-features">

                    <div className="booking-feature">

                        <span>🧪</span>

                        Government Certified Lab

                    </div>

                    <div className="booking-feature">

                        <span>📄</span>

                        Digital Soil Health Card

                    </div>

                    <div className="booking-feature">

                        <span>🚜</span>

                        Farm Sample Collection

                    </div>

                    <div className="booking-feature">

                        <span>🤖</span>

                        AI Recommendations

                    </div>

                </div>

                <button

                    className="booking-button"

                    onClick={() => navigate("/soil/book")}

                >

                    Book Soil Test

                </button>

            </div>

            <div className="booking-image">

                <img
                    src="/images/soil-banner.png"
                    alt="Soil Test"
                />

            </div>

        </section>

    );

}