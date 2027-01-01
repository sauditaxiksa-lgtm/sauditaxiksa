import type { StaticImageData } from "next/image";
import abhaAirport from "@/images/abha-airport.jpg";
import joufAirport from "@/images/jouf-airport.jpg";
import wajh from "@/images/wajh.jpg";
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
import quba from "@/images/quba.jpg";
import salwaPalace from "@/images/salwa-palace.jpg";
import diriyahWalls from "@/images/diriyah-walls.jpg";
import naseefHouse from "@/images/naseef-house.jpg";
import jeddahPier from "@/images/jeddah-pier.jpg";
import rijalTerraces from "@/images/rijal-terraces.jpg";
import jawatha from "@/images/jawatha.jpg";
import tawaf from "@/images/tawaf.jpg";
import kaabaEvening from "@/images/kaaba-evening.jpg";
import jabalRahmah from "@/images/jabal-rahmah.jpg";
import uhud from "@/images/uhud.jpg";
import archersHill from "@/images/archers-hill.jpg";
import darAlMadinah from "@/images/dar-al-madinah.jpg";
import seerahMuseum from "@/images/seerah-museum.jpg";
import alulaRocks from "@/images/alula-rocks.jpg";
import alulaTowers from "@/images/alula-towers.jpg";
import alulaDusk from "@/images/alula-dusk.jpg";
import alulaEvening from "@/images/alula-evening.jpg";
import alulaHeights from "@/images/alula-heights.jpg";
import alulaVolcanic from "@/images/alula-volcanic.jpg";
import alulaCanyon from "@/images/alula-canyon.jpg";
import alulaDunes from "@/images/alula-dunes.jpg";
import shaden from "@/images/shaden.jpg";
import banyanPool from "@/images/banyan-pool.jpg";
import alulaRoad from "@/images/alula-road.jpg";
import alulaAirport from "@/images/alula-airport.jpg";
import dadan from "@/images/dadan.jpg";
import ikmah from "@/images/ikmah.jpg";
import maraya from "@/images/maraya.jpg";
import marayaMirror from "@/images/maraya-mirror.jpg";
import khaybarVillage from "@/images/khaybar-village.jpg";
import taymaWell from "@/images/tayma-well.jpg";
import hegra from "@/images/hegra.jpg";
import hegraDiwan from "@/images/hegra-diwan.jpg";
import elephant from "@/images/elephant.jpg";
import elephantWater from "@/images/elephant-water.jpg";
import alulaOldTown from "@/images/alula-old-town.jpg";
import alulaOldStreet from "@/images/alula-old-street.jpg";
import alulaOasis from "@/images/alula-oasis.jpg";
import alulaOasisPath from "@/images/alula-oasis-path.jpg";
import aljadidah from "@/images/aljadidah.jpg";
import alulaMarket from "@/images/alula-market.jpg";
import balloon from "@/images/balloon.jpg";
import balloonHegra from "@/images/balloon-hegra.jpg";
import rahma from "@/images/rahma.jpg";
import rahmaDome from "@/images/rahma-dome.jpg";
import hiraFoot from "@/images/hira-foot.jpg";
import nourMosque from "@/images/nour-mosque.jpg";
import jabalNour from "@/images/jabal-nour.jpg";
import hiraCave from "@/images/hira-cave.jpg";
import fahdFountain from "@/images/fahd-fountain.jpg";
import fahdFountainNight from "@/images/fahd-fountain-night.jpg";
import qubaInside from "@/images/quba-inside.jpg";
import causewayRoad from "@/images/causeway-road.jpg";
import suvInterior from "@/images/suv-interior.jpg";
import dubaiNight from "@/images/dubai-night.jpg";
import jeddahHall from "@/images/jeddah-hall.jpg";
import abha from "@/images/abha.jpg";
import edge from "@/images/edge.jpg";
import edgeWalk from "@/images/edge-walk.jpg";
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
import balad from "@/images/balad.jpg";
import badr from "@/images/badr.jpg";
import khaybar from "@/images/khaybar.jpg";
import tayma from "@/images/tayma.jpg";
import jubbah from "@/images/jubbah.jpg";
import petra from "@/images/petra.jpg";
import wahbah from "@/images/wahbah.jpg";
import ushaiger from "@/images/ushaiger.jpg";
import qarah from "@/images/qarah.jpg";
import dates from "@/images/dates.jpg";
import zayed from "@/images/zayed.jpg";
import theeain from "@/images/theeain.jpg";
import rijal from "@/images/rijal.jpg";
import alahsa from "@/images/alahsa.jpg";
import kharj from "@/images/kharj.jpg";
import kaec from "@/images/kaec.jpg";
import stadium from "@/images/stadium.jpg";
import boulevard from "@/images/boulevard.jpg";

