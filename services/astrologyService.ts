import { UserProfile, ZodiacSign, ZODIAC_DATES } from '../types';

export const calculateSunSign = (birthDate: string): ZodiacSign => {
  const date = new Date(birthDate);
  const month = date.getMonth() + 1; // 1-12
  const day = date.getDate();

  const found = ZODIAC_DATES.find(z => {
    if (z.startMonth === month && day >= z.startDay) return true;
    if (z.endMonth === month && day <= z.endDay) return true;
    // Handle Capricorn wrap-around (Dec - Jan)
    if (z.sign === ZodiacSign.Capricorn) {
        if ((month === 12 && day >= 22) || (month === 1 && day <= 19)) return true;
    }
    return false;
  });

  return found ? found.sign : ZodiacSign.Aries; // Fallback
};

export const getFormattedProfileString = (profile: UserProfile): string => {
  return `用户档案:\n姓名: ${profile.name}\n出生日期: ${profile.birthDate}\n出生时间: ${profile.birthTime}\n出生城市: ${profile.birthCity}\n太阳星座: ${profile.sunSign}`;
};