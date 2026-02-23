export type CrimeLevel = "rendah" | "sedang" | "tinggi" | "sangat tinggi";

export type ProvinceStats = {
  /** Kode BPS provinsi (matches GeoJSON property) */
  code: string;
  /** Province display name */
  name: string;
  /** Total police reports */
  policeReports: number;
  /** Crime level label */
  crimeLevel: CrimeLevel;
  /** Population (for context) */
  population: number;
  /** Crime rate per 100k population */
  crimeRate: number;
};

export const PROVINCE_STATS: Record<string, ProvinceStats> = {
  "11": {
    code: "11",
    name: "Aceh",
    policeReports: 8_420,
    crimeLevel: "sedang",
    population: 5_274_871,
    crimeRate: 159,
  },
  "12": {
    code: "12",
    name: "Sumatera Utara",
    policeReports: 24_310,
    crimeLevel: "tinggi",
    population: 14_799_361,
    crimeRate: 164,
  },
  "13": {
    code: "13",
    name: "Sumatera Barat",
    policeReports: 9_870,
    crimeLevel: "sedang",
    population: 5_534_472,
    crimeRate: 178,
  },
  "14": {
    code: "14",
    name: "Riau",
    policeReports: 14_200,
    crimeLevel: "tinggi",
    population: 6_394_087,
    crimeRate: 222,
  },
  "15": {
    code: "15",
    name: "Jambi",
    policeReports: 7_650,
    crimeLevel: "sedang",
    population: 3_548_228,
    crimeRate: 216,
  },
  "16": {
    code: "16",
    name: "Sumatera Selatan",
    policeReports: 13_480,
    crimeLevel: "tinggi",
    population: 8_467_432,
    crimeRate: 159,
  },
  "17": {
    code: "17",
    name: "Bengkulu",
    policeReports: 4_120,
    crimeLevel: "sedang",
    population: 2_010_670,
    crimeRate: 205,
  },
  "18": {
    code: "18",
    name: "Lampung",
    policeReports: 16_930,
    crimeLevel: "tinggi",
    population: 9_007_848,
    crimeRate: 188,
  },
  "19": {
    code: "19",
    name: "Kepulauan Bangka Belitung",
    policeReports: 3_540,
    crimeLevel: "rendah",
    population: 1_455_678,
    crimeRate: 243,
  },
  "21": {
    code: "21",
    name: "Kepulauan Riau",
    policeReports: 6_780,
    crimeLevel: "sedang",
    population: 2_064_564,
    crimeRate: 328,
  },
  "31": {
    code: "31",
    name: "DKI Jakarta",
    policeReports: 62_400,
    crimeLevel: "sangat tinggi",
    population: 10_562_088,
    crimeRate: 591,
  },
  "32": {
    code: "32",
    name: "Jawa Barat",
    policeReports: 58_200,
    crimeLevel: "sangat tinggi",
    population: 49_935_858,
    crimeRate: 117,
  },
  "33": {
    code: "33",
    name: "Jawa Tengah",
    policeReports: 42_870,
    crimeLevel: "tinggi",
    population: 36_516_035,
    crimeRate: 117,
  },
  "34": {
    code: "34",
    name: "DI Yogyakarta",
    policeReports: 8_900,
    crimeLevel: "sedang",
    population: 3_668_719,
    crimeRate: 243,
  },
  "35": {
    code: "35",
    name: "Jawa Timur",
    policeReports: 53_410,
    crimeLevel: "tinggi",
    population: 40_665_696,
    crimeRate: 131,
  },
  "36": {
    code: "36",
    name: "Banten",
    policeReports: 19_340,
    crimeLevel: "tinggi",
    population: 11_904_562,
    crimeRate: 162,
  },
  "51": {
    code: "51",
    name: "Bali",
    policeReports: 11_760,
    crimeLevel: "sedang",
    population: 4_317_404,
    crimeRate: 272,
  },
  "52": {
    code: "52",
    name: "Nusa Tenggara Barat",
    policeReports: 7_230,
    crimeLevel: "sedang",
    population: 5_320_092,
    crimeRate: 136,
  },
  "53": {
    code: "53",
    name: "Nusa Tenggara Timur",
    policeReports: 6_540,
    crimeLevel: "sedang",
    population: 5_325_566,
    crimeRate: 123,
  },
  "61": {
    code: "61",
    name: "Kalimantan Barat",
    policeReports: 9_870,
    crimeLevel: "sedang",
    population: 5_414_390,
    crimeRate: 182,
  },
  "62": {
    code: "62",
    name: "Kalimantan Tengah",
    policeReports: 6_120,
    crimeLevel: "sedang",
    population: 2_605_274,
    crimeRate: 235,
  },
  "63": {
    code: "63",
    name: "Kalimantan Selatan",
    policeReports: 8_450,
    crimeLevel: "sedang",
    population: 4_119_794,
    crimeRate: 205,
  },
  "64": {
    code: "64",
    name: "Kalimantan Timur",
    policeReports: 11_230,
    crimeLevel: "tinggi",
    population: 3_575_449,
    crimeRate: 314,
  },
  "65": {
    code: "65",
    name: "Kalimantan Utara",
    policeReports: 2_140,
    crimeLevel: "rendah",
    population: 701_814,
    crimeRate: 305,
  },
  "71": {
    code: "71",
    name: "Sulawesi Utara",
    policeReports: 5_890,
    crimeLevel: "sedang",
    population: 2_621_923,
    crimeRate: 225,
  },
  "72": {
    code: "72",
    name: "Sulawesi Tengah",
    policeReports: 7_340,
    crimeLevel: "sedang",
    population: 2_985_734,
    crimeRate: 246,
  },
  "73": {
    code: "73",
    name: "Sulawesi Selatan",
    policeReports: 18_760,
    crimeLevel: "tinggi",
    population: 9_073_509,
    crimeRate: 207,
  },
  "74": {
    code: "74",
    name: "Sulawesi Tenggara",
    policeReports: 5_120,
    crimeLevel: "sedang",
    population: 2_624_875,
    crimeRate: 195,
  },
  "75": {
    code: "75",
    name: "Gorontalo",
    policeReports: 2_870,
    crimeLevel: "rendah",
    population: 1_171_681,
    crimeRate: 245,
  },
  "76": {
    code: "76",
    name: "Sulawesi Barat",
    policeReports: 2_640,
    crimeLevel: "rendah",
    population: 1_419_229,
    crimeRate: 186,
  },
  "81": {
    code: "81",
    name: "Maluku",
    policeReports: 4_320,
    crimeLevel: "sedang",
    population: 1_848_923,
    crimeRate: 234,
  },
  "82": {
    code: "82",
    name: "Maluku Utara",
    policeReports: 2_980,
    crimeLevel: "rendah",
    population: 1_282_937,
    crimeRate: 232,
  },
  "91": {
    code: "91",
    name: "Papua",
    policeReports: 7_890,
    crimeLevel: "tinggi",
    population: 4_303_707,
    crimeRate: 183,
  },
  "92": {
    code: "92",
    name: "Papua Barat",
    policeReports: 3_760,
    crimeLevel: "sedang",
    population: 1_134_068,
    crimeRate: 332,
  },
  "93": {
    code: "93",
    name: "Papua Selatan",
    policeReports: 1_820,
    crimeLevel: "sedang",
    population: 520_000,
    crimeRate: 350,
  },
  "94": {
    code: "94",
    name: "Papua Tengah",
    policeReports: 2_340,
    crimeLevel: "sedang",
    population: 1_050_000,
    crimeRate: 223,
  },
  "95": {
    code: "95",
    name: "Papua Pegunungan",
    policeReports: 1_650,
    crimeLevel: "sedang",
    population: 980_000,
    crimeRate: 168,
  },
  "96": {
    code: "96",
    name: "Papua Barat Daya",
    policeReports: 1_290,
    crimeLevel: "rendah",
    population: 490_000,
    crimeRate: 263,
  },
};

export function getProvinceStats(code: string): ProvinceStats | null {
  return PROVINCE_STATS[code] ?? null;
}

export const CRIME_LEVEL_CONFIG: Record<
  CrimeLevel,
  { label: string; color: string; bg: string }
> = {
  rendah: {
    label: "Rendah",
    color: "text-green-700 dark:text-green-400",
    bg: "bg-green-100 dark:bg-green-900/30",
  },
  sedang: {
    label: "Sedang",
    color: "text-yellow-700 dark:text-yellow-400",
    bg: "bg-yellow-100 dark:bg-yellow-900/30",
  },
  tinggi: {
    label: "Tinggi",
    color: "text-orange-700 dark:text-orange-400",
    bg: "bg-orange-100 dark:bg-orange-900/30",
  },
  "sangat tinggi": {
    label: "Sangat Tinggi",
    color: "text-red-700 dark:text-red-400",
    bg: "bg-red-100 dark:bg-red-900/30",
  },
};
