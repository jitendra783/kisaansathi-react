import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./SoilTestForm.css";

interface BookingForm {

    farmerName: string;

    mobile: string;

    email: string;

    state: string;

    district: string;

    village: string;

    landArea: string;

    crop: string;

    irrigation: string;

    preferredDate: string;

    remarks: string;

}

export default function SoilTestForm() {

    const navigate = useNavigate();

    const [step, setStep] = useState(1);

    const [loading, setLoading] = useState(false);

    const [form, setForm] = useState<BookingForm>({

        farmerName: "",

        mobile: "",

        email: "",

        state: "",

        district: "",

        village: "",

        landArea: "",

        crop: "",

        irrigation: "",

        preferredDate: "",

        remarks: "",

    });

    const handleChange = (

        e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>

    ) => {

        setForm({

            ...form,

            [e.target.name]: e.target.value,

        });

    };

    const next = () => setStep(step + 1);

    const back = () => setStep(step - 1);

    const submit = async () => {

        try {

            setLoading(true);

            console.log(form);

            // await KisaanAPI.bookSoilTest(form);

            navigate("/soil/booking-success");

        } finally {

            setLoading(false);

        }

    };

    return (

        <div className="soil-form-page">

            <div className="soil-form-card">

                <div className="form-header">

                    <h1>

                        🧪 Book Soil Test

                    </h1>

                    <p>

                        Complete the information below to schedule your soil testing.

                    </p>

                </div>

                <div className="stepper">

                    <div className={step >= 1 ? "active" : ""}>
                        Farmer
                    </div>

                    <div className={step >= 2 ? "active" : ""}>
                        Farm
                    </div>

                    <div className={step >= 3 ? "active" : ""}>
                        Schedule
                    </div>

                    <div className={step >= 4 ? "active" : ""}>
                        Review
                    </div>

                </div>
                        {/* ===========================================
                    STEP 1
                =========================================== */}

                {step === 1 && (

                    <div className="form-step">

                        <h2>👨‍🌾 Farmer Details</h2>

                        <div className="form-grid">

                            <div className="form-group">

                                <label>Farmer Name *</label>

                                <input
                                    type="text"
                                    name="farmerName"
                                    value={form.farmerName}
                                    onChange={handleChange}
                                    placeholder="Enter farmer name"
                                />

                            </div>

                            <div className="form-group">

                                <label>Mobile Number *</label>

                                <input
                                    type="tel"
                                    name="mobile"
                                    value={form.mobile}
                                    onChange={handleChange}
                                    placeholder="9876543210"
                                />

                            </div>

                            <div className="form-group">

                                <label>Email</label>

                                <input
                                    type="email"
                                    name="email"
                                    value={form.email}
                                    onChange={handleChange}
                                    placeholder="example@gmail.com"
                                />

                            </div>

                            <div className="form-group">

                                <label>State *</label>

                                <input
                                    type="text"
                                    name="state"
                                    value={form.state}
                                    onChange={handleChange}
                                    placeholder="Maharashtra"
                                />

                            </div>

                            <div className="form-group">

                                <label>District *</label>

                                <input
                                    type="text"
                                    name="district"
                                    value={form.district}
                                    onChange={handleChange}
                                    placeholder="Raigad"
                                />

                            </div>

                            <div className="form-group">

                                <label>Village *</label>

                                <input
                                    type="text"
                                    name="village"
                                    value={form.village}
                                    onChange={handleChange}
                                    placeholder="Village Name"
                                />

                            </div>

                        </div>

                        <div className="form-actions">

                            <button
                                className="next-btn"
                                onClick={next}
                            >

                                Next →

                            </button>

                        </div>

                    </div>

                )}

                {/* ===========================================
                    STEP 2
                =========================================== */}

                {step === 2 && (

                    <div className="form-step">

                        <h2>🌾 Farm Details</h2>

                        <div className="form-grid">

                            <div className="form-group">

                                <label>Land Area (Acres)</label>

                                <input
                                    type="number"
                                    name="landArea"
                                    value={form.landArea}
                                    onChange={handleChange}
                                    placeholder="2.5"
                                />

                            </div>

                            <div className="form-group">

                                <label>Current Crop</label>

                                <select
                                    name="crop"
                                    value={form.crop}
                                    onChange={handleChange}
                                >

                                    <option value="">Select Crop</option>

                                    <option>Wheat</option>

                                    <option>Rice</option>

                                    <option>Soybean</option>

                                    <option>Cotton</option>

                                    <option>Sugarcane</option>

                                    <option>Maize</option>

                                    <option>Pulses</option>

                                </select>

                            </div>

                            <div className="form-group">

                                <label>Irrigation Type</label>

                                <select
                                    name="irrigation"
                                    value={form.irrigation}
                                    onChange={handleChange}
                                >

                                    <option value="">Select</option>

                                    <option>Drip Irrigation</option>

                                    <option>Sprinkler</option>

                                    <option>Canal</option>

                                    <option>Borewell</option>

                                    <option>Rain Fed</option>

                                </select>

                            </div>

                        </div>

                        <div className="form-actions">

                            <button
                                className="back-btn"
                                onClick={back}
                            >

                                ← Back

                            </button>

                            <button
                                className="next-btn"
                                onClick={next}
                            >

                                Next →

                            </button>

                        </div>

                    </div>

                )}
                        {/* ===========================================
                    STEP 3
                =========================================== */}

                {step === 3 && (

                    <div className="form-step">

                        <h2>📅 Schedule Soil Test</h2>

                        <div className="form-grid">

                            <div className="form-group">

                                <label>Preferred Date *</label>

                                <input
                                    type="date"
                                    name="preferredDate"
                                    value={form.preferredDate}
                                    onChange={handleChange}
                                />

                            </div>

                            <div className="form-group full-width">

                                <label>Additional Remarks</label>

                                <textarea
                                    rows={5}
                                    name="remarks"
                                    value={form.remarks}
                                    onChange={handleChange}
                                    placeholder="Mention anything about your farm, soil issues, location, or special instructions..."
                                />

                            </div>

                        </div>

                        <div className="form-actions">

                            <button
                                className="back-btn"
                                onClick={back}
                            >

                                ← Back

                            </button>

                            <button
                                className="next-btn"
                                onClick={next}
                            >

                                Review →

                            </button>

                        </div>

                    </div>

                )}

                {/* ===========================================
                    STEP 4
                =========================================== */}

                {step === 4 && (

                    <div className="form-step">

                        <h2>📋 Review Booking</h2>

                        <div className="review-card">

                            <div className="review-item">

                                <strong>Farmer</strong>

                                <span>{form.farmerName}</span>

                            </div>

                            <div className="review-item">

                                <strong>Mobile</strong>

                                <span>{form.mobile}</span>

                            </div>

                            <div className="review-item">

                                <strong>Email</strong>

                                <span>{form.email || "-"}</span>

                            </div>

                            <div className="review-item">

                                <strong>State</strong>

                                <span>{form.state}</span>

                            </div>

                            <div className="review-item">

                                <strong>District</strong>

                                <span>{form.district}</span>

                            </div>

                            <div className="review-item">

                                <strong>Village</strong>

                                <span>{form.village}</span>

                            </div>

                            <div className="review-item">

                                <strong>Land Area</strong>

                                <span>{form.landArea} Acres</span>

                            </div>

                            <div className="review-item">

                                <strong>Crop</strong>

                                <span>{form.crop}</span>

                            </div>

                            <div className="review-item">

                                <strong>Irrigation</strong>

                                <span>{form.irrigation}</span>

                            </div>

                            <div className="review-item">

                                <strong>Preferred Date</strong>

                                <span>{form.preferredDate}</span>

                            </div>

                            <div className="review-item full">

                                <strong>Remarks</strong>

                                <span>{form.remarks || "-"}</span>

                            </div>

                        </div>

                        <div className="form-actions">

                            <button
                                className="back-btn"
                                onClick={back}
                            >

                                ← Back

                            </button>

                            <button
                                className="submit-btn"
                                disabled={loading}
                                onClick={submit}
                            >

                                {loading
                                    ? "Submitting..."
                                    : "Confirm Booking"}

                            </button>

                        </div>

                    </div>

                )}

            </div>

        </div>

    );

}