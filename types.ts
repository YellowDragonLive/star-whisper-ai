export enum ZodiacSign {
  Aries = "白羊座",
  Taurus = "金牛座",
  Gemini = "双子座",
  Cancer = "巨蟹座",
  Leo = "狮子座",
  Virgo = "处女座",
  Libra = "天秤座",
  Scorpio = "天蝎座",
  Sagittarius = "射手座",
  Capricorn = "摩羯座",
  Aquarius = "水瓶座",
  Pisces = "双鱼座"
}

export interface UserProfile {
  name: string;
  birthDate: string; // YYYY-MM-DD
  birthTime: string; // HH:mm
  birthCity: string;
  sunSign?: ZodiacSign; // Calculated locally
  // In a real app, we would store full planetary positions here
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'model';
  content: string;
  timestamp: number;
}

export interface HoroscopeData {
  date: string;
  overallScore: number; // 0-100
  loveScore: number;
  careerScore: number;
  luckyColor: string;
  luckyNumber: string;
  summary: string;
  advice: string;
}

export type ViewState = 'onboarding' | 'dashboard' | 'chat' | 'synastry';

export const ZODIAC_DATES: { sign: ZodiacSign; startMonth: number; startDay: number; endMonth: number; endDay: number }[] = [
  { sign: ZodiacSign.Aquarius, startMonth: 1, startDay: 20, endMonth: 2, endDay: 18 },
  { sign: ZodiacSign.Pisces, startMonth: 2, startDay: 19, endMonth: 3, endDay: 20 },
  { sign: ZodiacSign.Aries, startMonth: 3, startDay: 21, endMonth: 4, endDay: 19 },
  { sign: ZodiacSign.Taurus, startMonth: 4, startDay: 20, endMonth: 5, endDay: 20 },
  { sign: ZodiacSign.Gemini, startMonth: 5, startDay: 21, endMonth: 6, endDay: 21 },
  { sign: ZodiacSign.Cancer, startMonth: 6, startDay: 22, endMonth: 7, endDay: 22 },
  { sign: ZodiacSign.Leo, startMonth: 7, startDay: 23, endMonth: 8, endDay: 22 },
  { sign: ZodiacSign.Virgo, startMonth: 8, startDay: 23, endMonth: 9, endDay: 22 },
  { sign: ZodiacSign.Libra, startMonth: 9, startDay: 23, endMonth: 10, endDay: 23 },
  { sign: ZodiacSign.Scorpio, startMonth: 10, startDay: 24, endMonth: 11, endDay: 22 },
  { sign: ZodiacSign.Sagittarius, startMonth: 11, startDay: 23, endMonth: 12, endDay: 21 },
  { sign: ZodiacSign.Capricorn, startMonth: 12, startDay: 22, endMonth: 1, endDay: 19 },
];