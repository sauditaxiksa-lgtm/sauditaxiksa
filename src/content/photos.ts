import type { StaticImageData } from "next/image";
import riyadh from "@/images/riyadh.jpg";
import jeddah from "@/images/jeddah.jpg";
import makkah from "@/images/makkah.jpg";
import madinah from "@/images/madinah.jpg";
import causeway from "@/images/causeway.jpg";
import bahrain from "@/images/bahrain.jpg";
import dubai from "@/images/dubai.jpg";
import doha from "@/images/doha.jpg";
import kuwait from "@/images/kuwait.jpg";
import amman from "@/images/amman.jpg";
import highway from "@/images/highway.jpg";
import jeddahAirport from "@/images/jeddah-airport.jpg";
import riyadhAirport from "@/images/riyadh-airport.jpg";
import dammamAirport from "@/images/dammam-airport.jpg";
import sedan from "@/images/sedan.jpg";
import suv from "@/images/suv.jpg";
import van from "@/images/van.jpg";
import minibus from "@/images/minibus.jpg";
import coaster from "@/images/coaster.jpg";
import riyadhNight from "@/images/riyadh-night.jpg";
import madinahUmbrellas from "@/images/madinah-umbrellas.jpg";
import causewayRoad from "@/images/causeway-road.jpg";
import suvInterior from "@/images/suv-interior.jpg";
import dubaiNight from "@/images/dubai-night.jpg";
import jeddahHall from "@/images/jeddah-hall.jpg";
import abha from "@/images/abha.jpg";
import hail from "@/images/hail.jpg";
import yanbu from "@/images/yanbu.jpg";
import najran from "@/images/najran.jpg";
import jazan from "@/images/jazan.jpg";
import qassim from "@/images/qassim.jpg";
import jubail from "@/images/jubail.jpg";
import dammam from "@/images/dammam.jpg";
import alula from "@/images/alula.jpg";
import hejazStation from "@/images/hejaz-station.jpg";
import taif from "@/images/taif.jpg";
import abudhabi from "@/images/abudhabi.jpg";
import khobar from "@/images/khobar.jpg";
import alahsa from "@/images/alahsa.jpg";

