export interface Example {
  question: string
  answer: number
  explanation: string
}

export interface LessonContent {
  id: string
  title: string
  description: string
  explanation: string
  examples: Example[]
  quiz: { question: string; answer: number; hint?: string }[]
}

export const lessonsData: LessonContent[] = [
  {
    id: "sonlar-1-10",
    title: "Sonlarni o'rganamiz (1-10)",
    description: "Birinchi 10 ta sonni yozish va tanishni o'rganamiz",
    explanation: `Sonlar - bu narsalarni sanash uchun ishlatiladigan belgilar.

1 - bir (bitta olma)
2 - ikki (ikkita olma)
3 - uch (uchta olma)
4 - to'rt (to'rtta olma)
5 - besh (beshta olma)
6 - olti (oltita olma)
7 - yetti (yettita olma)
8 - sakkiz (sakkizta olma)
9 - to'qqiz (to'qqizta olma)
10 - o'n (o'nta olma)

Sonlarni tartib bilan yodlang: 1, 2, 3, 4, 5, 6, 7, 8, 9, 10`,
    examples: [
      { question: "1 dan keyin qaysi son keladi?", answer: 2, explanation: "1 dan keyin 2 keladi" },
      { question: "5 dan oldin qaysi son turadi?", answer: 4, explanation: "5 dan oldin 4 turadi" },
      { question: "3 va 5 orasida qaysi son bor?", answer: 4, explanation: "3 va 5 orasida 4 bor" },
    ],
    quiz: [
      { question: "7 dan keyin qaysi son keladi?", answer: 8 },
      { question: "6 dan oldin qaysi son turadi?", answer: 5 },
      { question: "8 va 10 orasida qaysi son bor?", answer: 9 },
    ],
  },
  {
    id: "qoshish-oddiy",
    title: "Qo'shish amali (+)",
    description: "Oddiy sonlarni qo'shishni o'rganamiz",
    explanation: `Qo'shish - bu ikki yoki undan ko'p narsalarni birlashtirish.

+ belgisi qo'shish amalini bildiradi.
= belgisi natijani (javobni) bildiradi.

Masalan: 2 + 3 = 5
Bu degani: 2 ta olma va 3 ta olmani birlashtirsak, 5 ta olma bo'ladi.

Qo'shish qoidasi: Kichik sonni katta songa qo'shamiz.
Masalan: 3 + 2 = 5 (uch va ikki - besh)`,
    examples: [
      { question: "2 + 1", answer: 3, explanation: "2 ta va 1 ta = 3 ta. Barmog'ingizda sanab ko'ring!" },
      { question: "3 + 2", answer: 5, explanation: "3 ta va 2 ta = 5 ta. Uch barmog'ingizga ikki qo'shing." },
      { question: "4 + 3", answer: 7, explanation: "4 ta va 3 ta = 7 ta. To'rt va uch = yetti." },
    ],
    quiz: [
      { question: "1 + 2 = ?", answer: 3, hint: "Bitta va ikkita nechta bo'ladi?" },
      { question: "3 + 4 = ?", answer: 7, hint: "Uchta va to'rtta sanang" },
      { question: "5 + 2 = ?", answer: 7, hint: "Beshta va ikkita" },
      { question: "2 + 6 = ?", answer: 8, hint: "Ikkita va oltita" },
    ],
  },
  {
    id: "ayirish-oddiy",
    title: "Ayirish amali (-)",
    description: "Oddiy sonlarni ayirishni o'rganamiz",
    explanation: `Ayirish - bu narsalarni olib tashlash yoki kamaytirish.

- belgisi ayirish amalini bildiradi.

Masalan: 5 - 2 = 3
Bu degani: 5 ta olmadan 2 tasini olib tashlasak, 3 ta qoladi.

Ayirish qoidasi: Katta sondan kichik sonni olamiz.
Natija doim kamayadi!

Esda tuting: 5 - 2 ≠ 2 - 5 (tartib muhim!)`,
    examples: [
      { question: "5 - 2", answer: 3, explanation: "5 tadan 2 tasini olib tashlasak, 3 ta qoladi." },
      { question: "7 - 3", answer: 4, explanation: "7 tadan 3 tasini olib tashlasak, 4 ta qoladi." },
      { question: "10 - 4", answer: 6, explanation: "10 tadan 4 tasini olib tashlasak, 6 ta qoladi." },
    ],
    quiz: [
      { question: "4 - 1 = ?", answer: 3, hint: "To'rttadan bittasini oling" },
      { question: "6 - 2 = ?", answer: 4, hint: "Oltitadan ikkitasini oling" },
      { question: "9 - 5 = ?", answer: 4, hint: "To'qqiztadan beshtasini oling" },
      { question: "8 - 3 = ?", answer: 5, hint: "Sakkiztadan uchtasini oling" },
    ],
  },
  {
    id: "sonlar-11-20",
    title: "Sonlar (11-20)",
    description: "11 dan 20 gacha sonlarni o'rganamiz",
    explanation: `11-20 gacha sonlar "o'n" va biror raqamdan tashkil topadi:

11 = o'n bir (10 + 1)
12 = o'n ikki (10 + 2)
13 = o'n uch (10 + 3)
14 = o'n to'rt (10 + 4)
15 = o'n besh (10 + 5)
16 = o'n olti (10 + 6)
17 = o'n yetti (10 + 7)
18 = o'n sakkiz (10 + 8)
19 = o'n to'qqiz (10 + 9)
20 = yigirma (ikkita o'nlik)

Qoida: 10 + biror son = o'n + shu son`,
    examples: [
      { question: "10 + 3", answer: 13, explanation: "O'n va uch = o'n uch (13)" },
      { question: "10 + 7", answer: 17, explanation: "O'n va yetti = o'n yetti (17)" },
      { question: "15 - 10", answer: 5, explanation: "O'n beshdan o'nni olib tashlasak, besh qoladi" },
    ],
    quiz: [
      { question: "10 + 5 = ?", answer: 15, hint: "O'n va besh" },
      { question: "10 + 9 = ?", answer: 19, hint: "O'n va to'qqiz" },
      { question: "17 - 10 = ?", answer: 7, hint: "O'n yettidan o'nni oling" },
      { question: "10 + 8 = ?", answer: 18, hint: "O'n va sakkiz" },
    ],
  },
  {
    id: "ko-paytirish-kiritish",
    title: "Ko'paytirish bilan tanishuv (×)",
    description: "Ko'paytirish nima ekanligini tushunib olamiz",
    explanation: `Ko'paytirish - bu bir xil sonlarni bir necha marta qo'shish.

× belgisi ko'paytirish amalini bildiradi.

Masalan: 3 × 2 = 6
Bu degani: 3 ni 2 marta qo'shamiz: 3 + 3 = 6

Yoki: 2 × 4 = 8
Bu degani: 2 ni 4 marta qo'shamiz: 2 + 2 + 2 + 2 = 8

Ko'paytirish = tez qo'shish!`,
    examples: [
      { question: "2 × 3", answer: 6, explanation: "2 ni 3 marta qo'shamiz: 2 + 2 + 2 = 6" },
      { question: "4 × 2", answer: 8, explanation: "4 ni 2 marta qo'shamiz: 4 + 4 = 8" },
      { question: "5 × 2", answer: 10, explanation: "5 ni 2 marta qo'shamiz: 5 + 5 = 10" },
    ],
    quiz: [
      { question: "2 × 2 = ?", answer: 4, hint: "2 ni 2 marta qo'shing: 2 + 2" },
      { question: "3 × 3 = ?", answer: 9, hint: "3 ni 3 marta qo'shing: 3 + 3 + 3" },
      { question: "4 × 3 = ?", answer: 12, hint: "4 ni 3 marta qo'shing: 4 + 4 + 4" },
      { question: "5 × 3 = ?", answer: 15, hint: "5 ni 3 marta qo'shing" },
    ],
  },
  {
    id: "bo-lish-kiritish",
    title: "Bo'lish bilan tanishuv (÷)",
    description: "Bo'lish nima ekanligini tushunib olamiz",
    explanation: `Bo'lish - bu narsalarni teng qismlarga ajratish.

÷ belgisi bo'lish amalini bildiradi.

Masalan: 6 ÷ 2 = 3
Bu degani: 6 ta olmani 2 kishiga teng bo'lsak, har biriga 3 tadan tegadi.

Bo'lish = teskari ko'paytirish!
Agar 3 × 2 = 6 bo'lsa, demak 6 ÷ 2 = 3`,
    examples: [
      { question: "6 ÷ 2", answer: 3, explanation: "6 tani 2 taga bo'lsak, 3 ta bo'ladi" },
      { question: "8 ÷ 4", answer: 2, explanation: "8 tani 4 taga bo'lsak, 2 ta bo'ladi" },
      { question: "10 ÷ 5", answer: 2, explanation: "10 tani 5 taga bo'lsak, 2 ta bo'ladi" },
    ],
    quiz: [
      { question: "4 ÷ 2 = ?", answer: 2, hint: "4 tani 2 kishiga teng bo'ling" },
      { question: "9 ÷ 3 = ?", answer: 3, hint: "9 tani 3 kishiga teng bo'ling" },
      { question: "12 ÷ 4 = ?", answer: 3, hint: "12 tani 4 kishiga teng bo'ling" },
      { question: "15 ÷ 5 = ?", answer: 3, hint: "15 tani 5 kishiga teng bo'ling" },
    ],
  },
  {
    id: "onliklar",
    title: "O'nliklar (10, 20, 30...100)",
    description: "O'nlik sonlarni o'rganamiz",
    explanation: `O'nliklar - bu 10 ga ko'paytiriladigan sonlar:

10 - o'n (1 × 10)
20 - yigirma (2 × 10)
30 - o'ttiz (3 × 10)
40 - qirq (4 × 10)
50 - ellik (5 × 10)
60 - oltmish (6 × 10)
70 - yetmish (7 × 10)
80 - sakson (8 × 10)
90 - to'qson (9 × 10)
100 - yuz (10 × 10)

Qoida: Raqam × 10 = o'nlik`,
    examples: [
      { question: "3 × 10", answer: 30, explanation: "3 ta o'nlik = o'ttiz (30)" },
      { question: "50 ÷ 10", answer: 5, explanation: "Ellikda 5 ta o'nlik bor" },
      { question: "7 × 10", answer: 70, explanation: "7 ta o'nlik = yetmish (70)" },
    ],
    quiz: [
      { question: "4 × 10 = ?", answer: 40, hint: "4 ta o'nlik" },
      { question: "80 ÷ 10 = ?", answer: 8, hint: "Saksonlikda nechta o'nlik?" },
      { question: "6 × 10 = ?", answer: 60, hint: "6 ta o'nlik" },
      { question: "90 ÷ 10 = ?", answer: 9, hint: "To'qsonlikda nechta o'nlik?" },
    ],
  },
  {
    id: "ikki-xonali-qoshish",
    title: "Ikki xonali sonlarni qo'shish",
    description: "Katta sonlarni qo'shishni o'rganamiz",
    explanation: `Ikki xonali sonlarni qo'shishda:
1. Avval birliklarni qo'shamiz
2. Keyin o'nliklarni qo'shamiz

Masalan: 23 + 15 = ?
- Birliklar: 3 + 5 = 8
- O'nliklar: 20 + 10 = 30
- Javob: 30 + 8 = 38

Agar birliklar 10 dan oshsa, 1 ni o'nliklarga o'tkazamiz.
Masalan: 27 + 15 = ?
- Birliklar: 7 + 5 = 12 (10 + 2)
- O'nliklar: 20 + 10 + 10 = 40
- Javob: 40 + 2 = 42`,
    examples: [
      { question: "12 + 15", answer: 27, explanation: "Birliklar: 2+5=7, O'nliklar: 10+10=20, Javob: 27" },
      { question: "34 + 23", answer: 57, explanation: "Birliklar: 4+3=7, O'nliklar: 30+20=50, Javob: 57" },
      { question: "45 + 38", answer: 83, explanation: "Birliklar: 5+8=13, O'nliklar: 40+30+10=80, Javob: 83" },
    ],
    quiz: [
      { question: "21 + 34 = ?", answer: 55, hint: "Birliklar va o'nliklarni alohida qo'shing" },
      { question: "46 + 32 = ?", answer: 78, hint: "6+2=8, 40+30=70" },
      { question: "55 + 28 = ?", answer: 83, hint: "5+8=13, 50+20+10=80" },
      { question: "67 + 25 = ?", answer: 92, hint: "7+5=12, 60+20+10=90" },
    ],
  },
]

