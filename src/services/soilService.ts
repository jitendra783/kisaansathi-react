import { KisaanAPI } from "../api/kisanService";

const SoilService = {

    getSoilReport() {
        return KisaanAPI.getSoilReport();
    },

    getSoilRecommendation() {
        return KisaanAPI.getSoilRecommendation();
    },

    getSoilTypes() {
        return KisaanAPI.getSoilTypes();
    },

    createSoilTest(data: unknown) {
        return KisaanAPI.createSoilTest(data);
    }

};

export default SoilService;