/** Every photo needs its author and licence here: most licences require the credit, which /photo-credits shows. */
export type Photo = { src: StaticImageData; en: string; ar: string; title: string; by: string; licence: string; licenceUrl: string; page: string };
export const photos = {
  "riyadh": { src: riyadh, en: "Riyadh's financial district above a highway interchange", ar: "الحي المالي في الرياض فوق تقاطع طرق سريعة",
    title: "KAFD 20230411 114853", by: "Ahmed", licence: "CC BY-SA 4.0", licenceUrl: "https://creativecommons.org/licenses/by-sa/4.0", page: "https://commons.wikimedia.org/wiki/File:KAFD_20230411_114853.jpg" },
  "jeddah": { src: jeddah, en: "The seafront promenade on Jeddah Corniche", ar: "ممشى كورنيش جدة على البحر",
    title: "Jeddah Corniche (1)", by: "Radosław Botev", licence: "CC BY 3.0 pl", licenceUrl: "https://creativecommons.org/licenses/by/3.0/pl/deed.en", page: "https://commons.wikimedia.org/wiki/File:Jeddah_Corniche_(1).jpg" },
  "makkah": { src: makkah, en: "Pilgrims around the Kaaba in Makkah at sunset", ar: "المعتمرون حول الكعبة في مكة عند الغروب",
    title: "Kaaba Al-Musharrafah", by: "LaachirDeeper", licence: "CC0", licenceUrl: "http://creativecommons.org/publicdomain/zero/1.0/deed.en", page: "https://commons.wikimedia.org/wiki/File:Kaaba_Al-Musharrafah.jpg" },
  "madinah": { src: madinah, en: "The Prophet's Mosque and its green dome in Madinah", ar: "المسجد النبوي والقبة الخضراء في المدينة",
    title: "Masjid Nabawi (Umroh Ramadhan 2023)-39", by: "Indonesiagood", licence: "CC BY 4.0", licenceUrl: "https://creativecommons.org/licenses/by/4.0", page: "https://commons.wikimedia.org/wiki/File:Masjid_Nabawi_(Umroh_Ramadhan_2023)-39.jpg" },
  "causeway": { src: causeway, en: "King Fahd Causeway between Saudi Arabia and Bahrain", ar: "جسر الملك فهد بين السعودية والبحرين",
    title: "Saudi Bahrain Bridge", by: "Mohamed Ghuloom", licence: "CC BY 3.0", licenceUrl: "https://creativecommons.org/licenses/by/3.0", page: "https://commons.wikimedia.org/wiki/File:Saudi_Bahrain_Bridge.jpg" },
  "bahrain": { src: bahrain, en: "Manama skyline with the Bahrain World Trade Center", ar: "أفق المنامة ومركز البحرين التجاري العالمي",
    title: "Manama Manama Skyline 15", by: "Zairon", licence: "CC BY-SA 4.0", licenceUrl: "https://creativecommons.org/licenses/by-sa/4.0", page: "https://commons.wikimedia.org/wiki/File:Manama_Manama_Skyline_15.jpg" },
  "dubai": { src: dubai, en: "Dubai skyline and Burj Khalifa after sunset", ar: "أفق دبي وبرج خليفة بعد الغروب",
    title: "Burj Khalifa Night View 01", by: "Sergei Gussev", licence: "CC BY 2.0", licenceUrl: "https://creativecommons.org/licenses/by/2.0", page: "https://commons.wikimedia.org/wiki/File:Burj_Khalifa_Night_View_01.jpg" },
  "doha": { src: doha, en: "The towers of West Bay in Doha across the water", ar: "أبراج الخليج الغربي في الدوحة",
    title: "Doha Corniche Skyline View 2", by: "Zairon", licence: "CC BY 4.0", licenceUrl: "https://creativecommons.org/licenses/by/4.0", page: "https://commons.wikimedia.org/wiki/File:Doha_Corniche_Skyline_View_2.jpg" },
  "kuwait": { src: kuwait, en: "Kuwait City skyline with Al Hamra Tower", ar: "أفق مدينة الكويت وبرج الحمراء",
    title: "Kuwait City Kuwait Towers View to the al-Hamra Tower", by: "Zairon", licence: "CC BY 4.0", licenceUrl: "https://creativecommons.org/licenses/by/4.0", page: "https://commons.wikimedia.org/wiki/File:Kuwait_City_Kuwait_Towers_View_to_the_al-Hamra_Tower.jpg" },
  "amman": { src: amman, en: "Amman seen from the Citadel", ar: "عمّان من جبل القلعة",
    title: "View of the city from Amman Citadel (2)", by: "Ankur Panchbudhe", licence: "CC BY 2.0", licenceUrl: "https://creativecommons.org/licenses/by/2.0", page: "https://commons.wikimedia.org/wiki/File:View_of_the_city_from_Amman_Citadel_(2).jpg" },
  "highway": { src: highway, en: "A highway through the mountains near Taif", ar: "طريق سريع بين الجبال قرب الطائف",
    title: "Al shifa road - panoramio", by: "Abdul Razzaq Phulpot…", licence: "CC BY-SA 3.0", licenceUrl: "https://creativecommons.org/licenses/by-sa/3.0", page: "https://commons.wikimedia.org/wiki/File:Al_shifa_road_-_panoramio.jpg" },
  "jeddah-airport": { src: jeddahAirport, en: "Outside Terminal 1 at Jeddah Airport", ar: "خارج الصالة 1 في مطار جدة",
    title: "JED-Outside-Terminal1", by: "Tweenet", licence: "CC BY-SA 4.0", licenceUrl: "https://creativecommons.org/licenses/by-sa/4.0", page: "https://commons.wikimedia.org/wiki/File:JED-Outside-Terminal1.jpg" },
  "riyadh-airport": { src: riyadhAirport, en: "Terminal building and jet bridge at Riyadh Airport", ar: "مبنى الصالة في مطار الرياض",
    title: "KING KHALED INTL.TER.1 - panoramio", by: "Kayhan ERTUGRUL", licence: "CC BY-SA 3.0", licenceUrl: "https://creativecommons.org/licenses/by-sa/3.0", page: "https://commons.wikimedia.org/wiki/File:KING_KHALED_INTL.TER.1_-_panoramio.jpg" },
  "dammam-airport": { src: dammamAirport, en: "A moving walkway inside Dammam Airport", ar: "ممر متحرك داخل مطار الدمام",
    title: "Empty DMM airport terminal (31214713321)", by: "Francisco Anzola", licence: "CC BY 2.0", licenceUrl: "https://creativecommons.org/licenses/by/2.0", page: "https://commons.wikimedia.org/wiki/File:Empty_DMM_airport_terminal_(31214713321).jpg" },
  "sedan": { src: sedan, en: "White Toyota Camry sedan", ar: "تويوتا كامري بيضاء",
    title: "2021 Toyota Camry GR Sport white front", by: "Throwawayacc222", licence: "CC0", licenceUrl: "http://creativecommons.org/publicdomain/zero/1.0/deed.en", page: "https://commons.wikimedia.org/wiki/File:2021_Toyota_Camry_GR_Sport_white_front.jpg" },
  "suv": { src: suv, en: "Black GMC Yukon XL", ar: "جي إم سي يوكن XL سوداء",
    title: "23 GMC Yukon XL AT4", by: "HJUdall", licence: "CC0", licenceUrl: "http://creativecommons.org/publicdomain/zero/1.0/deed.en", page: "https://commons.wikimedia.org/wiki/File:23_GMC_Yukon_XL_AT4.jpg" },
  "van": { src: van, en: "Black Hyundai Staria van", ar: "هيونداي ستاريا سوداء",
    title: "Hyundai Staria DE", by: "Atirador", licence: "CC BY-SA 4.0", licenceUrl: "https://creativecommons.org/licenses/by-sa/4.0", page: "https://commons.wikimedia.org/wiki/File:Hyundai_Staria_DE.jpg" },
  "minibus": { src: minibus, en: "White Toyota HiAce minibus", ar: "تويوتا هايس بيضاء",
    title: "2019 Toyota HiAce Commuter", by: "Lawrence Ruiz", licence: "CC BY-SA 4.0", licenceUrl: "https://creativecommons.org/licenses/by-sa/4.0", page: "https://commons.wikimedia.org/wiki/File:2019_Toyota_HiAce_Commuter.jpg" },
  "coaster": { src: coaster, en: "White Toyota Coaster", ar: "تويوتا كوستر بيضاء",
    title: "20230609 229 Kyzylkum", by: "Jean Housen", licence: "CC BY-SA 4.0", licenceUrl: "https://creativecommons.org/licenses/by-sa/4.0", page: "https://commons.wikimedia.org/wiki/File:20230609_229_Kyzylkum.jpg" },
  "riyadh-night": { src: riyadhNight, en: "King Abdullah Financial District in Riyadh at night", ar: "مركز الملك عبدالله المالي في الرياض ليلًا",
    title: "KAFD 6", by: "Kolaiel", licence: "CC0", licenceUrl: "http://creativecommons.org/publicdomain/zero/1.0/deed.en", page: "https://commons.wikimedia.org/wiki/File:KAFD_6.jpg" },
  "madinah-umbrellas": { src: madinahUmbrellas, en: "The shade umbrellas at the Prophet's Mosque in Madinah", ar: "مظلات المسجد النبوي في المدينة",
    title: "Masjid Nabawi (Umroh Ramadhan 2023)-2", by: "Indonesiagood", licence: "CC BY 4.0", licenceUrl: "https://creativecommons.org/licenses/by/4.0", page: "https://commons.wikimedia.org/wiki/File:Masjid_Nabawi_(Umroh_Ramadhan_2023)-2.jpg" },
  "causeway-road": { src: causewayRoad, en: "The road along King Fahd Causeway above the sea", ar: "الطريق على جسر الملك فهد فوق البحر",
    title: "Drive carefully!", by: "Wajahat Mahmood", licence: "CC BY-SA 2.0", licenceUrl: "https://creativecommons.org/licenses/by-sa/2.0", page: "https://commons.wikimedia.org/wiki/File:Drive_carefully!.jpg" },
  "suv-interior": { src: suvInterior, en: "Driver's seat and dashboard of a GMC Yukon XL", ar: "مقصورة جي إم سي يوكن XL",
    title: "2022 GMC Yukon XL interior", by: "deathpallie325", licence: "CC BY-SA 4.0", licenceUrl: "https://creativecommons.org/licenses/by-sa/4.0", page: "https://commons.wikimedia.org/wiki/File:2022_GMC_Yukon_XL_interior.jpg" },
  "dubai-night": { src: dubaiNight, en: "Sheikh Zayed Road in Dubai at night", ar: "شارع الشيخ زايد في دبي ليلًا",
    title: "Downtown, Dubai (36714617205)", by: "bulletrain743 (Pixabay)", licence: "CC0", licenceUrl: "http://creativecommons.org/publicdomain/zero/1.0/deed.en", page: "https://commons.wikimedia.org/wiki/File:Downtown,_Dubai_(36714617205).jpg" },
  "jeddah-hall": { src: jeddahHall, en: "Inside the terminal at Jeddah Airport", ar: "داخل صالة مطار جدة",
    title: "King Abdulaziz International Airport in 2022.01", by: "CAPTAIN RAJU", licence: "CC BY-SA 4.0", licenceUrl: "https://creativecommons.org/licenses/by-sa/4.0", page: "https://commons.wikimedia.org/wiki/File:King_Abdulaziz_International_Airport_in_2022.01.jpg" },
  "abha": { src: abha, en: "Abha spread over its hills in the Asir mountains", ar: "أبها بين جبال عسير",
    title: "Abha (51289579187)", by: "Chad Nagle", licence: "CC0", licenceUrl: "http://creativecommons.org/publicdomain/zero/1.0/deed.en", page: "https://commons.wikimedia.org/wiki/File:Abha_(51289579187).jpg" },
  "hail": { src: hail, en: "Hail city and the hills around it", ar: "حائل من الأعلى",
    title: "حائل - panoramio", by: "Khalid Alhallabi", licence: "CC BY 3.0", licenceUrl: "https://creativecommons.org/licenses/by/3.0", page: "https://commons.wikimedia.org/wiki/File:%D8%AD%D8%A7%D8%A6%D9%84_-_panoramio.jpg" },
  "yanbu": { src: yanbu, en: "Palm groves at Yanbu al-Nakhl with mountains behind", ar: "نخيل ينبع النخل والجبال خلفها",
    title: "General view of Yanbu al-Nakhl, Saudi Arabia (1)", by: "Richard Mortel", licence: "CC BY 2.0", licenceUrl: "https://creativecommons.org/licenses/by/2.0", page: "https://commons.wikimedia.org/wiki/File:General_view_of_Yanbu_al-Nakhl,_Saudi_Arabia_(1).jpg" },
  "najran": { src: najran, en: "Ancient stone remains below a mountain in Najran", ar: "آثار حجرية قديمة في نجران",
    title: "Remains of ancient pre-Islamic buildings (temples) at Qarn al-Zafaran, Najran, Saudi Arabia (4)", by: "Richard Mortel", licence: "CC BY 2.0", licenceUrl: "https://creativecommons.org/licenses/by/2.0", page: "https://commons.wikimedia.org/wiki/File:Remains_of_ancient_pre-Islamic_buildings_(temples)_at_Qarn_al-Zafaran,_Najran,_Saudi_Arabia_(4).jpg" },
  "jazan": { src: jazan, en: "Sunset over the Red Sea at Jazan", ar: "غروب الشمس على البحر الأحمر في جازان",
    title: "Sunset in Jazan", by: "MrJoker07", licence: "CC BY-SA 3.0", licenceUrl: "https://creativecommons.org/licenses/by-sa/3.0", page: "https://commons.wikimedia.org/wiki/File:Sunset_in_Jazan.jpg" },
  "qassim": { src: qassim, en: "King Fahd Road in Buraydah in the evening", ar: "طريق الملك فهد في بريدة مساءً",
    title: "King Fahad Road in Buraydah", by: "Kskhh", licence: "CC BY 4.0", licenceUrl: "https://creativecommons.org/licenses/by/4.0", page: "https://commons.wikimedia.org/wiki/File:King_Fahad_Road_in_Buraydah.jpg" },
  "jubail": { src: jubail, en: "The highway near Jubail", ar: "الطريق السريع قرب الجبيل",
    title: "2014-02-23 - panoramio", by: "AAlsaiad", licence: "CC BY 3.0", licenceUrl: "https://creativecommons.org/licenses/by/3.0", page: "https://commons.wikimedia.org/wiki/File:2014-02-23_-_panoramio.jpg" },
  "dammam": { src: dammam, en: "The seafront walk on Dammam Corniche", ar: "ممشى كورنيش الدمام",
    title: "Dammam Corniche (3)", by: "Radosław Botev", licence: "CC BY 3.0 pl", licenceUrl: "https://creativecommons.org/licenses/by/3.0/pl/deed.en", page: "https://commons.wikimedia.org/wiki/File:Dammam_Corniche_(3).jpg" },
  "alula": { src: alula, en: "The Ottoman fort at Hegra near AlUla", ar: "القلعة العثمانية في الحِجر قرب العلا",
    title: "Ottoman fort at Hegra", by: "Richard Mortel", licence: "CC BY 2.0", licenceUrl: "https://creativecommons.org/licenses/by/2.0", page: "https://commons.wikimedia.org/wiki/File:Ottoman_fort_at_Hegra.jpg" },
  "hejaz-station": { src: hejazStation, en: "A restored Hejaz Railway station at Hegra", ar: "محطة سكة حديد الحجاز المرممة في الحِجر",
    title: "Hijaz Railway Station at Madain Salih, Saudi Arabia (4)", by: "Richard Mortel", licence: "CC BY 2.0", licenceUrl: "https://creativecommons.org/licenses/by/2.0", page: "https://commons.wikimedia.org/wiki/File:Hijaz_Railway_Station_at_Madain_Salih,_Saudi_Arabia_(4).jpg" },
  "taif": { src: taif, en: "The Al Hada mountain road climbing to Taif", ar: "طريق الهدا الجبلي إلى الطائف",
    title: "Al-Hada mountain road, al-Taif, Saudi Arabia (1)", by: "Richard Mortel", licence: "CC BY 2.0", licenceUrl: "https://creativecommons.org/licenses/by/2.0", page: "https://commons.wikimedia.org/wiki/File:Al-Hada_mountain_road,_al-Taif,_Saudi_Arabia_(1).jpg" },
  "abudhabi": { src: abudhabi, en: "Towers along Abu Dhabi Corniche in low sun", ar: "كورنيش أبوظبي",
    title: "Abu Dhabi Skyline fron Corniche Rd", by: "FritzDaCat", licence: "CC BY-SA 3.0", licenceUrl: "https://creativecommons.org/licenses/by-sa/3.0", page: "https://commons.wikimedia.org/wiki/File:Abu_Dhabi_Skyline_fron_Corniche_Rd.JPG" },
  "khobar": { src: khobar, en: "The mosque on Al Khobar Corniche", ar: "مسجد كورنيش الخبر",
    title: "Corniche Mosque AL-Khobar", by: "Rizwan Nadeem", licence: "CC BY-SA 4.0", licenceUrl: "https://creativecommons.org/licenses/by-sa/4.0", page: "https://commons.wikimedia.org/wiki/File:Corniche_Mosque_AL-Khobar.jpg" },
  "alahsa": { src: alahsa, en: "Al Qaisariyah souq in Hofuf, Al Ahsa", ar: "سوق القيصرية في الهفوف بالأحساء",
    title: "سوق القيصريةW5253", by: "Yafa.naif", licence: "CC BY-SA 4.0", licenceUrl: "https://creativecommons.org/licenses/by-sa/4.0", page: "https://commons.wikimedia.org/wiki/File:%D8%B3%D9%88%D9%82_%D8%A7%D9%84%D9%82%D9%8A%D8%B5%D8%B1%D9%8A%D8%A9W5253.jpg" },
} satisfies Record<string, Photo>;
export type PhotoId = keyof typeof photos;

