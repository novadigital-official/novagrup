import { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = "https://www.novaorganizasyon7.com.tr";
  const lastModified = new Date("2026-12-31T00:00:00.000Z");

  const residenceAlternates = {
    languages: {
      tr: `${baseUrl}/antalya-ikamet-izni-danismanligi`,
      en: `${baseUrl}/en/antalya-residence-permit`,
      ru: `${baseUrl}/ru/vnzh-v-antalii`,
    },
  };

  return [
    { url: baseUrl, lastModified, changeFrequency: "weekly", priority: 1.0 },
    {
      url: `${baseUrl}/antalya-ikamet-izni-danismanligi`,
      lastModified,
      changeFrequency: "weekly",
      priority: 0.95,
      alternates: residenceAlternates,
    },
    {
      url: `${baseUrl}/en/antalya-residence-permit`,
      lastModified,
      changeFrequency: "weekly",
      priority: 0.95,
      alternates: residenceAlternates,
    },
    {
      url: `${baseUrl}/ru/vnzh-v-antalii`,
      lastModified,
      changeFrequency: "weekly",
      priority: 0.95,
      alternates: residenceAlternates,
    },
    { url: `${baseUrl}/calisma-izni-dosya-danismanligi`, lastModified, changeFrequency: "weekly", priority: 0.9 },
    { url: `${baseUrl}/ogrenci-vizesi-danismanligi`, lastModified, changeFrequency: "weekly", priority: 0.9 },
    { url: `${baseUrl}/antalya-kapali-mahalleler-ikamet-izni`, lastModified, changeFrequency: "weekly", priority: 0.85 },
    { url: `${baseUrl}/antalya-ikamet-izni-uzatma`, lastModified, changeFrequency: "weekly", priority: 0.85 },
    { url: `${baseUrl}/calisma-izni-5-turk-sarti-kriterleri`, lastModified, changeFrequency: "weekly", priority: 0.85 },
    { url: `${baseUrl}/yurt-disi-ogrenci-vizesi-evrak-listesi`, lastModified, changeFrequency: "weekly", priority: 0.85 },
  ];
}
