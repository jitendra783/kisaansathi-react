import { KisaanAPI } from "../api/kisanService";

export const getCrops = () => KisaanAPI.getCrops();

export const getCrop = (id: number) => KisaanAPI.getCrop(id);