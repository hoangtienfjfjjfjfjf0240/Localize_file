
import { Destination, ResizeMode } from './types';

export const RESIZE_PRESETS = {
  [ResizeMode.EIGHT_SIZES]: ['_11', '_23', '_32', '_34', '_43', '_45', '_169', '_916'],
  [ResizeMode.THREE_SIZES]: ['_916', '_169', '_11'],
  [ResizeMode.FOUR_SIZES_META]: ['_34', '_916', '_45', '_11'],
};

export const MOCK_DESTINATIONS: Destination[] = [
  { id: '1', tag: 'HeartRate', folderPath: '\\\\media-srv-01\\creative\\HeartRate\\Production', updatedAt: '2025-10-10' },
  { id: '2', tag: 'Calm', folderPath: '\\\\calm-nas\\brand\\Creative_Assets\\2025', updatedAt: '2025-11-05' },
  { id: '3', tag: 'Fitness', folderPath: '\\\\fitness-production\\marketing\\Campaigns_Q1', updatedAt: '2025-12-01' },
];

export const MOCK_HISTORY = [
  { id: 'R-9921', date: '2025-12-16 10:00', tag: 'HeartRate', inputCount: 12, status: 'Done', duration: '4m 20s' },
  { id: 'R-9922', date: '2025-12-16 14:30', tag: 'Calm', inputCount: 5, status: 'Error', duration: '1m 10s' },
  { id: 'R-9923', date: '2025-12-17 09:15', tag: 'Fitness', inputCount: 24, status: 'Done', duration: '8m 45s' },
  { id: 'R-9924', date: '2025-12-18 11:20', tag: 'HeartRate', inputCount: 8, status: 'Done', duration: '3m 15s' },
  { id: 'R-9925', date: '2025-12-19 16:45', tag: 'Fitness', inputCount: 30, status: 'Done', duration: '12m 10s' },
];

export const SUPPORTED_LANGUAGES = [
  "Afrikaans", "Albanian (Albania)", "Amharic", "Arabic (Tiếng Ả Rập)", "Armenian", "Azerbaijani", 
  "Basque", "Belarusian", "Bengali", "Bosnian", "Bulgarian", "Catalan", "Cebuano", "Chichewa", 
  "Chinese Simplified (Tiếng Trung Giản thể)", "Chinese Traditional (Tiếng Trung Phồn thể)", 
  "Corsican", "Croatian", "Czech (Tiếng Séc)", "Danish (Tiếng Đan Mạch)", "Dutch (Tiếng Hà Lan)", 
  "English (Tiếng Anh)", "Esperanto", "Estonian", "Filipino", "Finnish (Tiếng Phần Lan)", 
  "French (Tiếng Pháp)", "Frisian", "Galician", "Georgian", "German (Tiếng Đức)", "Greek (Tiếng Hy Lạp)", 
  "Gujarati", "Haitian Creole", "Hausa", "Hawaiian", "Hebrew", "Hindi (Tiếng Ấn Độ)", "Hmong", 
  "Hungarian (Tiếng Hungary)", "Icelandic", "Igbo", "Indonesian (Tiếng Indonesia)", "Irish", 
  "Italian (Tiếng Ý)", "Japanese (Tiếng Nhật)", "Javanese", "Kannada", "Kazakh", "Khmer", 
  "Korean (Tiếng Hàn)", "Kurdish", "Kyrgyz", "Lao", "Latin", "Latvian", "Lithuanian", "Luxembourgish", 
  "Macedonian", "Malagasy", "Malay", "Malayalam", "Maltese", "Maori", "Marathi", "Mongolian", 
  "Burmese (Tiếng Miến Điện)", "Nepali", "Norwegian (Tiếng Na Uy)", "Pashto", "Persian", "Polish (Tiếng Ba Lan)", 
  "Portuguese (Tiếng Bồ Đào Nha)", "Punjabi", "Romanian", "Russian (Tiếng Nga)", "Samoan", "Scots Gaelic", 
  "Serbian", "Sesotho", "Shona", "Sindhi", "Sinhala", "Slovak", "Slovenian", "Somali", "Spanish (Tiếng Tây Ban Nha)", 
  "Sundanese", "Swahili", "Swedish (Tiếng Thụy Điển)", "Tajik", "Tamil", "Telugu", "Thai (Tiếng Thái)", 
  "Turkish (Tiếng Thổ Nhĩ Kỳ)", "Ukrainian", "Urdu", "Uzbek", "Vietnamese (Tiếng Việt)", "Welsh", "Xhosa", 
  "Yiddish", "Yoruba", "Zulu"
].sort();
