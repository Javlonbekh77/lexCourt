import { LegalCase } from '../types';

export const CASES: LegalCase[] = [
  {
    id: 'istemolchi-himoyasi',
    order: 1,
    title: "Nosoz texnika va iste’molchi huquqlari",
    legalArea: "Iste’molchilar huquqlarini himoya qilish",
    difficulty: 1,
    shortDescription: "Kafolat muddatida o‘z-o‘zidan o‘chib qolayotgan yangi smartfon narxini qaytarish bo‘yicha «TexnoMarket» do‘koni bilan nizo.",
    facts: "1-sentabr kuni Sardor Aliyev «TexnoMarket» MChJ do‘konidan 4 200 000 so‘mga yangi smartfon sotib oldi. 10 kundan so‘ng telefon kuniga bir necha marta o‘z-o‘zidan o‘chib qola boshladi. Do‘kon menejeri korpus burchagidagi 3 mm li tirnalishni ko‘rsatib, nuqsonni foydalanuvchi aybi deb baholadi va pulni qaytarishdan bosh tortdi, ammo rasmiy tekshiruv dalolatnomasi tuzmadi. Mustaqil servis markazi quvvat boshqaruvi mikrosxemasida zavod nuqsoni borligini yozma ravishda tasdiqladi. Da’vogar telefon narxini qaytarish va ma’naviy zararni qoplashni talab qilmoqda.",
    evidence: [
      "1-dalil: Xarid cheki va kafolat taloni (12 oy)",
      "2-dalil: Mustaqil servis markazining xulosasi (zavod nuqsoni)",
      "3-dalil: Do‘konga yozilgan ariza va do‘konning rad javobi",
      "4-dalil: Kafolat shartlari (mexanik shikast bandi)"
    ],
    parties: {
      plaintiff: "Sardor Aliyev (da’vogar - xaridor)",
      defendant: "«TexnoMarket» MChJ (javobgar - sotuvchi)"
    },
    goals: {
      plaintiff: "Telefon narxini (4 200 000 so‘m) to‘liq qaytarish va ma’naviy zararni undirish",
      defendant: "Nuqson xaridor aybi bilan yuzaga kelganini va kafolat amal qilmasligini ko‘rsatish"
    },
    locked: false,
    xpReward: 250
  },
  {
    id: 'qarz-nizosi',
    order: 2,
    title: "Qaytarilmagan qarz va foizlar nizosi",
    legalArea: "Fuqarolik huquqi",
    difficulty: 2,
    shortDescription: "Do‘stlar o‘rtasida og‘zaki va tilxat orqali berilgan qarzni o‘z vaqtida qaytarmaslik bo‘yicha fuqarolik ishi.",
    facts: "2024-yil 15-mart kuni da’vogar Bobur Karimov javobgar Sardor Alimovga 25 000 000 so‘m miqdorida naqd pul shaklida qarz bergan. Qarz qaytarish muddati sifatida 2024-yil 1-sentyabr belgilangan. Qarz olinganligi haqida qo‘lda yozilgan tilxat tuzilgan. Belgilangan muddat o‘tgan bo‘lsa-da, javobgar mablag‘ni qaytarmagan, telefon qo‘ng‘iroqlariga javob bermagan va Telegram orqali faqat keyinroq to‘lashini bildirib kelgan. Da’vogar asosiy qarz summasi va kechiktirilgan har bir kun uchun hisoblangan foizlarni undirishni talab qilmoqda. Javobgar esa tilxatdagi imzo uniki emasligini va pulning bir qismini naqd ravishda qaytarganini vaj qilib ko‘rsatmoqda.",
    evidence: [
      "1-dalil: 2024-yil 15-martdagi qarz tilxati (qo‘lda yozilgan va imzolangan asl nusxa)",
      "2-dalil: Telegram messenjeridagi yozishmalar skrinshotlari (qarz tan olingani haqidagi xabarlar)",
      "3-dalil: Guvoh O.Rahimovning yozma ko‘rsatmasi (pul topshirish jarayoniga bevosita guvoh bo‘lgan)",
      "4-dalil: Bank ilovasidagi mablag‘ yechib olinganligi to‘g‘risidagi rasmiy ko‘chirma"
    ],
    parties: {
      plaintiff: "Bobur Karimov (da’vogar - qarz beruvchi)",
      defendant: "Sardor Alimov (javobgar - qarz oluvchi)"
    },
    goals: {
      plaintiff: "Fuqarolik kodeksining qarz shartnomasiga oid normalariga asosan 25 000 000 so‘m asosiy qarz va kechiktirilgan muddat uchun foizlarni to‘liq undirish.",
      defendant: "Da’voni to‘liq rad etish, tilxatning haqiqiyligini shubha ostiga olish yoki qaytarilgan deb da’vo qilinayotgan mablag‘lar hisobga olinishiga erishish."
    },
    locked: true,
    xpReward: 150
  },
  {
    id: 'ijara-garovi',
    order: 3,
    title: "Qaytarilmagan ijara depoziti nizosi",
    legalArea: "Mulk va ijara huquqi",
    difficulty: 2,
    shortDescription: "Kvartira ijarasi tugaganidan so‘ng mulk egasining 4 000 000 so‘m garov pulini (depozit) asossiz ushlab qolishi.",
    facts: "Ijarachi talaba shartnoma muddati tugagach uyni bo‘shatgan, ammo uy egasi tabiiy eskirish holatlarini qasddan yetkazilgan zarar deb baholab, depozitni qaytarishdan bosh tortgan.",
    evidence: [
      "1-dalil: Rasmiy ijara shartnomasi",
      "2-dalil: Ko‘chib kirish va chiqishdagi xonadon videosi"
    ],
    parties: {
      plaintiff: "Ijarachi (Talaba)",
      defendant: "Uy egasi"
    },
    goals: {
      plaintiff: "Garov depozitini to‘liq qaytarish",
      defendant: "Zarar yetkazilganligi vajini isbotlash"
    },
    locked: true,
    xpReward: 200
  },
  {
    id: 'mehnat-nizosi',
    order: 4,
    title: "Noqonuniy bo‘shatish va kompensatsiya",
    legalArea: "Mehnat huquqi",
    difficulty: 3,
    shortDescription: "Xodimni ogohlantirishsiz va asossiz lavozimidan ozod etish bo‘yicha ish beruvchiga nisbatan kiritilgan da’vo.",
    facts: "Kompaniya xodimi hech qanday intizomiy jazosiz va qonuniy ogohlantirish muddatiga rioya qilinmasdan ishdan bo‘shatilgan.",
    evidence: [
      "1-dalil: Mehnat shartnomasi va buyruqdan nusxa",
      "2-dalil: Tashkilot kasaba uyushmasi e’tiroznoması"
    ],
    parties: {
      plaintiff: "Sobiq xodim",
      defendant: "Kompaniya rahbariyati"
    },
    goals: {
      plaintiff: "Ishga qayta tiklanish va majburiy bekor yurilgan vaqt uchun haq olish",
      defendant: "Bo‘shatish qarorining asosli ekanligini himoya qilish"
    },
    locked: true,
    xpReward: 300
  },
  {
    id: 'meros-ulushi',
    order: 5,
    title: "Meros mol-mulkini taqsimlash nizosi",
    legalArea: "Meros huquqi",
    difficulty: 3,
    shortDescription: "Vasiyatnoma bo‘lmagan taqdirda birinchi navbatdagi merosxo‘rlar o‘rtasida ko‘chmas mulk va uning majburiy ulushlarini belgilash nizosi.",
    facts: "Vafot etgan fuqaroning turar-joy binosi bo‘yicha farzandlari va qonuniy turmush o‘rtog‘i o‘rtasida ulushlar borasida o‘zaro nizo yuzaga kelgan.",
    evidence: [
      "1-dalil: O‘lim haqidagi guvohnoma",
      "2-dalil: Ko‘chmas mulk kadastr hujjatlari",
      "3-dalil: Qarindoshlik munosabatlarini tasdiqlovchi dalillar"
    ],
    parties: {
      plaintiff: "Katta farzand",
      defendant: "Boshqa merosxo‘rlar"
    },
    goals: {
      plaintiff: "O‘ziga tegishli qonuniy meros ulushini ajratib berish",
      defendant: "Umumiy mulk bo‘linmasligini va tovon puli to‘lanishini talab qilish"
    },
    locked: true,
    xpReward: 350
  }
];