/** Picture for each city. A route page shows its destination unless listed in routePhoto. */
export const placePhoto: Record<string, PhotoId> = {
  riyadh: "riyadh", jeddah: "jeddah", makkah: "makkah", madinah: "madinah", dammam: "dammam", khobar: "khobar", jubail: "jubail", alahsa: "alahsa", taif: "taif", abha: "abha", tabuk: "hejaz-station",
  hail: "hail", yanbu: "yanbu", najran: "najran", jazan: "jazan", qassim: "qassim", alula: "alula", manama: "bahrain", dubai: "dubai", abudhabi: "abudhabi", doha: "doha", kuwait: "kuwait", amman: "amman",
};
const routeSpecial: Record<string, PhotoId> = { "dammam-to-bahrain": "causeway", "kuwait-to-bahrain": "causeway-road", "doha-to-makkah": "makkah" };
export const routePhoto = (slug: string, to: string): PhotoId => routeSpecial[slug] ?? placePhoto[to];
export const corridorPhoto: Record<string, PhotoId> = {
  "saudi-bahrain": "causeway", "saudi-uae": "dubai", "saudi-qatar": "doha", "saudi-kuwait": "kuwait", "saudi-jordan": "amman", "gcc-to-gcc": "bahrain",
};
export const airportPhoto: Record<string, PhotoId> = { jeddah: "jeddah-airport", riyadh: "riyadh-airport", madinah: "madinah", dammam: "dammam-airport" };
