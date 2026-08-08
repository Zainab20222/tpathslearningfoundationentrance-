import { siteData } from './data';
import heroStudent from './assets/images/hero_student_1785711083487.jpg';
import learningHome from './assets/images/learning_home_1785711097629.jpg';
import learningCafe from './assets/images/learning_cafe_1785711109620.jpg';
import tutorTeaching from './assets/images/tutor_teaching_1785711122075.jpg';
import successCelebration from './assets/images/success_celebration_1785711132861.jpg';
import avatar1 from './assets/images/avatar_1_1785711143418.jpg';
import avatar2 from './assets/images/avatar_2_1785711154721.jpg';
import learningPark from './assets/images/learning_park_1785711181729.jpg';
import tpathsLogo from './assets/images/tpaths_logo_official_1785723779596.jpg';
import tpathsLogoOld from './assets/images/tpaths_logo_1785723386943.jpg';
import unilagPastQuestionsBooklet from './assets/images/unilag_past_questions_booklet_1785726499343.jpg';
import unilagSolutionsPack from './assets/images/unilag_solutions_pack_1785726515360.jpg';

const localImageMap: Record<string, string> = {
  'hero_student': heroStudent,
  'learning_home': learningHome,
  'learning_cafe': learningCafe,
  'tutor_teaching': tutorTeaching,
  'success_celebration': successCelebration,
  'avatar_1': avatar1,
  'avatar_2': avatar2,
  'learning_park': learningPark,
  'tpaths_logo_official': tpathsLogo,
  'tpaths_logo': tpathsLogoOld,
  'unilag_past_questions_booklet': unilagPastQuestionsBooklet,
  'unilag_solutions_pack': unilagSolutionsPack,
};

export const resolveImageUrl = (url: string | undefined | null): string => {
  if (!url) return '';
  // If it's base64 or full external URL, return directly
  if (url.startsWith('data:image/') || url.startsWith('http://') || url.startsWith('https://')) {
    return url;
  }
  // Match local file key in the dictionary
  for (const [key, mappedAsset] of Object.entries(localImageMap)) {
    if (url.includes(key)) {
      return mappedAsset;
    }
  }
  return url;
};

export const formatWhatsAppNumber = (phone: string): string => {
  let cleaned = phone.replace(/\D/g, '');
  if (cleaned.startsWith('0')) {
    cleaned = '234' + cleaned.slice(1);
  } else if (!cleaned.startsWith('234') && cleaned.length === 10) {
    cleaned = '234' + cleaned;
  }
  return cleaned;
};

export const getWhatsAppLink = (message?: string, customNumber?: string) => {
  const rawNumber = customNumber || siteData?.contact?.whatsappNumber || "08062128656";
  const number = formatWhatsAppNumber(rawNumber);
  const textMessage = message || siteData?.contact?.whatsappMessage || "Hello TPaths Learning, I am interested in registering for the UNILAG Foundation Entrance Lesson Programme.";
  return `https://wa.me/${number}?text=${encodeURIComponent(textMessage)}`;
};

export const cn = (...classes: (string | undefined | null | false)[]) => {
  return classes.filter(Boolean).join(' ');
};

export const compressImageDataUrl = (
  dataUrl: string,
  maxWidth = 1000,
  maxHeight = 1000,
  quality = 0.82
): Promise<string> => {
  return new Promise((resolve) => {
    if (!dataUrl || !dataUrl.startsWith('data:image/')) {
      resolve(dataUrl);
      return;
    }

    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => {
      let width = img.width;
      let height = img.height;

      if (width > maxWidth) {
        height = Math.round((height * maxWidth) / width);
        width = maxWidth;
      }
      if (height > maxHeight) {
        width = Math.round((width * maxHeight) / height);
        height = maxHeight;
      }

      const canvas = document.createElement('canvas');
      canvas.width = width;
      canvas.height = height;
      const ctx = canvas.getContext('2d');
      if (!ctx) {
        resolve(dataUrl);
        return;
      }

      ctx.drawImage(img, 0, 0, width, height);
      const compressed = canvas.toDataURL('image/jpeg', quality);
      resolve(compressed);
    };
    img.onerror = () => {
      resolve(dataUrl);
    };
    img.src = dataUrl;
  });
};

