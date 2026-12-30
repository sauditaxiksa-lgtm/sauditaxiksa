export type VehicleId = "sedan" | "suv" | "van" | "minibus" | "coaster";
export type Vehicle = {
  id: VehicleId; en: string; ar: string; example: string; exampleAr: string; seats: number; bags: number;
  best: string; bestAr: string; note: string; noteAr: string;
};
/** Seats and bags are comfortable planning limits; the assigned vehicle is confirmed in the quote. */
export const vehicles: Vehicle[] = [
  { id: "sedan", en: "Sedan", ar: "سيدان", example: "Toyota Camry, Ford Taurus or similar", exampleAr: "تويوتا كامري أو فورد توروس أو ما يماثلهما", seats: 3, bags: 3,
    best: "Couples, solo travellers, business trips", bestAr: "للأفراد والأزواج ورحلات العمل",
    note: "The economical choice. Four adults will fit, but not with four large suitcases.", noteAr: "الخيار الاقتصادي. تتسع لأربعة بالغين، لكن ليس مع أربع حقائب كبيرة." },
  { id: "suv", en: "Large SUV", ar: "دفع رباعي كبير", example: "GMC Yukon XL or similar", exampleAr: "جي إم سي يوكن XL أو ما يماثلها", seats: 6, bags: 6,
    best: "Families and VIP travel", bestAr: "للعائلات وكبار الشخصيات",
    note: "The usual pick for long cross-border drives. Using the third row reduces luggage space.", noteAr: "الاختيار المعتاد للرحلات الطويلة بين الدول. استخدام الصف الثالث يقلل مساحة الحقائب." },
  { id: "van", en: "Family van", ar: "فان عائلي", example: "Hyundai Staria or similar", exampleAr: "هيونداي ستاريا أو ما يماثلها", seats: 7, bags: 7,
    best: "Families with luggage, Umrah groups", bestAr: "للعائلات ومجموعات العمرة",
    note: "Sliding doors and a low step make it the easiest vehicle for elderly passengers and child seats.", noteAr: "الأبواب المنزلقة والدرجة المنخفضة تجعله الأسهل لكبار السن ومقاعد الأطفال." },
  { id: "minibus", en: "Minibus", ar: "ميني باص", example: "Toyota Hiace or similar", exampleAr: "تويوتا هايس أو ما يماثلها", seats: 11, bags: 11,
    best: "Groups of 8 to 11", bestAr: "لمجموعات من 8 إلى 11 شخصًا",
    note: "Often cheaper and simpler than two sedans, and the group stays together.", noteAr: "أرخص وأبسط غالبًا من سيارتي سيدان، وتبقى المجموعة معًا." },
  { id: "coaster", en: "Small coach", ar: "حافلة صغيرة", example: "Toyota Coaster or similar", exampleAr: "تويوتا كوستر أو ما يماثلها", seats: 20, bags: 20,
    best: "Tour, Umrah and event groups", bestAr: "لمجموعات السياحة والعمرة والمناسبات",
    note: "Needs more notice, and more paperwork when crossing a border.", noteAr: "تحتاج إلى حجز أبكر، وإلى أوراق أكثر عند عبور الحدود." },
];
export const getVehicle = (id?: string | null) => vehicles.find((v) => v.id === id);
