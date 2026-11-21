import type { CourtCase } from "../types";

export const CASES: CourtCase[] = [
  /* ================================================================== */
  /*  1-ISH — to'liq versiya: guvohlar va dalillar bilan                  */
  /* ================================================================== */
  {
    id: "telefon",
    number: "2-1043/2026",
    full: true,
    scripted: true,
    guide: {
      plaintiff: {
        goal: "Sudni telefon nuqsoni zavod nuqsoni ekaniga va do'kon pulni qaytarishi shartligiga ishontirish.",
        mustProve: [
          "Nuqson kafolat muddatida (10-kuni) yuzaga kelgan va xaridor o'z vaqtida murojaat qilgan.",
          "Servis xulosasi bo'yicha nosozlik — quvvat mikrosxemasidagi zavod nuqsoni, zarba yoki suyuqlik izi yo'q.",
          "Kichik tashqi tirnalish nosozlikka sabab bo'la olmaydi.",
          "Do'kon nuqson sababini isbotlamagan: tekshiruv dalolatnomasi yo'q, menejer telefonni ochmagan.",
        ],
        tips: [
          "Birinchi nutqda chek, servis xulosasi va arizani \"Dalil\" tugmasi bilan taqdim eting.",
          "O'z guvohingizga ochiq savollar bering: \"Nimani aniqladingiz?\", \"Bunga sabab nima?\"",
          "Malika Yusupovaga qarshi so'roqda yopiq savol bering: \"Telefonni ochib ko'rganmisiz?\"",
          "Isbotlash yuki sotuvchida ekanini va qonun nomini aniq ayting.",
        ],
      },
      defendant: {
        goal: "Nuqson xaridor aybi bilan yuzaga kelganini va kafolat amal qilmasligini ko'rsatish.",
        mustProve: [
          "Korpusdagi tirnalish — mexanik shikast belgisi.",
          "Servis xulosasi mustaqil emas, markaz sertifikatsiz.",
          "Do'kon tekshiruv taklif qilgan, xaridor rad etgan.",
        ],
        tips: ["Kafolat shartlarini dalil sifatida taqdim eting.", "Da'vogar guvohlarining manfaatdorligini ko'rsating."],
      },
    },
    title: "Sifatsiz smartfon ishi",
    category: "Iste'molchilar huquqi",
    difficulty: "Oson",
    summary:
      "Xaridor yangi smartfon sotib olgan. 10 kundan keyin telefon o'z-o'zidan o'chib qola boshlagan. Do'kon \"foydalanuvchi aybi\" deb pulni qaytarishdan bosh tortmoqda.",
    story: [
      "Sardor Aliyev 1-sentabr kuni Toshkentdagi \"TexnoMarket\" MChJ do'konidan 4 200 000 so'mga yangi smartfon sotib oldi. Xarid paytida do'sti Manuel u bilan birga edi.",
      "Oradan 10 kun o'tib telefon kuniga bir necha marta o'z-o'zidan o'chib qola boshladi. Sardor telefonni qutisi va cheki bilan do'konga olib keldi.",
      "Do'kon menejeri telefonning burchagida tirnalgan iz borligini aytib, buni \"foydalanuvchi aybi\" deb baholadi va pulni qaytarishni rad etdi. Rasmiy tekshiruv dalolatnomasi tuzilmadi.",
      "Sardor mustaqil servis markaziga murojaat qildi. Muhandis quvvat boshqaruvi mikrosxemasida zavod nuqsoni borligini yozma xulosada tasdiqladi.",
      "Shundan so'ng Sardor sudga da'vo arizasi berdi: telefon narxini qaytarish va ma'naviy zararni qoplashni talab qilmoqda.",
    ],
    timeline: [
      { date: "1-sentabr", event: "Smartfon sotib olindi (chek, kafolat taloni)" },
      { date: "11-sentabr", event: "Telefon o'z-o'zidan o'chishni boshladi" },
      { date: "12-sentabr", event: "Do'konga yozma ariza topshirildi" },
      { date: "14-sentabr", event: "Do'kon \"foydalanuvchi aybi\" deb rad etdi" },
      { date: "16-sentabr", event: "Mustaqil servis markazi xulosasi olindi" },
      { date: "25-sentabr", event: "Sudga da'vo arizasi berildi" },
    ],
    facts: [
      "Smartfon 4 200 000 so'mga \"TexnoMarket\" MChJ do'konidan sotib olingan.",
      "Kafolat muddati — 12 oy, chek va kafolat taloni saqlangan.",
      "Xaridor 12-sentabr kuni do'konga yozma murojaat qilgan, do'kon \"foydalanuvchi aybi\" deb rad etgan.",
      "Do'kon tomonidan rasmiy tekshiruv dalolatnomasi tuzilmagan.",
      "Mustaqil servis markazi zavod nuqsoni borligini yozma ravishda tasdiqlagan.",
      "Telefon korpusining burchagida 3 mm li kichik tirnalgan iz bor.",
    ],
    evidence: [
      { id: "chek", title: "Xarid cheki va kafolat taloni", detail: "1-sentabr, 4 200 000 so'm, kafolat 12 oy.", side: "plaintiff" },
      {
        id: "servis",
        title: "Servis markazi xulosasi",
        detail: "Quvvat boshqaruvi mikrosxemasida zavod nuqsoni. Suyuqlik va zarba izlari aniqlanmagan.",
        side: "plaintiff",
      },
      { id: "ariza", title: "Do'konga yozma ariza", detail: "12-sentabr, qabul qilingani haqida do'kon muhri bor.", side: "plaintiff" },
      {
        id: "rad",
        title: "Do'konning rad javobi",
        detail: "\"Korpusda tirnalish bor, nuqson foydalanuvchi aybi bilan yuzaga kelgan.\" Tekshiruv dalolatnomasi ilova qilinmagan.",
        side: "defendant",
      },
      {
        id: "talon",
        title: "Kafolat shartlari",
        detail: "\"Mexanik shikast, suyuqlik yoki zarba izlari bo'lsa, kafolat amal qilmaydi.\"",
        side: "defendant",
      },
    ],
    witnesses: [
      {
        id: "bobur",
        name: "Bobur Rahimov",
        title: "Mustaqil servis markazi muhandisi",
        side: "plaintiff",
        gender: "m",
        avatar: "nathan",
        statement:
          "8 yillik tajribaga ega muhandis. Telefonni 16-sentabr kuni tekshirgan. Quvvat boshqaruvi mikrosxemasida zavod nuqsonini topgan. Suyuqlik indikatori toza, korpus ichida zarba izlari yo'q. Tashqi tirnalish (3 mm) mikrosxemaga ta'sir qila olmaydi, deb hisoblaydi.",
        weaknesses: [
          "Servis markazini da'vogarning o'zi tanlagan va xizmat haqini u to'lagan.",
          "Markazda ishlab chiqaruvchining rasmiy sertifikati yo'q.",
          "Tekshiruv bir kunda, maxsus laboratoriya uskunasisiz o'tkazilgan.",
        ],
        mockAnswers: [
          "Telefonni o'zim ochib tekshirdim. Quvvat boshqaruvi mikrosxemasi qizib, kuchlanishni uzib qo'yyapti — bu zavod nuqsoni.",
          "Suyuqlik indikatori toza edi, ichki qismlarda zarba izi yo'q. Tashqi tirnalish bunday nosozlikka olib kelmaydi.",
          "Ha, markazimizda ishlab chiqaruvchining rasmiy sertifikati yo'q. Lekin diagnostika standart usulda o'tkazilgan.",
        ],
      },
      {
        id: "manuel",
        name: "Manuel Karimov",
        title: "Xaridorning do'sti, xarid paytida birga bo'lgan",
        side: "plaintiff",
        gender: "m",
        avatar: "manuel",
        statement:
          "Xarid paytida do'konda Sardor bilan birga bo'lgan. Telefon muhrlangan qutidan olinganini ko'rgan. Keyingi kunlarda Sardor telefonni g'ilof bilan ehtiyotkorlik bilan ishlatganini aytadi. Telefon o'chib qolganini o'z ko'zi bilan ko'rgan.",
        weaknesses: [
          "Da'vogarning yaqin do'sti — manfaatdor bo'lishi mumkin.",
          "10 kun davomida telefon bilan doim birga bo'lmagan.",
          "Tirnalish qachon paydo bo'lganini bilmaydi.",
        ],
        mockAnswers: [
          "Ha, xarid paytida men ham do'konda edim. Telefon muhrlangan qutidan olindi.",
          "Sardor telefonni doim g'ilofda olib yurardi. Men uning telefonni tushirganini ko'rmaganman.",
          "Rostini aytsam, tirnalish qachon paydo bo'lganini bilmayman. Har kuni u bilan birga emasdim.",
        ],
      },
      {
        id: "malika",
        name: "Malika Yusupova",
        title: "\"TexnoMarket\" do'koni menejeri",
        side: "defendant",
        gender: "f",
        avatar: "sophia",
        statement:
          "Do'konda 4 yil ishlaydi. Telefonni qabul qilganda korpus burchagida tirnalish ko'rgan va buni zarba belgisi deb hisoblagan. Do'kon tekshiruv o'tkazishni taklif qilgan, xaridor esa telefonni qoldirmasdan olib ketgan, deydi.",
        weaknesses: [
          "Rasmiy tekshiruv dalolatnomasi tuzilmagan.",
          "Telefonni ochib ko'rmagan, faqat tashqi ko'rik o'tkazgan.",
          "Tekshiruv taklifi yozma ravishda qayd etilmagan.",
          "Do'kon xodimi — ish beruvchisi manfaatdor.",
        ],
        mockAnswers: [
          "Telefonni qabul qilganimda burchagida aniq tirnalish bor edi. Bu odatda zarba belgisi.",
          "Biz tekshiruv o'tkazishni taklif qildik, lekin xaridor telefonni qoldirmadi.",
          "Yo'q, telefonni ochib ko'rmadim. Dalolatnoma ham tuzilmagan, bu og'zaki taklif edi.",
        ],
      },
    ],
    relevantLaw: [
      "O'zbekiston Respublikasining \"Iste'molchilarning huquqlarini himoya qilish to'g'risida\"gi Qonuni — sifatsiz tovar qaytarilganda iste'molchining huquqlari",
      "O'zbekiston Respublikasi Fuqarolik kodeksi — oldi-sotdi shartnomasi va tovar sifati qoidalari",
      "Kafolat muddatida nuqson sababi bo'yicha nizo bo'lsa, sotuvchi tekshiruv (ekspertiza) o'tkazishi kerakligi haqidagi qoidalar",
    ],
    plaintiff: {
      name: "Sardor Aliyev (xaridor)",
      claim: "Telefon narxini (4 200 000 so'm) to'liq qaytarish va ma'naviy zararni qoplash.",
    },
    defendant: {
      name: "\"TexnoMarket\" MChJ",
      position: "Nuqson xaridorning aybi bilan (zarba natijasida) yuzaga kelgan, do'kon javobgar emas.",
    },
    judgeOpening:
      "Sud majlisi ochiq deb e'lon qilinadi. Sardor Aliyevning \"TexnoMarket\" mas'uliyati cheklangan jamiyatiga nisbatan sifatsiz tovar uchun to'langan pulni undirish to'g'risidagi da'vosi ko'riladi.",
    mockReplies: {
      plaintiff: [
        "Hurmatli sud! Mijozim telefonni 10 kun ishlatgan, xolos. Mustaqil servis markazi zavod nuqsonini yozma tasdiqlagan. Chek va kafolat taloni bor — sotuvchi pulni qaytarishi shart!",
        "Javobgar \"foydalanuvchi aybi\" deydi, lekin bironta tekshiruv dalolatnomasi yo'q. Kafolat davrida nuqson sababini isbotlash sotuvchining zimmasida!",
        "Guvoh Malika Yusupova telefonni ochib ham ko'rmaganini tan oldi. Tirnalish — bu taxmin, dalil emas.",
        "Xulosa oddiy: tovar sifatsiz, xaridor o'z vaqtida murojaat qilgan, do'kon esa qonun talab qilgan tekshiruvni o'tkazmagan. Da'voni qanoatlantirishingizni so'raymiz.",
      ],
      defendant: [
        "Hurmatli sud! Telefon korpusida aniq tirnalish bor. Kafolat shartlarida yozilgan: mexanik shikast bo'lsa, kafolat amal qilmaydi. Do'kon qonuniy harakat qilgan!",
        "Servis xulosasi mustaqil emas — markazni da'vogarning o'zi tanlagan, uning rasmiy sertifikati ham yo'q. Biz sud ekspertizasini talab qilamiz!",
        "Guvoh Manuel Karimov da'vogarning do'sti va tirnalish qachon paydo bo'lganini bilmasligini o'zi aytdi. Bunday ko'rsatmaga ishonib bo'lmaydi.",
        "Do'kon tekshiruvni taklif qildi, da'vogar esa telefonni olib ketdi. Nizoni sudgacha olib kelgan da'vogarning o'zi. Da'voni rad etishingizni so'raymiz.",
      ],
    },
  },

  /* ================================================================== */
  /*  LexCourt 1-ishi — qarz nizosi (to'liq: guvohlar va dalillar bilan) */
  /* ================================================================== */
  {
    id: "qarz-nizosi",
    number: "1-1/2026",
    full: true,
    scripted: true,
    title: "Qaytarilmagan qarz va foizlar nizosi",
    category: "Fuqarolik huquqi",
    difficulty: "Oson",
    summary:
      "Do'stlar o'rtasida tilxat bilan berilgan 25 000 000 so'm qarz muddatida qaytarilmagan. Javobgar tilxatdagi imzo uniki emasligini va qarzning bir qismini qaytarganini aytmoqda.",
    story: [
      "2024-yil 15-mart kuni Bobur Karimov do'sti Sardor Alimovga 25 000 000 so'm naqd pul qarz berdi. Pul kafeda, umumiy tanishlari Otabek Rahimov ko'z o'ngida topshirildi.",
      "Shu kuni Sardor qo'lda tilxat yozib, imzo qo'ydi: qarzni 2024-yil 1-sentabrgacha qaytarishga va'da berdi. Bobur pulni o'sha kuni bankdan yechib olgan edi.",
      "Muddat o'tdi, ammo pul qaytarilmadi. Sardor qo'ng'iroqlarga javob bermay qo'ydi, Telegramda esa \"keyinroq to'layman\" deb yozib keldi.",
      "Bobur sudga murojaat qildi: asosiy qarz va kechiktirilgan kunlar uchun foiz undirishni so'ramoqda.",
      "Sardor esa da'voga qarshi: tilxatdagi imzo uniki emasligini va oktabr oyida 5 000 000 so'mni naqd qaytarganini aytmoqda.",
    ],
    timeline: [
      { date: "15-mart 2024", event: "Bankdan 25 mln so'm yechildi, qarz kafeda topshirildi, tilxat yozildi" },
      { date: "1-sentabr 2024", event: "Qarzni qaytarish muddati o'tdi" },
      { date: "Sentabr–noyabr", event: "Telegramda \"keyinroq to'layman\" degan xabarlar" },
      { date: "Oktabr 2024", event: "Javobgarning aytishicha, 5 mln so'm naqd qaytarilgan (hujjat yo'q)" },
      { date: "2025", event: "Sudga da'vo arizasi berildi" },
    ],
    facts: [
      "Qarz summasi — 25 000 000 so'm, naqd shaklda berilgan.",
      "Qo'lda yozilgan va imzolangan tilxat bor, qaytarish muddati — 2024-yil 1-sentabr.",
      "Shu kuni da'vogarning bank hisobidan 25 mln so'm yechib olingan.",
      "Javobgar Telegramda qarzni tan olib, \"keyinroq to'layman\" deb yozgan.",
      "Javobgar imzo uniki emasligini va 5 mln so'm qaytarganini aytmoqda, ammo bunga yozma dalil yo'q.",
    ],
    evidence: [
      { id: "tilxat", title: "Qarz tilxati (asl nusxa)", detail: "15-mart 2024, 25 000 000 so'm, qaytarish muddati 1-sentabr, javobgar imzosi bilan.", side: "plaintiff" },
      { id: "telegram", title: "Telegram yozishmalari", detail: "Javobgar: \"Qarzimni bilaman, keyinroq to'layman\" (oktabr va noyabr xabarlari).", side: "plaintiff" },
      { id: "bank", title: "Bank ko'chirmasi", detail: "15-mart 2024 kuni da'vogar hisobidan 25 000 000 so'm naqd yechilgan.", side: "plaintiff" },
      { id: "ekspertiza", title: "Xatshunoslik ekspertizasi haqida iltimosnoma", detail: "Javobgar tilxatdagi imzo haqiqiyligini tekshirishni so'ramoqda.", side: "defendant" },
      { id: "tushuntirish", title: "Javobgarning yozma tushuntirishi", detail: "\"Oktabr oyida 5 000 000 so'mni uyda naqd qaytarganman.\" Tilxat yoki kvitansiya yo'q.", side: "defendant" },
    ],
    witnesses: [
      {
        id: "otabek",
        name: "Otabek Rahimov",
        title: "Pul topshirilganda hozir bo'lgan tanish",
        side: "plaintiff",
        gender: "m",
        avatar: "nathan",
        statement:
          "15-mart kuni kafeda Bobur va Sardor bilan birga bo'lgan. Bobur konvertda pul berganini, Sardor tilxat yozib imzo qo'yganini o'z ko'zi bilan ko'rgan. Sardor \"sentabrgacha qaytaraman\" deganini eshitgan.",
        weaknesses: [
          "Da'vogarning yaqin tanishi.",
          "Pulni o'zi sanamagan, summani faqat suhbatdan biladi.",
          "Tilxat yozilayotganda taxminan uch metr narida o'tirgan.",
        ],
        mockAnswers: [
          "Ha, 15-mart kuni kafeda edim. Bobur konvertni Sardorga berdi, Sardor tilxat yozib imzoladi.",
          "Sardor \"sentabrgacha qaytaraman\" dedi, buni aniq eshitdim.",
          "Pulni o'zim sanamaganman, summani ularning suhbatidan bilaman.",
        ],
      },
      {
        id: "jamshid",
        name: "Jamshid Alimov",
        title: "Javobgarning ukasi",
        side: "defendant",
        gender: "m",
        avatar: "manuel",
        statement:
          "Oktabr oyida uyda akasi Sardor Boburga naqd pul berganini ko'rganini aytadi — uning so'zlariga ko'ra 5 000 000 so'm. Tilxatdagi imzo akasinikiga o'xshamasligini da'vo qiladi.",
        weaknesses: [
          "Javobgarning ukasi — natijadan manfaatdor.",
          "Aniq sanani eslay olmaydi.",
          "Qaytarilgan pul uchun hech qanday tilxat yoki kvitansiya yo'q.",
          "Noyabrdagi Telegram xabarlarida javobgar hali ham butun qarzni tan olgan.",
        ],
        mockAnswers: [
          "Oktabrda akam uyda Boburga pul berganini ko'rdim. Akamning aytishicha, besh million edi.",
          "Tilxatdagi imzo akamning imzosiga unchalik o'xshamaydi.",
          "Aniq sanasini eslay olmayman... Tilxat yozilmagan, ular do'st edi.",
        ],
      },
    ],
    relevantLaw: [
      "O'zbekiston Respublikasi Fuqarolik kodeksi — qarz shartnomasi va uning yozma shakli haqidagi qoidalar",
      "Fuqarolik kodeksi — pul majburiyatini o'z vaqtida bajarmaganlik uchun javobgarlik (foizlar)",
      "Fuqarolik protsessual kodeksi — dalillar, isbotlash yuki va ekspertiza tayinlash qoidalari",
    ],
    plaintiff: {
      name: "Bobur Karimov (qarz beruvchi)",
      claim: "25 000 000 so'm asosiy qarz va kechiktirilgan muddat uchun foizlarni undirish.",
    },
    defendant: {
      name: "Sardor Alimov (qarz oluvchi)",
      position: "Tilxatdagi imzo haqiqiyligi shubhali, qarzning 5 000 000 so'mi qaytarilgan.",
    },
    judgeOpening:
      "Sud majlisi ochiq deb e'lon qilinadi. Bobur Karimovning Sardor Alimovga nisbatan qarz va foizlarni undirish to'g'risidagi da'vosi ko'riladi.",
    guide: {
      plaintiff: {
        goal: "Qarz berilganini, muddatida qaytarilmaganini va qisman qaytarish da'vosi isbotlanmaganini ko'rsatish.",
        mustProve: [
          "Qarz shartnomasi yozma shaklda (tilxat) tuzilgan va summa aniq.",
          "Pul haqiqatan berilgan: bank ko'chirmasi va guvoh ko'rsatmasi.",
          "Javobgar qarzni Telegramda tan olgan — imzoga e'tiroz bunga zid.",
          "5 mln qaytarilgani haqida yozma dalil yo'q.",
        ],
        tips: [
          "Tilxat, bank ko'chirmasi va Telegram yozishmalarini \"Dalil\" tugmasi bilan taqdim eting.",
          "Otabek Rahimovdan pul topshirilgan vaziyatni so'rang.",
          "Jamshid Alimovga qarshi so'roqda: \"Qaytarilgan pul uchun tilxat bormi?\" deb so'rang.",
        ],
      },
      defendant: {
        goal: "Tilxatning haqiqiyligini shubha ostiga olish va qaytarilgan qismni hisobga oldirish.",
        mustProve: [
          "Imzo haqiqiyligi ekspertiza bilan tekshirilishi kerak.",
          "Qarzning bir qismi qaytarilgan (guvoh ko'rsatmasi).",
          "Da'vogar guvohi manfaatdor va summani o'zi sanamagan.",
        ],
        tips: ["Ekspertiza haqidagi iltimosnomani taqdim eting.", "Otabek Rahimovdan pulni o'zi sanaganmi deb so'rang."],
      },
    },
    mockReplies: {
      plaintiff: [
        "Hurmatli sud! Tilxat, bank ko'chirmasi va guvoh ko'rsatmasi bir-birini to'liq tasdiqlaydi: 25 million so'm 15-mart kuni berilgan va qaytarilmagan.",
        "Javobgar Telegramda qarzini tan olgan. Endi imzoga e'tiroz bildirish — bu majburiyatdan qochishga urinish, xolos.",
        "5 million qaytarilgani haqida birorta yozma dalil yo'q. Asosiy qarz va foizlarni to'liq undirishni so'raymiz.",
      ],
      defendant: [
        "Hurmatli sud! Tilxatdagi imzo mijozimga tegishli emas. Biz xatshunoslik ekspertizasini tayinlashni so'raymiz!",
        "Guvoh Otabek Rahimov da'vogarning yaqin tanishi va pulni o'zi sanamagan. Uning ko'rsatmasi summani tasdiqlay olmaydi.",
        "Oktabr oyida 5 million so'm qaytarilgan — buni guvoh tasdiqladi. Hech bo'lmaganda shu summa da'vodan chiqarilishi kerak.",
      ],
    },
  },

  /* ================================================================== */
  /*  2-ISH — qulflangan (1-ishni yutgandan keyin ochiladi)               */
  /* ================================================================== */
  {
    id: "ijara",
    number: "2-1187/2026",
    title: "Qaytarilmagan garov puli",
    category: "Ijara munosabatlari",
    difficulty: "O'rta",
    summary:
      "Talaba kvartirani bir yilga ijaraga olgan. Shartnoma tugagach, uy egasi 3 000 000 so'm garov pulini \"ta'mirlash xarajatlari\" deb qaytarmagan.",
    facts: [
      "Yozma ijara shartnomasi tuzilgan, garov summasi — 3 000 000 so'm.",
      "Kirishda va chiqishda uyning holati fotosuratga olingan.",
      "Uy egasi ta'mir uchun hech qanday chek yoki smeta ko'rsatmagan.",
      "Shartnomada \"odatiy eskirish ijarachi hisobiga emas\" degan band bor.",
    ],
    evidence: [
      { id: "shartnoma", title: "Ijara shartnomasi", detail: "Garov 3 000 000 so'm, odatiy eskirish bandi bilan.", side: "both" },
      { id: "foto", title: "Kirish va chiqishdagi fotosuratlar", detail: "Sanasi qayd etilgan.", side: "plaintiff" },
      { id: "telegram", title: "Telegramdagi yozishmalar", detail: "Uy egasining \"ta'mir kerak\" degan xabarlari.", side: "defendant" },
    ],
    relevantLaw: [
      "O'zbekiston Respublikasi Fuqarolik kodeksi — mulk ijarasi va turar joy ijarasi qoidalari",
      "Fuqarolik kodeksi — majburiyatlarni bajarish va zararni isbotlash qoidalari",
    ],
    plaintiff: {
      name: "Ijarachi talaba",
      claim: "Garov pulini to'liq qaytarish va kechiktirilgan kunlar uchun foiz undirish.",
    },
    defendant: {
      name: "Uy egasi",
      position: "Ijarachi mebel va devorlarga zarar yetkazgan, garov ta'mirga sarflangan.",
    },
    judgeOpening:
      "Sud majlisi ochiq. Ijarachi va uy egasi o'rtasidagi garov pulini qaytarish to'g'risidagi nizo ko'rib chiqiladi.",
    mockReplies: {
      plaintiff: [
        "Hurmatli sud! Kirish va chiqishdagi sanali fotosuratlar uyning holati o'zgarmaganini ko'rsatadi. Uy egasi ta'mir uchun bironta chek ko'rsatmagan!",
        "Shartnomada aniq yozilgan: odatiy eskirish ijarachi hisobiga emas. Zararni isbotlash uy egasining zimmasida, u buni qila olmadi.",
        "Garov — bu kafolat, jarima emas. Zarar isbotlanmagan ekan, 3 million so'm to'liq qaytarilishi kerak.",
      ],
      defendant: [
        "Hurmatli sud! Fotosuratlar hech narsani isbotlamaydi — devordagi dog'lar va singan shkaf eshigi suratda ko'rinmaydigan burchakda. Ta'mir xarajati haqiqiy!",
        "Da'vogar shartnomani muddatidan oldin bekor qilishni so'ragan. Bu uy egasiga qo'shimcha zarar keltirdi, garov aynan shu uchun mavjud.",
        "Odatiy eskirish bilan buzilish o'rtasida farq bor. Singan eshik — eskirish emas, bu ehtiyotsizlik!",
      ],
    },
  },

  /* ================================================================== */
  /*  3-ISH — qulflangan                                                   */
  /* ================================================================== */
  {
    id: "mehnat",
    number: "2-1312/2026",
    title: "Noqonuniy ishdan bo'shatish",
    category: "Mehnat huquqi",
    difficulty: "Qiyin",
    summary:
      "Xodim ogohlantirishsiz va asossiz ishdan bo'shatilgan. Kompaniya \"intizomni qo'pol buzish\"ni sabab qilib ko'rsatmoqda.",
    facts: [
      "Xodim kompaniyada 2 yil ishlagan, ilgari intizomiy jazo olmagan.",
      "Bo'shatish buyrug'ida aniq qoidabuzarlik ko'rsatilmagan.",
      "Xodimdan yozma tushuntirish xati olinmagan.",
      "Bo'shatishdan bir hafta oldin xodim ish haqi kechikayotgani haqida shikoyat yozgan.",
    ],
    evidence: [
      { id: "buyruq", title: "Mehnat shartnomasi va bo'shatish buyrug'i", detail: "Buyruqda aniq qoidabuzarlik ko'rsatilmagan.", side: "both" },
      { id: "shikoyat", title: "Ish haqi bo'yicha shikoyat xati", detail: "Bo'shatishdan bir hafta oldin yozilgan.", side: "plaintiff" },
      { id: "turniket", title: "Elektron kirish tizimi hisoboti", detail: "Uch marta kechikish qayd etilgan.", side: "defendant" },
    ],
    relevantLaw: [
      "O'zbekiston Respublikasi Mehnat kodeksi — mehnat shartnomasini bekor qilish asoslari va tartibi",
      "Mehnat kodeksi — intizomiy jazo qo'llash tartibi",
    ],
    plaintiff: {
      name: "Bo'shatilgan xodim",
      claim: "Ishga tiklash va majburiy progul davri uchun ish haqini undirish.",
    },
    defendant: {
      name: "\"Delta Logistik\" AJ",
      position: "Xodim ish vaqtida bir necha marta yo'q bo'lgan, bo'shatish qonuniy.",
    },
    judgeOpening:
      "Sud majlisi ochiq deb e'lon qilinadi. Xodimni ishga tiklash to'g'risidagi da'vo ko'rib chiqiladi.",
    mockReplies: {
      plaintiff: [
        "Hurmatli sud! Mijozim ikki yil benuqson ishlagan. Bo'shatish buyrug'ida birorta aniq qoidabuzarlik ko'rsatilmagan va tushuntirish xati olinmagan!",
        "Shikoyat xatidan bir hafta o'tib bo'shatish — bu tasodif emas, bu ta'qib. Intizomiy jazo tartibi qo'pol buzilgan.",
        "Tartib buzilgan ekan, bo'shatish qonunga xilof. Xodimni ishga tiklash va majburiy progul uchun haq to'lashni so'raymiz.",
      ],
      defendant: [
        "Hurmatli sud! Kompaniyaning elektron kirish tizimi xodimning uch marta sababsiz kechikkanini qayd etgan. Bu intizomni qo'pol buzishdir!",
        "Shikoyat xati va bo'shatish o'rtasida hech qanday bog'liqlik yo'q. Bu shunchaki tasodif, da'vogar buni isbotlay olmaydi.",
        "Tushuntirish xati so'ralgan, ammo xodimning o'zi yozishdan bosh tortgan. Kompaniya tartibni buzmagan.",
      ],
    },
  },
];

export const getCase = (id: string | null): CourtCase | undefined => CASES.find((c) => c.id === id);

/** Tashqi ilovadan kelgan ishni ro'yxatga qo'shish (LexCourt integratsiyasi). */
export function registerCase(c: CourtCase): void {
  if (!CASES.some((x) => x.id === c.id)) CASES.push(c);
}
export const getWitness = (c: CourtCase | undefined, id: string | null) => c?.witnesses?.find((w) => w.id === id);
