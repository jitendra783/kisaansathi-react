import { useEffect, useState } from "react";

import "./Soil.css";

import SoilBanner from "./components/SoilBanner";
import SoilOverview from "./components/SoilOverview";
import SoilReport from "./components/SoilReport";
import SoilRecommendation from "./components/SoilRecommendation";
import SoilTypes from "./components/SoilTypes";
import SoilTips from "./components/SoilTips";

import SoilTestCard from "./booking/SoilTestCard";

import SoilService from "../../services/soilService";
import { useLanguage } from "../../context/LanguageContext";

export default function Soil() {
  const { t } = useLanguage();

    const [loading, setLoading] = useState(true);

    const [report, setReport] = useState<any>();

    const [recommendation, setRecommendation] = useState<any>();

    const [soilTypes, setSoilTypes] = useState<any[]>([]);

    const [error, setError] = useState("");

    useEffect(() => {

        loadSoilData();

    }, []);

    async function loadSoilData() {

        try {

            setLoading(true);

            const [

                reportResponse,

                recommendationResponse,

                soilTypesResponse,

            ] = await Promise.allSettled([

                SoilService.getSoilReport(),

                SoilService.getSoilRecommendation(),

                SoilService.getSoilTypes(),

            ]);

            if (reportResponse.status === "fulfilled") {

                setReport(reportResponse.value.data);

            }

            if (recommendationResponse.status === "fulfilled") {

                setRecommendation(recommendationResponse.value.data);

            }

            if (soilTypesResponse.status === "fulfilled") {

                setSoilTypes(soilTypesResponse.value.data);

            }

        } catch (err) {

            console.error(err);

            setError("Unable to load soil information.");

        } finally {

            setLoading(false);

        }

    }

    if (loading) {

        return (

            <div className="soil-loading">

                <h2>

                    🌱 {t("soil.loading")}

                </h2>

            </div>

        );

    }

    if (error) {

        return (

            <div className="soil-error">

                <h2>{error}</h2>

            </div>

        );

    }

    return (

        <main className="soil-page">

            <SoilBanner />

            <SoilOverview
                report={report}
            />

            <SoilReport
                report={report}
            />

            <SoilRecommendation
                recommendation={recommendation}
            />

            <SoilTypes
                soilTypes={soilTypes}
            />

            <SoilTips />

            <SoilTestCard />

        </main>

    );

}