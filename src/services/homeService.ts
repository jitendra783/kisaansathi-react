import { KisaanAPI } from "../api/kisanService";

export const getBanners = () => KisaanAPI.getBanners();

export const getVideos = () => KisaanAPI.getVideos();

export const getFeeds = () => KisaanAPI.getFeeds();

export const getForecast = (lat: number, lng: number) =>
    KisaanAPI.getForecast(lat, lng);