export const logicQuestions = [
  {
    id: 1,
    question: "Agar 2 ta olma va 3 ta nok bo'lsa, jami nechta meva bor?",
    answer: 5,
    hint: "Barcha mevalarni qo'shing",
    explanation: "2 + 3 = 5 ta meva",
  },
  {
    id: 2,
    question: "Akbaralida 7 ta konfet bor edi. U 3 tasini do'stiga berdi. Qanchasi qoldi?",
    answer: 4,
    hint: "7 tadan 3 tasini olib tashlang",
    explanation: "7 - 3 = 4 ta konfet qoldi",
  },
  {
    id: 3,
    question: "Har bir qutida 2 ta olma bor. 4 ta quti bo'lsa, jami nechta olma?",
    answer: 8,
    hint: "2 ni 4 marta qo'shing yoki ko'paytiring",
    explanation: "2 × 4 = 8 ta olma",
  },
  {
    id: 4,
    question: "12 ta pechenyani 3 bolaga teng bo'lish kerak. Har biriga nechta tegadi?",
    answer: 4,
    hint: "12 ni 3 ga bo'ling",
    explanation: "12 ÷ 3 = 4 ta pechenya",
  },
  {
    id: 5,
    question: "Avtobus to'xtash joyida 5 kishi turardi. Yana 8 kishi keldi. Hammasi necha kishi bo'ldi?",
    answer: 13,
    hint: "5 va 8 ni qo'shing",
    explanation: "5 + 8 = 13 kishi",
  },
  {
    id: 6,
    question: "Bir hafta necha kun?",
    answer: 7,
    hint: "Dushanba, seshanba, chorshanba...",
    explanation: "Bir haftada 7 kun bor",
  },
  {
    id: 7,
    question: "18 ta qushdan 9 tasi uchib ketdi. Qanchasi qoldi?",
    answer: 9,
    hint: "18 dan 9 ni ayiring",
    explanation: "18 - 9 = 9 ta qush qoldi",
  },
  {
    id: 8,
    question: "Bir yilning necha oyi bor?",
    answer: 12,
    hint: "Yanvar, fevral, mart...",
    explanation: "Bir yilda 12 oy bor",
  },
  {
    id: 9,
    question: "15 ta boladan 6 tasi o'g'il bola. Qiz bolalar nechta?",
    answer: 9,
    hint: "15 dan 6 ni ayiring",
    explanation: "15 - 6 = 9 ta qiz bola",
  },
  {
    id: 10,
    question: "Har bir mashina 4 ta g'ildirakka ega. 3 ta mashinada nechta g'ildirak?",
    answer: 12,
    hint: "4 ni 3 marta qo'shing",
    explanation: "4 × 3 = 12 ta g'ildirak",
  },
]

export const dailyTasks = [
  { question: "5 + 7 = ?", answer: 12 },
  { question: "15 - 8 = ?", answer: 7 },
  { question: "3 × 4 = ?", answer: 12 },
  { question: "20 ÷ 5 = ?", answer: 4 },
  { question: "25 + 18 = ?", answer: 43 },
  { question: "42 - 19 = ?", answer: 23 },
  { question: "6 × 7 = ?", answer: 42 },
  { question: "36 ÷ 6 = ?", answer: 6 },
  { question: "54 + 38 = ?", answer: 92 },
  { question: "80 - 45 = ?", answer: 35 },
]