/** Every photo needs its author and licence here: most licences require the credit, which /photo-credits shows. */
export type Photo = { src: StaticImageData; en: string; ar: string; title: string; by: string; licence: string; licenceUrl: string; page: string };
export const photos = {
  "edge": { src: edge, en: "People on a rock tower at the Edge of the World at sunset", ar: "زوار على صخرة في حافة العالم عند الغروب",
    title: "Edge of the World", by: "S0lL0 TRAVELER", licence: "CC BY-SA 4.0", licenceUrl: "https://creativecommons.org/licenses/by-sa/4.0", page: "https://commons.wikimedia.org/wiki/File:Edge_of_the_World.jpg" },
  "edge-walk": { src: edgeWalk, en: "Visitors walking to the cliffs at the Edge of the World", ar: "زوار يمشون نحو منحدرات حافة العالم",
    title: "Hikers try to reach the edge", by: "S0lL0 TRAVELER", licence: "CC BY-SA 4.0", licenceUrl: "https://creativecommons.org/licenses/by-sa/4.0", page: "https://commons.wikimedia.org/wiki/File:Hikers_try_to_reach_the_edge.jpg" },
  "abha-airport": { src: abhaAirport, en: "The front of the terminal at Abha Airport", ar: "واجهة صالة مطار أبها",
    title: "Abha International Airport", by: "Clemens Schmillen", licence: "CC BY-SA 4.0", licenceUrl: "https://creativecommons.org/licenses/by-sa/4.0", page: "https://commons.wikimedia.org/wiki/File:Abha_International_Airport.jpg" },
  "jouf-airport": { src: joufAirport, en: "The terminal and control tower of Al Jouf Airport", ar: "صالة مطار الجوف وبرج المراقبة",
    title: "Al Jouf Airport Terminal (Dec 2017)", by: "Hamza Izourane", licence: "CC BY-SA 4.0", licenceUrl: "https://creativecommons.org/licenses/by-sa/4.0", page: "https://commons.wikimedia.org/wiki/File:Al_Jouf_Airport_Terminal_(Dec_2017).jpg" },
  "wajh": { src: wajh, en: "The seafront road and palms in Al Wajh", ar: "الطريق البحري والنخيل في الوجه",
    title: "Al Wajh Beach", by: "Yasser.Bakhsh", licence: "CC BY-SA 4.0", licenceUrl: "https://creativecommons.org/licenses/by-sa/4.0", page: "https://commons.wikimedia.org/wiki/File:Al_Wajh_Beach.jpg" },
  "kharj": { src: kharj, en: "Al Kharj water tower above the road", ar: "برج مياه الخرج فوق الطريق",
    title: "Al Kharj Water Tower", by: "Slayym", licence: "CC BY-SA 4.0", licenceUrl: "https://creativecommons.org/licenses/by-sa/4.0", page: "https://commons.wikimedia.org/wiki/File:Al_Kharj_Water_Tower.jpg" },
  "kaec": { src: kaec, en: "The waterfront of King Abdullah Economic City", ar: "الواجهة البحرية في مدينة الملك عبدالله الاقتصادية",
    title: "Waterfront King Abdullah Economic City", by: "Mrcosch", licence: "CC BY-SA 4.0", licenceUrl: "https://creativecommons.org/licenses/by-sa/4.0", page: "https://commons.wikimedia.org/wiki/File:Waterfront_King_Abdullah_Economic_City.jpg" },
  "stadium": { src: stadium, en: "The stadium of King Abdullah Sports City in Jeddah", ar: "ملعب مدينة الملك عبدالله الرياضية في جدة",
    title: "Jawhara Stadium", by: "saudipics", licence: "CC BY-SA 4.0", licenceUrl: "https://creativecommons.org/licenses/by-sa/4.0", page: "https://commons.wikimedia.org/wiki/File:Jawhara_Stadium.jpg" },
  "boulevard": { src: boulevard, en: "Boulevard World in Riyadh at night, seen from above", ar: "بوليفارد وورلد في الرياض ليلًا من الأعلى",
    title: "Boulevard World in Riyadh (2023)", by: "Saudi Press Agency (SPA)", licence: "CC BY-SA 4.0", licenceUrl: "https://creativecommons.org/licenses/by-sa/4.0", page: "https://commons.wikimedia.org/wiki/File:Boulevard_World_in_Riyadh_(2023).jpg" },
  "balad": { src: balad, en: "Carved wooden balconies in old Jeddah", ar: "رواشين خشبية منقوشة في جدة التاريخية",
    title: "Old Jeddah (Al Balad) architecture 3 Feb 2022", by: "Francisco Anzola", licence: "CC BY 2.0", licenceUrl: "https://creativecommons.org/licenses/by/2.0", page: "https://commons.wikimedia.org/wiki/File:Old_Jeddah_(Al_Balad)_architecture_3_Feb_2022.jpg" },
  "badr": { src: badr, en: "Sand and palms near Badr", ar: "رمال ونخيل قرب بدر",
    title: "Badr Saudi Arabia - panoramio (5)", by: "Devu Anchal", licence: "CC BY 3.0", licenceUrl: "https://creativecommons.org/licenses/by/3.0", page: "https://commons.wikimedia.org/wiki/File:Badr_Saudi_Arabia_-_panoramio_(5).jpg" },
  "khaybar": { src: khaybar, en: "The old fortress above the palms of Khaybar", ar: "الحصن القديم فوق نخيل خيبر",
    title: "Khaybar - view over the fortress", by: "Hardscarf", licence: "CC BY-SA 4.0", licenceUrl: "https://creativecommons.org/licenses/by-sa/4.0", page: "https://commons.wikimedia.org/wiki/File:Khaybar_-_view_over_the_fortress.jpg" },
  "tayma": { src: tayma, en: "A lane between mud walls and palm gardens in Tayma", ar: "زقاق بين الجدران الطينية وبساتين النخيل في تيماء",
    title: "Old town of Tayma 2020", by: "Richard Mortel", licence: "CC BY 2.0", licenceUrl: "https://creativecommons.org/licenses/by/2.0", page: "https://commons.wikimedia.org/wiki/File:Old_town_of_Tayma_2020.jpg" },
  "jubbah": { src: jubbah, en: "An ancient camel carving on the rocks of Jubbah", ar: "نقش قديم لجمل على صخور جبة",
    title: "Camel and Thamudic inscription, Jubbah rock art site, Saudi Arabia", by: "Richard Mortel", licence: "CC BY 2.0", licenceUrl: "https://creativecommons.org/licenses/by/2.0", page: "https://commons.wikimedia.org/wiki/File:Camel_and_Thamudic_inscription,_Jubbah_rock_art_site,_Saudi_Arabia.jpg" },
  "petra": { src: petra, en: "The Treasury of Petra", ar: "الخزنة في البتراء",
    title: "Al Khazneh (The Treasury) - Petra, Jordan - 14 Oct. 2009", by: "David Berkowitz", licence: "CC BY 2.0", licenceUrl: "https://creativecommons.org/licenses/by/2.0", page: "https://commons.wikimedia.org/wiki/File:Al_Khazneh_(The_Treasury)_-_Petra,_Jordan_-_14_Oct._2009.jpg" },
  "wahbah": { src: wahbah, en: "The white salt floor of Al Wahbah crater", ar: "القاع الملحي الأبيض لفوهة الوعبة",
    title: "Wahbah Crater", by: "SariSabban", licence: "CC BY-SA 3.0", licenceUrl: "https://creativecommons.org/licenses/by-sa/3.0", page: "https://commons.wikimedia.org/wiki/File:Wahbah_Crater.jpg" },
  "ushaiger": { src: ushaiger, en: "Mud-brick houses behind palms in Ushaiger", ar: "بيوت طينية خلف النخيل في أشيقر",
    title: "Ushaiger Heritage Village, Najd, Saudi Arabia", by: "Richard Mortel", licence: "CC BY 2.0", licenceUrl: "https://creativecommons.org/licenses/by/2.0", page: "https://commons.wikimedia.org/wiki/File:Ushaiger_Heritage_Village,_Najd,_Saudi_Arabia.jpg" },
  "qarah": { src: qarah, en: "The eroded rocks of Al Qarah Mountain", ar: "صخور جبل القارة",
    title: "Jabal Al Qara Cave - Al Hassa, Saudi Arabia ജബൽ അൽ ഖാറ ഗുഹ, അൽ ഹസ, സൗദി അറേബ്യ 12", by: "കാക്കര", licence: "CC BY-SA 3.0", licenceUrl: "https://creativecommons.org/licenses/by-sa/3.0", page: "https://commons.wikimedia.org/wiki/File:Jabal_Al_Qara_Cave_-_Al_Hassa,_Saudi_Arabia_%E0%B4%9C%E0%B4%AC%E0%B5%BD_%E0%B4%85%E0%B5%BD_%E0%B4%96%E0%B4%BE%E0%B4%B1_%E0%B4%97%E0%B5%81%E0%B4%B9,_%E0%B4%85%E0%B5%BD_%E0%B4%B9%E0%B4%B8,_%E0%B4%B8%E0%B5%97%E0%B4%A6%E0%B4%BF_%E0%B4%85%E0%B4%B1%E0%B5%87%E0%B4%AC%E0%B5%8D%E0%B4%AF_12.JPG" },
  "dates": { src: dates, en: "The date market in Buraydah, seen from above", ar: "سوق التمور في بريدة من الأعلى",
    title: "Date City in Buraidah 3", by: "Suliman Al-Kurishan", licence: "CC BY 2.0", licenceUrl: "https://creativecommons.org/licenses/by/2.0", page: "https://commons.wikimedia.org/wiki/File:Date_City_in_Buraidah_3.JPG" },
  "zayed": { src: zayed, en: "Sheikh Zayed Grand Mosque and its pool", ar: "جامع الشيخ زايد الكبير وبركته المائية",
    title: "Front of Sheikh Zayed Mosque", by: "FritzDaCat", licence: "CC BY-SA 3.0", licenceUrl: "https://creativecommons.org/licenses/by-sa/3.0/", page: "https://en.wikipedia.org/wiki/File:Front_of_Sheikh_Zayed_Mosque.jpg" },
  "theeain": { src: theeain, en: "Lit stone houses of Thee Ain village at dusk", ar: "بيوت قرية ذي عين الحجرية مضاءة عند الغروب",
    title: "Thi Ain Ancient Village 16", by: "Saracen Count", licence: "CC BY-SA 4.0", licenceUrl: "https://creativecommons.org/licenses/by-sa/4.0", page: "https://commons.wikimedia.org/wiki/File:Thi_Ain_Ancient_Village_16.jpg" },
  "rijal": { src: rijal, en: "The tall stone houses of Rijal Almaa", ar: "بيوت رجال ألمع الحجرية العالية",
    title: "Rijal Almaa village 2021", by: "Richard Mortel", licence: "CC BY 2.0", licenceUrl: "https://creativecommons.org/licenses/by/2.0", page: "https://commons.wikimedia.org/wiki/File:Rijal_Almaa_village_2021.jpg" },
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
  "quba": { src: quba, en: "Quba Mosque in Madinah at dusk", ar: "مسجد قباء في المدينة المنورة عند الغروب",
    title: "The Historic Quba Mosque in Madinah (2025)", by: "Saudi Press Agency (SPA)", licence: "CC BY-SA 4.0", licenceUrl: "https://creativecommons.org/licenses/by-sa/4.0", page: "https://commons.wikimedia.org/wiki/File:The_Historic_Quba_Mosque_in_Madinah_(2025).jpg" },
  "quba-inside": { src: qubaInside, en: "The shaded inner courtyard of Quba Mosque", ar: "الصحن الداخلي المظلل في مسجد قباء",
    title: "Quba Mosque Center", by: "Kaliper1", licence: "CC BY-SA 4.0", licenceUrl: "https://creativecommons.org/licenses/by-sa/4.0", page: "https://commons.wikimedia.org/wiki/File:Quba_Mosque_Center.jpg" },
  "fahd-fountain": { src: fahdFountain, en: "King Fahd's Fountain in Jeddah at sunset", ar: "نافورة الملك فهد في جدة عند الغروب",
    title: "نافورة الملك فهد في جدة غرب السعودية (2025)", by: "Saudi Press Agency (SPA)", licence: "CC BY-SA 4.0", licenceUrl: "https://creativecommons.org/licenses/by-sa/4.0", page: "https://commons.wikimedia.org/wiki/File:%D9%86%D8%A7%D9%81%D9%88%D8%B1%D8%A9_%D8%A7%D9%84%D9%85%D9%84%D9%83_%D9%81%D9%87%D8%AF_%D9%81%D9%8A_%D8%AC%D8%AF%D8%A9_%D8%BA%D8%B1%D8%A8_%D8%A7%D9%84%D8%B3%D8%B9%D9%88%D8%AF%D9%8A%D8%A9_(2025).jpg" },
  "fahd-fountain-night": { src: fahdFountainNight, en: "King Fahd's Fountain lit up at night", ar: "نافورة الملك فهد مضاءة ليلًا",
    title: "King Fahd’s Fountain 2025", by: "ほっきー", licence: "CC0", licenceUrl: "http://creativecommons.org/publicdomain/zero/1.0/deed.en", page: "https://commons.wikimedia.org/wiki/File:King_Fahd%E2%80%99s_Fountain_2025.jpg" },
  "jabal-nour": { src: jabalNour, en: "Jabal al-Nour, the Mountain of Light, in Makkah", ar: "جبل النور في مكة المكرمة",
    title: "Jabbal An-Nour (2024)", by: "Kaliper1", licence: "CC BY-SA 4.0", licenceUrl: "https://creativecommons.org/licenses/by-sa/4.0", page: "https://commons.wikimedia.org/wiki/File:Jabbal_An-Nour_(2024).jpg" },
  "hira-cave": { src: hiraCave, en: "Visitors at the entrance to the Cave of Hira", ar: "زوار عند مدخل غار حراء",
    title: "Hira Cave", by: "saudipics", licence: "CC BY-SA 4.0", licenceUrl: "https://creativecommons.org/licenses/by-sa/4.0", page: "https://commons.wikimedia.org/wiki/File:Hira_Cave.jpg" },
  "hira-foot": { src: hiraFoot, en: "Jabal al-Nour in Makkah, seen from the foot of the mountain", ar: "جبل النور في مكة المكرمة من سفح الجبل",
    title: "Jabal al-Nour And cave Hira", by: "Sadath i", licence: "CC BY-SA 4.0", licenceUrl: "https://creativecommons.org/licenses/by-sa/4.0", page: "https://commons.wikimedia.org/wiki/File:Jabal_al-Nour_And_cave_Hira.jpg" },
  "nour-mosque": { src: nourMosque, en: "A white mosque with Jabal al-Nour behind it", ar: "مسجد أبيض وخلفه جبل النور",
    title: "Gable Noor", by: "King Eliot", licence: "CC BY-SA 4.0", licenceUrl: "https://creativecommons.org/licenses/by-sa/4.0", page: "https://commons.wikimedia.org/wiki/File:Gable_Noor.JPG" },
  "rahma": { src: rahma, en: "Al Rahma Mosque over the sea in Jeddah", ar: "مسجد الرحمة فوق البحر في جدة",
    title: "مسجد الرحمة", by: "saudipics", licence: "CC BY-SA 4.0", licenceUrl: "https://creativecommons.org/licenses/by-sa/4.0", page: "https://commons.wikimedia.org/wiki/File:%D9%85%D8%B3%D8%AC%D8%AF_%D8%A7%D9%84%D8%B1%D8%AD%D9%85%D8%A9.jpg" },
  "rahma-dome": { src: rahmaDome, en: "The dome and chandelier inside Al Rahma Mosque", ar: "القبة والثريا داخل مسجد الرحمة",
    title: "قبة - مسجد الرحمة - جدة", by: "Faisal Al-Abdullah", licence: "CC BY-SA 3.0", licenceUrl: "https://creativecommons.org/licenses/by-sa/3.0", page: "https://commons.wikimedia.org/wiki/File:%D9%82%D8%A8%D8%A9_-_%D9%85%D8%B3%D8%AC%D8%AF_%D8%A7%D9%84%D8%B1%D8%AD%D9%85%D8%A9_-_%D8%AC%D8%AF%D8%A9.jpg" },
  "balloon": { src: balloon, en: "Hot air balloons over the desert rocks of AlUla", ar: "مناطيد فوق صخور صحراء العُلا",
    title: "AlUla Hot Air Balloon (2023)", by: "Saudi Press Agency (SPA)", licence: "CC BY-SA 4.0", licenceUrl: "https://creativecommons.org/licenses/by-sa/4.0", page: "https://commons.wikimedia.org/wiki/File:AlUla_Hot_Air_Balloon_(2023).jpg" },
  "balloon-hegra": { src: balloonHegra, en: "Balloons behind a Nabataean tomb at Hegra", ar: "مناطيد خلف مدفن نبطي في الحِجر",
    title: "\"Summer Untold\" Campaign Launched, AlUla (2024)", by: "Saudi Press Agency (SPA)", licence: "CC BY-SA 4.0", licenceUrl: "https://creativecommons.org/licenses/by-sa/4.0", page: "https://commons.wikimedia.org/wiki/File:%22Summer_Untold%22_Campaign_Launched,_AlUla_(2024).jpg" },
  "hegra": { src: hegra, en: "Qasr al-Farid tomb at Hegra near AlUla", ar: "قصر الفريد في الحِجر قرب العُلا",
    title: "Mada'in Saleh 2017", by: "Ahmad AlHasanat", licence: "CC BY-SA 4.0", licenceUrl: "https://creativecommons.org/licenses/by-sa/4.0", page: "https://commons.wikimedia.org/wiki/File:Mada%27in_Saleh_2017.jpg" },
  "hegra-diwan": { src: hegraDiwan, en: "The Diwan hall cut into the rock at Hegra", ar: "الديوان المنحوت في الصخر في الحِجر",
    title: "The Diwan and the Siq, Jabal Ithlib, Hegra (Madain Salih), Saudi Arabia", by: "Richard Mortel", licence: "CC BY 2.0", licenceUrl: "https://creativecommons.org/licenses/by/2.0", page: "https://commons.wikimedia.org/wiki/File:The_Diwan_and_the_Siq,_Jabal_Ithlib,_Hegra_(Madain_Salih),_Saudi_Arabia.jpg" },
  "elephant": { src: elephant, en: "Elephant Rock in AlUla", ar: "جبل الفيل في العُلا",
    title: "Elephant Rock 2020", by: "Richard Mortel", licence: "CC BY 2.0", licenceUrl: "https://creativecommons.org/licenses/by/2.0", page: "https://commons.wikimedia.org/wiki/File:Elephant_Rock_2020.jpg" },
  "elephant-water": { src: elephantWater, en: "Camels passing Elephant Rock, with its reflection in water", ar: "جمال تمر بجبل الفيل وانعكاسه على الماء",
    title: "Elephant rock, Al-'Ula (2024)", by: "Saudi Press Agency (SPA)", licence: "CC BY-SA 4.0", licenceUrl: "https://creativecommons.org/licenses/by-sa/4.0", page: "https://commons.wikimedia.org/wiki/File:Elephant_rock,_Al-%27Ula_(2024).jpg" },
  "alula-old-town": { src: alulaOldTown, en: "Roofs and walls of the mud-brick houses in AlUla Old Town", ar: "أسطح البيوت الطينية وجدرانها في البلدة القديمة بالعُلا",
    title: "Al-Ula Old Town 2021", by: "Richard Mortel", licence: "CC BY 2.0", licenceUrl: "https://creativecommons.org/licenses/by/2.0", page: "https://commons.wikimedia.org/wiki/File:Al-Ula_Old_Town_2021.jpg" },
  "alula-old-street": { src: alulaOldStreet, en: "The market street beside AlUla Old Town", ar: "شارع السوق بجوار البلدة القديمة في العُلا",
    title: "Old Town, Al-'Ula (2)", by: "Radosław Botev", licence: "CC BY 3.0 pl", licenceUrl: "https://creativecommons.org/licenses/by/3.0/pl/deed.en", page: "https://commons.wikimedia.org/wiki/File:Old_Town,_Al-%27Ula_(2).jpg" },
  "alula-oasis": { src: alulaOasis, en: "Date palms in the AlUla oasis", ar: "نخيل واحة العُلا",
    title: "Al-'Ula oasis (11)", by: "Radosław Botev", licence: "CC BY 3.0 pl", licenceUrl: "https://creativecommons.org/licenses/by/3.0/pl/deed.en", page: "https://commons.wikimedia.org/wiki/File:Al-%27Ula_oasis_(11).jpg" },
  "alula-oasis-path": { src: alulaOasisPath, en: "A path between farms in the AlUla oasis", ar: "ممر بين المزارع في واحة العُلا",
    title: "Al-'Ula oasis (3)", by: "Radosław Botev", licence: "CC BY 3.0 pl", licenceUrl: "https://creativecommons.org/licenses/by/3.0/pl/deed.en", page: "https://commons.wikimedia.org/wiki/File:Al-%27Ula_oasis_(3).jpg" },
  "aljadidah": { src: aljadidah, en: "A decorated courtyard beside AlUla Old Town, near AlJadidah", ar: "ساحة مزينة بجوار البلدة القديمة في العُلا قرب الجديدة",
    title: "Old Town, Al-'Ula (5)", by: "Radosław Botev", licence: "CC BY 3.0 pl", licenceUrl: "https://creativecommons.org/licenses/by/3.0/pl/deed.en", page: "https://commons.wikimedia.org/wiki/File:Old_Town,_Al-%27Ula_(5).jpg" },
  "alula-market": { src: alulaMarket, en: "The market in AlUla town", ar: "السوق في مدينة العُلا",
    title: "Al-'Ula market", by: "Radosław Botev", licence: "CC BY 3.0 pl", licenceUrl: "https://creativecommons.org/licenses/by/3.0/pl/deed.en", page: "https://commons.wikimedia.org/wiki/File:Al-%27Ula_market.jpg" },
  "alula-road": { src: alulaRoad, en: "The road through the Ashar Valley in AlUla", ar: "الطريق عبر وادي عشار في العُلا",
    title: "Maraya Concert Hall 20260130 10", by: "Z thomas", licence: "CC BY 4.0", licenceUrl: "https://creativecommons.org/licenses/by/4.0", page: "https://commons.wikimedia.org/wiki/File:Maraya_Concert_Hall_20260130_10.jpg" },
  "alula-airport": { src: alulaAirport, en: "AlUla International Airport", ar: "مطار العُلا الدولي",
    title: "Al-Ula International Airport 20260130 1", by: "Z thomas", licence: "CC BY 4.0", licenceUrl: "https://creativecommons.org/licenses/by/4.0", page: "https://commons.wikimedia.org/wiki/File:Al-Ula_International_Airport_20260130_1.jpg" },
  "dadan": { src: dadan, en: "Stone walls at the ancient site of Dadan in AlUla", ar: "جدران حجرية في موقع دادان الأثري بالعُلا",
    title: "Ancient site of Dadan at al-Ula, 1st millenium BCE, Saudi Arabia 42", by: "Richard Mortel", licence: "CC BY 2.0", licenceUrl: "https://creativecommons.org/licenses/by/2.0", page: "https://commons.wikimedia.org/wiki/File:Ancient_site_of_Dadan_at_al-Ula,_1st_millenium_BCE,_Saudi_Arabia_42.jpg" },
  "ikmah": { src: ikmah, en: "Ancient inscriptions on the rocks of Jabal Ikmah", ar: "نقوش قديمة على صخور جبل عكمة",
    title: "Jabal Ikmah, ancient Arabian rock art and inscription site; 1st millenium BCE; al-Ula, Saudi Arabia (9)", by: "Richard Mortel", licence: "CC BY 2.0", licenceUrl: "https://creativecommons.org/licenses/by/2.0", page: "https://commons.wikimedia.org/wiki/File:Jabal_Ikmah,_ancient_Arabian_rock_art_and_inscription_site;_1st_millenium_BCE;_al-Ula,_Saudi_Arabia_(9).jpg" },
  "maraya": { src: maraya, en: "Maraya, the mirrored hall in the Ashar Valley", ar: "مرايا، القاعة المغطاة بالمرايا في وادي عشار",
    title: "Maraya Concert Hall 20260130 1", by: "Z thomas", licence: "CC BY 4.0", licenceUrl: "https://creativecommons.org/licenses/by/4.0", page: "https://commons.wikimedia.org/wiki/File:Maraya_Concert_Hall_20260130_1.jpg" },
  "maraya-mirror": { src: marayaMirror, en: "Cliffs reflected in the walls of Maraya", ar: "جبال تنعكس على جدران مرايا",
    title: "Maraya Concert Hall 20260130 5", by: "Z thomas", licence: "CC BY 4.0", licenceUrl: "https://creativecommons.org/licenses/by/4.0", page: "https://commons.wikimedia.org/wiki/File:Maraya_Concert_Hall_20260130_5.jpg" },
  "khaybar-village": { src: khaybarVillage, en: "Empty mud-brick houses beside the palms of Khaybar", ar: "بيوت طينية مهجورة بجوار نخيل خيبر",
    title: "Khaybar - deserted houses", by: "Hardscarf", licence: "CC BY-SA 4.0", licenceUrl: "https://creativecommons.org/licenses/by-sa/4.0", page: "https://commons.wikimedia.org/wiki/File:Khaybar_-_deserted_houses.jpg" },
  "tayma-well": { src: taymaWell, en: "The Haddaj well in Tayma", ar: "بئر هداج في تيماء",
    title: "Brunnen Bir Haddadsch in Tayma", by: "Lomufro", licence: "CC BY-SA 4.0", licenceUrl: "https://creativecommons.org/licenses/by-sa/4.0", page: "https://commons.wikimedia.org/wiki/File:Brunnen_Bir_Haddadsch_in_Tayma.jpg" },
  "alula-rocks": { src: alulaRocks, en: "Sandstone rocks in the desert near AlUla", ar: "صخور رملية في الصحراء قرب العُلا",
    title: "Al-`Ula - Lihyan 2", by: "Amru Essam", licence: "CC BY 2.0", licenceUrl: "https://creativecommons.org/licenses/by/2.0", page: "https://commons.wikimedia.org/wiki/File:Al-%60Ula_-_Lihyan_2.jpg" },
  "alula-towers": { src: alulaTowers, en: "Sandstone towers near AlUla", ar: "أبراج من الصخر الرملي قرب العُلا",
    title: "Landscape at al-Ula, Saudi Arabia (7)", by: "Richard Mortel", licence: "CC BY 2.0", licenceUrl: "https://creativecommons.org/licenses/by/2.0", page: "https://commons.wikimedia.org/wiki/File:Landscape_at_al-Ula,_Saudi_Arabia_(7).jpg" },
  "alula-dusk": { src: alulaDusk, en: "Last light over the hills of AlUla", ar: "آخر ضوء فوق جبال العُلا",
    title: "Al Ula (6749389063)", by: "Sammy Six", licence: "CC BY 2.0", licenceUrl: "https://creativecommons.org/licenses/by/2.0", page: "https://commons.wikimedia.org/wiki/File:Al_Ula_(6749389063).jpg" },
  "alula-evening": { src: alulaEvening, en: "Cliffs near AlUla in the evening", ar: "جبال قرب العُلا في المساء",
    title: "Landscape at al-Ula, Saudi Arabia (9)", by: "Richard Mortel", licence: "CC BY 2.0", licenceUrl: "https://creativecommons.org/licenses/by/2.0", page: "https://commons.wikimedia.org/wiki/File:Landscape_at_al-Ula,_Saudi_Arabia_(9).jpg" },
  "alula-heights": { src: alulaHeights, en: "Rocky plateau and valleys seen from above near AlUla", ar: "هضبة وأودية صخرية من الأعلى قرب العُلا",
    title: "Landscape at al-Ula, Saudi Arabia (2)", by: "Richard Mortel", licence: "CC BY 2.0", licenceUrl: "https://creativecommons.org/licenses/by/2.0", page: "https://commons.wikimedia.org/wiki/File:Landscape_at_al-Ula,_Saudi_Arabia_(2).jpg" },
  "alula-volcanic": { src: alulaVolcanic, en: "A dark stone hill near AlUla", ar: "تلة من الحجر الداكن قرب العُلا",
    title: "Landscape at al-Ula, Saudi Arabia (16)", by: "Richard Mortel", licence: "CC BY 2.0", licenceUrl: "https://creativecommons.org/licenses/by/2.0", page: "https://commons.wikimedia.org/wiki/File:Landscape_at_al-Ula,_Saudi_Arabia_(16).jpg" },
  "alula-canyon": { src: alulaCanyon, en: "A canyon behind Jabal Ikmah in AlUla", ar: "وادٍ خلف جبل عكمة في العُلا",
    title: "Landscape at al-Ula behind Jabal Ikmah where a large group of early Islamic inscriptions are to be seeen", by: "Richard Mortel", licence: "CC BY 2.0", licenceUrl: "https://creativecommons.org/licenses/by/2.0", page: "https://commons.wikimedia.org/wiki/File:Landscape_at_al-Ula_behind_Jabal_Ikmah_where_a_large_group_of_early_Islamic_inscriptions_are_to_be_seeen.jpg" },
  "alula-dunes": { src: alulaDunes, en: "Sand and cliffs near AlUla", ar: "رمال وجبال قرب العُلا",
    title: "Landscape at al-Ula, Saudi Arabia (5)", by: "Richard Mortel", licence: "CC BY 2.0", licenceUrl: "https://creativecommons.org/licenses/by/2.0", page: "https://commons.wikimedia.org/wiki/File:Landscape_at_al-Ula,_Saudi_Arabia_(5).jpg" },
  "shaden": { src: shaden, en: "Rooms below the cliffs at Shaden Resort in AlUla", ar: "غرف أسفل الجبال في منتجع شادن بالعُلا",
    title: "Shaden Resort", by: "Richard Mortel", licence: "CC BY 2.0", licenceUrl: "https://creativecommons.org/licenses/by/2.0", page: "https://commons.wikimedia.org/wiki/File:Shaden_Resort.jpg" },
  "banyan-pool": { src: banyanPool, en: "The pool between the rocks at Banyan Tree AlUla", ar: "المسبح بين الصخور في بانيان تري العُلا",
    title: "Banyan Tree AlUla pool", by: "Uhooep", licence: "CC BY-SA 4.0", licenceUrl: "https://creativecommons.org/licenses/by-sa/4.0", page: "https://commons.wikimedia.org/wiki/File:Banyan_Tree_AlUla_pool.jpg" },
  "jabal-rahmah": { src: jabalRahmah, en: "Jabal al-Rahmah on the plain of Arafat", ar: "جبل الرحمة في عرفات",
    title: "Mount Arafat", by: "Md iet", licence: "CC BY-SA 3.0", licenceUrl: "https://creativecommons.org/licenses/by-sa/3.0", page: "https://commons.wikimedia.org/wiki/File:Mount_Arafat.jpg" },
  "uhud": { src: uhud, en: "The martyrs' square and mosque in front of Mount Uhud", ar: "ساحة الشهداء والمسجد أمام جبل أُحد",
    title: "Graveyards of 70 Martyr in the Battle of Uhud", by: "AbuSayeed", licence: "CC BY-SA 4.0", licenceUrl: "https://creativecommons.org/licenses/by-sa/4.0", page: "https://commons.wikimedia.org/wiki/File:Graveyards_of_70_Martyr_in_the_Battle_of_Uhud.jpg" },
  "archers-hill": { src: archersHill, en: "Archers' Hill beside Mount Uhud in Madinah", ar: "جبل الرماة بجوار جبل أُحد في المدينة المنورة",
    title: "Jabal al Rumah جبل الرماه", by: "CR Guru PK", licence: "CC BY-SA 4.0", licenceUrl: "https://creativecommons.org/licenses/by-sa/4.0", page: "https://commons.wikimedia.org/wiki/File:Jabal_al_Rumah_%D8%AC%D8%A8%D9%84_%D8%A7%D9%84%D8%B1%D9%85%D8%A7%D9%87.jpg" },
  "dar-al-madinah": { src: darAlMadinah, en: "Visitors at the entrance of Dar Al Madinah Museum", ar: "زوار عند مدخل متحف دار المدينة",
    title: "Dar al-Madinah Museum", by: "Imam Khairul Annas", licence: "CC BY-SA 4.0", licenceUrl: "https://creativecommons.org/licenses/by-sa/4.0", page: "https://commons.wikimedia.org/wiki/File:Dar_al-Madinah_Museum.JPG" },
  "seerah-museum": { src: seerahMuseum, en: "The sign of the Museum of the Prophet's Biography in Madinah", ar: "لوحة المتحف الدولي للسيرة النبوية في المدينة المنورة",
    title: "Museum Nabi Muhammad Madinah (Umroh Ramadhan 2023)-1", by: "Indonesiagood", licence: "CC BY 4.0", licenceUrl: "https://creativecommons.org/licenses/by/4.0", page: "https://commons.wikimedia.org/wiki/File:Museum_Nabi_Muhammad_Madinah_(Umroh_Ramadhan_2023)-1.jpg" },
  "salwa-palace": { src: salwaPalace, en: "The mud-brick walls of Salwa Palace in Diriyah", ar: "جدران قصر سلوى الطينية في الدرعية",
    title: "قصر سلوى", by: "Heritage Commission", licence: "CC BY-SA 4.0", licenceUrl: "https://creativecommons.org/licenses/by-sa/4.0", page: "https://commons.wikimedia.org/wiki/File:%D9%82%D8%B5%D8%B1_%D8%B3%D9%84%D9%88%D9%89.jpg" },
  "diriyah-walls": { src: diriyahWalls, en: "Old walls and towers of At-Turaif in Diriyah", ar: "أسوار وأبراج حي الطريف القديمة في الدرعية",
    title: "Diriyyah2", by: "Xristoph", licence: "CC BY-SA 3.0", licenceUrl: "http://creativecommons.org/licenses/by-sa/3.0/", page: "https://commons.wikimedia.org/wiki/File:Diriyyah2.JPG" },
  "naseef-house": { src: naseefHouse, en: "Naseef House in Al-Balad, Jeddah", ar: "بيت نصيف في البلد بجدة",
    title: "Al-Naseef House (6573572949)", by: "Sammy Six", licence: "CC BY 2.0", licenceUrl: "https://creativecommons.org/licenses/by/2.0", page: "https://commons.wikimedia.org/wiki/File:Al-Naseef_House_(6573572949).jpg" },
  "jeddah-pier": { src: jeddahPier, en: "A wooden pier over the Red Sea at Jeddah Corniche", ar: "جسر خشبي فوق البحر الأحمر على كورنيش جدة",
    title: "Jeddah Corniche (6573472311)", by: "Sammy Six", licence: "CC BY 2.0", licenceUrl: "https://creativecommons.org/licenses/by/2.0", page: "https://commons.wikimedia.org/wiki/File:Jeddah_Corniche_(6573472311).jpg" },
  "rijal-terraces": { src: rijalTerraces, en: "Flowers below the stone houses of Rijal Almaa", ar: "زهور أسفل بيوت رجال ألمع الحجرية",
    title: "رجال ألمع1", by: "Heritage Commission", licence: "CC BY-SA 4.0", licenceUrl: "https://creativecommons.org/licenses/by-sa/4.0", page: "https://commons.wikimedia.org/wiki/File:%D8%B1%D8%AC%D8%A7%D9%84_%D8%A3%D9%84%D9%85%D8%B91.jpg" },
  "jawatha": { src: jawatha, en: "Jawatha Mosque in Al Ahsa", ar: "مسجد جواثا في الأحساء",
    title: "Jawatha1", by: "O.Mustafin", licence: "CC0", licenceUrl: "http://creativecommons.org/publicdomain/zero/1.0/deed.en", page: "https://commons.wikimedia.org/wiki/File:Jawatha1.jpg" },
  "tawaf": { src: tawaf, en: "Pilgrims in tawaf around the Kaaba", ar: "الطواف حول الكعبة المشرفة",
    title: "Tawaf of the Kaaba", by: "omar_chatriwala", licence: "CC BY 2.0", licenceUrl: "https://creativecommons.org/licenses/by/2.0", page: "https://commons.wikimedia.org/wiki/File:Tawaf_of_the_Kaaba.jpg" },
  "kaaba-evening": { src: kaabaEvening, en: "The courtyard of the Kaaba in the evening light", ar: "صحن الكعبة المشرفة في ضوء المساء",
    title: "Kaaba, Never still", by: "omar_chatriwala", licence: "CC BY 2.0", licenceUrl: "https://creativecommons.org/licenses/by/2.0", page: "https://commons.wikimedia.org/wiki/File:Kaaba,_Never_still.jpg" },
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
  hail: "hail", yanbu: "yanbu", najran: "najran", jazan: "jazan", qassim: "qassim", alula: "alula", alkharj: "kharj", kaec: "kaec", manama: "bahrain", dubai: "dubai", abudhabi: "abudhabi", doha: "doha", kuwait: "kuwait", amman: "amman",
};
const routeSpecial: Record<string, PhotoId> = { "dammam-to-bahrain": "causeway", "kuwait-to-bahrain": "causeway-road", "doha-to-makkah": "makkah",
  "riyadh-airport-to-taif-airport": "highway", "jeddah-airport-to-madinah-airport": "jeddah-airport", "riyadh-airport-to-jeddah-airport": "jeddah-hall", "riyadh-airport-to-dammam-airport": "dammam-airport", "jeddah-airport-to-taif-airport": "taif",
  "riyadh-airport-to-madinah-airport": "riyadh-airport", "madinah-airport-to-alula-airport": "alula-airport", "riyadh-airport-to-qassim-airport": "qassim", "dammam-airport-to-bahrain-airport": "causeway", "riyadh-airport-to-bahrain-airport": "causeway-road",
  "tabuk-airport-to-neom": "hejaz-station", "taif-airport-to-al-baha": "theeain",
  "makkah-to-jeddah-airport": "jeddah-hall", "madinah-to-jeddah-airport": "jeddah-airport", "makkah-to-madinah-airport": "madinah", "makkah-to-taif-airport": "taif", "taif-to-jeddah-airport": "highway", "al-ahsa-to-dammam-airport": "dammam-airport",
  "jubail-to-dammam-airport": "jubail", "al-kharj-to-riyadh-airport": "riyadh-airport", "bahrain-to-dammam-airport": "causeway-road", "alula-to-madinah-airport": "alula-road" };
export const routePhoto = (slug: string, to: string): PhotoId => routeSpecial[slug] ?? placePhoto[to];
export const corridorPhoto: Record<string, PhotoId> = {
  "saudi-bahrain": "causeway", "saudi-uae": "dubai", "saudi-qatar": "doha", "saudi-kuwait": "kuwait", "saudi-jordan": "amman", "gcc-to-gcc": "bahrain",
};
/** Airports without a true picture of the place are missing here, and their page shows our road map instead. */
export const airportPhoto: Partial<Record<string, PhotoId>> = {
  jeddah: "jeddah-airport", riyadh: "riyadh-airport", madinah: "madinah", dammam: "dammam-airport", taif: "taif", abha: "abha-airport", qassim: "qassim", hail: "hail", alula: "alula",
  yanbu: "yanbu", "al-ahsa": "alahsa", jazan: "jazan", najran: "najran", "al-jouf": "jouf-airport", "al-wajh": "wajh", "al-baha": "theeain",
};
