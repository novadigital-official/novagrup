import { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = "https://www.novaorganizasyon7.com.tr";
  const lastModified = new Date();

  return [
    { url: baseUrl, lastModified, changeFrequency: "weekly", priority: 1.0 },
    { url: `${baseUrl}/antalya-ikamet-izni-danismanligi`, lastModified, changeFrequency: "weekly", priority: 0.9 },
    { url: `${baseUrl}/ogrenci-vizesi-danismanligi`, lastModified, changeFrequency: "weekly", priority: 0.9 },
    { url: `${baseUrl}/calisma-izni-dosya-danismanligi`, lastModified, changeFrequency: "weekly", priority: 0.9 },
    { url: `${baseUrl}/en/antalya-residence-permit`, lastModified, changeFrequency: "weekly", priority: 0.9 },
    { url: `${baseUrl}/ru/vnzh-v-antalii`, lastModified, changeFrequency: "weekly", priority: 0.9 },
    { url: `${baseUrl}/antalya-kapali-mahalleler-ikamet-izni`, lastModified, changeFrequency: "weekly", priority: 0.85 },
    { url: `${baseUrl}/antalya-ikamet-izni-uzatma`, lastModified, changeFrequency: "weekly", priority: 0.85 },
    { url: `${baseUrl}/calisma-izni-5-turk-sarti-kriterleri`, lastModified, changeFrequency: "weekly", priority: 0.85 },
    { url: `${baseUrl}/yurt-disi-ogrenci-vizesi-evrak-listesi`, lastModified, changeFrequency: "weekly", priority: 0.85 },
  ];
}
