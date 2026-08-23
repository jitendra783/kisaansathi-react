import { useNavigate } from "react-router-dom";
import "./SoilBooking.css";

export default function SoilBooking() {

    const navigate = useNavigate();

    // Later this will come from API
    const booking = {

        bookingId: "ST-202607190001",

        status: "Confirmed",

        bookingDate: "19 Jul 2026",

        visitDate: "20 Jul 2026",

        visitTime: "10:00 AM - 12:00 PM",

        lab: "Government Soil Testing Laboratory",

        farmer: "Jitendra Choudhary",

        mobile: "9876543210",

        village: "Kalamboli",

        district: "Raigad",

    };

    return (

        <main className="soil-booking-page">

            <div className="booking-card">

                <div className="booking-header">

                    <div className="booking-icon">

                        🌱

                    </div>

                    <div>

                        <h1>

                            Soil Test Booking

                        </h1>

                        <p>

                            Your booking has been successfully confirmed.

                        </p>

                    </div>

                </div>

                <div className="booking-status">

                    <span className="status confirmed">

                        {booking.status}

                    </span>

                </div>

                <div className="booking-grid">

                    <div>

                        <label>Booking ID</label>

                        <h3>{booking.bookingId}</h3>

                    </div>

                    <div>

                        <label>Booking Date</label>

                        <h3>{booking.bookingDate}</h3>

                    </div>

                    <div>

                        <label>Visit Date</label>

                        <h3>{booking.visitDate}</h3>

                    </div>

                    <div>

                        <label>Preferred Time</label>

                        <h3>{booking.visitTime}</h3>

                    </div>

                    <div>

                        <label>Farmer</label>

                        <h3>{booking.farmer}</h3>

                    </div>

                    <div>

                        <label>Mobile</label>

                        <h3>{booking.mobile}</h3>

                    </div>

                    <div>

                        <label>Village</label>

                        <h3>{booking.village}</h3>

                    </div>

                    <div>

                        <label>District</label>

                        <h3>{booking.district}</h3>

                    </div>

                    <div className="full-width">

                        <label>Assigned Laboratory</label>

                        <h3>{booking.lab}</h3>

                    </div>

                </div>

                <div className="booking-timeline">

                    <h2>

                        Booking Progress

                    </h2>

                    <div className="timeline">

                        <div className="timeline-item completed">

                            ✅ Booking Confirmed

                        </div>

                        <div className="timeline-item active">

                            🚜 Sample Collection

                        </div>

                        <div className="timeline-item">

                            🧪 Laboratory Testing

                        </div>

                        <div className="timeline-item">

                            📄 Report Generation

                        </div>

                        <div className="timeline-item">

                            🤖 AI Recommendation

                        </div>

                    </div>

                </div>

                <div className="booking-actions">

                    <button
                        className="primary-btn"
                        onClick={() => navigate("/soil")}
                    >

                        Back to Soil

                    </button>

                    <button
                        className="secondary-btn"
                    >

                        Download Receipt

                    </button>

                </div>

            </div>

        </main>

    );

}