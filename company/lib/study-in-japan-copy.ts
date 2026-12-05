import type { StudyInJapanLocale } from "./study-in-japan-routing";

type StudyInJapanCopy = {
  title: string;
  description: string;
  consult: string;
  preparationTitle: string;
  topics: readonly { title: string; description: string }[];
  consultDescription: string;
  fields: readonly string[];
  email: string;
  facebook: string;
  guide: string;
};

export const STUDY_IN_JAPAN_COPY: Record<StudyInJapanLocale, StudyInJapanCopy> = {
  ko: {
    title: "미얀마 학생 일본 유학 모집",
    description: "미얀마에서 일본 유학을 준비하는 학생을 모집합니다. 오사카 지역 일본어학교를 중심으로 학교를 선택하고 입학 지원을 준비할 수 있도록 안내합니다.",
    consult: "일본 유학 상담 신청",
    preparationTitle: "상담에서 확인하는 내용",
    topics: [
      { title: "학교와 입학 시기", description: "희망 입학 시기에 지원할 수 있는 일본어학교와 과정을 알아봅니다." },
      { title: "학비와 주거비", description: "학교별 학비, 기숙사 이용 가능 여부, 초기 주거비를 확인합니다." },
      { title: "지원 자격과 서류", description: "최종 학력과 일본어 수준을 바탕으로 학교의 지원 조건과 필요한 서류를 확인합니다." },
    ],
    consultDescription: "아래 내용을 이메일이나 공식 Facebook 페이지로 알려주세요. 지원 가능한 학교와 다음 준비 단계를 안내합니다.",
    fields: ["이름", "거주 도시", "최종 학력", "일본어 수준", "희망 입학 시기"],
    email: "이메일로 상담 신청",
    facebook: "Facebook에서 문의",
    guide: "JASSO 일본 유학 공식 안내 (미얀마어 PDF)",
  },
  en: {
    title: "Study in Japan for students from Myanmar",
    description: "We welcome inquiries from students in Myanmar who want to study in Japan. We help you explore Japanese language schools, mainly in Osaka, and prepare to apply.",
    consult: "Ask about studying in Japan",
    preparationTitle: "What we can help you check",
    topics: [
      { title: "Schools and intake dates", description: "Explore Japanese language schools and programs that may have an intake when you want to start." },
      { title: "Tuition and housing", description: "Check school fees, dormitory availability and upfront housing costs." },
      { title: "Entry requirements and documents", description: "Check school requirements and supporting documents based on your education and Japanese level." },
    ],
    consultDescription: "Share the details below by email or through our official Facebook page. We’ll help you identify schools you may be able to apply to and what to prepare next.",
    fields: ["Name", "City of residence", "Highest level of education", "Japanese level", "Preferred intake"],
    email: "Inquire by email",
    facebook: "Inquire on Facebook",
    guide: "Official JASSO guide to studying in Japan (Burmese PDF)",
  },
  ja: {
    title: "ミャンマーから日本への留学生募集",
    description: "ミャンマーから日本への留学を希望する学生を募集しています。大阪の日本語学校を中心に、学校選びから出願準備までご案内します。",
    consult: "日本留学について相談する",
    preparationTitle: "ご相談で確認できること",
    topics: [
      { title: "学校と入学時期", description: "希望の入学時期に出願できる日本語学校やコースを確認します。" },
      { title: "学費と住居費", description: "学校ごとの学費、寮の空き状況、入居時にかかる費用を確認します。" },
      { title: "出願資格と必要書類", description: "最終学歴や日本語力に応じて、学校の出願資格と必要書類を確認します。" },
    ],
    consultDescription: "以下の内容をメールまたは公式Facebookページでお知らせください。出願を検討できる学校と、次に準備することをご案内します。",
    fields: ["氏名", "お住まいの都市", "最終学歴", "日本語レベル", "希望する入学時期"],
    email: "メールで相談する",
    facebook: "Facebookで問い合わせる",
    guide: "JASSOの日本留学公式ガイド（ミャンマー語PDF）",
  },
  ne: {
    title: "म्यानमारका विद्यार्थीका लागि जापानमा अध्ययन",
    description: "जापानमा अध्ययन गर्न चाहने म्यानमारका विद्यार्थीले हामीसँग सम्पर्क गर्न सक्नुहुन्छ। हामी मुख्यतः ओसाकाका जापानी भाषा विद्यालय छान्न र आवेदन तयार गर्न मार्गदर्शन गर्छौं।",
    consult: "जापानमा अध्ययनबारे परामर्श लिनुहोस्",
    preparationTitle: "परामर्शमा बुझ्न सकिने कुरा",
    topics: [
      { title: "विद्यालय र भर्ना समय", description: "आफूले चाहेको समयमा भर्नाका लागि आवेदन दिन सकिने जापानी भाषा विद्यालय र पाठ्यक्रम बुझ्नुहोस्।" },
      { title: "शुल्क र बसोबास", description: "विद्यालयको शुल्क, छात्रावासको उपलब्धता र सुरुमा लाग्ने बसोबास खर्च बुझ्नुहोस्।" },
      { title: "योग्यता र कागजात", description: "आफ्नो शैक्षिक योग्यता र जापानी भाषाको स्तरअनुसार विद्यालयका सर्त र आवश्यक कागजात बुझ्नुहोस्।" },
    ],
    consultDescription: "तलका विवरण इमेल वा हाम्रो आधिकारिक Facebook पेजमार्फत पठाउनुहोस्। हामी आवेदन दिन सकिने विद्यालय र अब के तयारी गर्ने भन्नेबारे जानकारी दिन्छौं।",
    fields: ["नाम", "बसोबास गर्ने सहर", "उच्चतम शैक्षिक योग्यता", "जापानी भाषाको स्तर", "चाहेको भर्ना समय"],
    email: "इमेलबाट सोध्नुहोस्",
    facebook: "Facebook मा सोध्नुहोस्",
    guide: "जापानमा अध्ययनबारे JASSO को आधिकारिक गाइड (बर्मी भाषाको PDF)",
  },
  vi: {
    title: "Tuyển sinh du học Nhật Bản dành cho học sinh Myanmar",
    description: "Chúng tôi tiếp nhận tư vấn cho học sinh Myanmar muốn du học Nhật Bản. Chúng tôi hướng dẫn chọn trường Nhật ngữ, chủ yếu tại Osaka, và chuẩn bị hồ sơ đăng ký.",
    consult: "Đăng ký tư vấn du học Nhật Bản",
    preparationTitle: "Nội dung tư vấn",
    topics: [
      { title: "Trường và kỳ nhập học", description: "Tìm hiểu các trường Nhật ngữ và khóa học có thể nộp hồ sơ vào kỳ bạn mong muốn." },
      { title: "Học phí và chỗ ở", description: "Kiểm tra học phí, tình trạng ký túc xá và chi phí ban đầu khi thuê chỗ ở." },
      { title: "Điều kiện và giấy tờ", description: "Kiểm tra điều kiện tuyển sinh và giấy tờ cần nộp dựa trên trình độ học vấn và tiếng Nhật của bạn." },
    ],
    consultDescription: "Gửi các thông tin dưới đây qua email hoặc trang Facebook chính thức. Chúng tôi sẽ hướng dẫn bạn tìm trường có thể nộp hồ sơ và những việc cần chuẩn bị tiếp theo.",
    fields: ["Họ và tên", "Thành phố đang sinh sống", "Trình độ học vấn cao nhất", "Trình độ tiếng Nhật", "Kỳ nhập học mong muốn"],
    email: "Gửi email tư vấn",
    facebook: "Hỏi qua Facebook",
    guide: "Hướng dẫn du học Nhật Bản chính thức của JASSO (PDF tiếng Myanmar)",
  },
  lo: {
    title: "ຮັບສະໝັກນັກຮຽນຈາກມຽນມາໄປຮຽນຕໍ່ທີ່ຍີ່ປຸ່ນ",
    description: "ນັກຮຽນໃນມຽນມາທີ່ຢາກໄປຮຽນຕໍ່ທີ່ຍີ່ປຸ່ນສາມາດຕິດຕໍ່ພວກເຮົາໄດ້. ພວກເຮົາແນະນຳການເລືອກໂຮງຮຽນພາສາຍີ່ປຸ່ນ ໂດຍເນັ້ນເຂດໂອຊາກາ ແລະການກະກຽມໃບສະໝັກ.",
    consult: "ຂໍຄຳປຶກສາເລື່ອງຮຽນຕໍ່ທີ່ຍີ່ປຸ່ນ",
    preparationTitle: "ຫົວຂໍ້ທີ່ສາມາດປຶກສາໄດ້",
    topics: [
      { title: "ໂຮງຮຽນ ແລະ ຮອບເຂົ້າຮຽນ", description: "ກວດເບິ່ງໂຮງຮຽນພາສາຍີ່ປຸ່ນ ແລະ ຫຼັກສູດທີ່ຮັບສະໝັກໃນຮອບທີ່ຕ້ອງການ." },
      { title: "ຄ່າຮຽນ ແລະ ທີ່ພັກ", description: "ກວດເບິ່ງຄ່າຮຽນ, ຫໍພັກທີ່ມີບ່ອນວ່າງ ແລະ ຄ່າໃຊ້ຈ່າຍຕອນເຂົ້າພັກ." },
      { title: "ເງື່ອນໄຂ ແລະ ເອກະສານ", description: "ກວດເບິ່ງເງື່ອນໄຂຂອງໂຮງຮຽນ ແລະ ເອກະສານທີ່ຕ້ອງໃຊ້ ຕາມລະດັບການສຶກສາ ແລະ ລະດັບພາສາຍີ່ປຸ່ນຂອງທ່ານ." },
    ],
    consultDescription: "ກະລຸນາສົ່ງຂໍ້ມູນຂ້າງລຸ່ມນີ້ທາງອີເມວ ຫຼື ໜ້າ Facebook ທາງການຂອງພວກເຮົາ. ພວກເຮົາຈະແນະນຳໂຮງຮຽນທີ່ອາດສະໝັກໄດ້ ແລະ ສິ່ງທີ່ຄວນກະກຽມຕໍ່ໄປ.",
    fields: ["ຊື່", "ເມືອງທີ່ອາໄສ", "ລະດັບການສຶກສາສູງສຸດ", "ລະດັບພາສາຍີ່ປຸ່ນ", "ຮອບເຂົ້າຮຽນທີ່ຕ້ອງການ"],
    email: "ສອບຖາມທາງອີເມວ",
    facebook: "ສອບຖາມທາງ Facebook",
    guide: "ຄູ່ມືທາງການຂອງ JASSO ສຳລັບການຮຽນຕໍ່ທີ່ຍີ່ປຸ່ນ (PDF ພາສາມຽນມາ)",
  },
  my: {
    title: "မြန်မာနိုင်ငံမှ ကျောင်းသားများအတွက် ဂျပန်ပညာသင် အစီအစဉ်",
    description: "ဂျပန်နိုင်ငံမှာ ပညာသင်ချင်တဲ့ မြန်မာကျောင်းသား၊ ကျောင်းသူတွေကို ဖိတ်ခေါ်ပါတယ်။ အိုဆာကာဒေသက ဂျပန်ဘာသာစကားကျောင်းတွေကို အဓိကထားပြီး ကျောင်းရွေးချယ်တာကနေ ကျောင်းလျှောက်ဖို့ ပြင်ဆင်တာအထိ လမ်းညွှန်ပေးပါတယ်။",
    consult: "ဂျပန်ပညာသင်အကြောင်း ဆွေးနွေးရန်",
    preparationTitle: "အကြံဉာဏ်ရယူနိုင်တဲ့ အကြောင်းအရာများ",
    topics: [
      { title: "ကျောင်းနဲ့ ကျောင်းဝင်ခွင့်ကာလ", description: "ကိုယ်တက်ချင်တဲ့ အချိန်မှာ လျှောက်ထားနိုင်မယ့် ဂျပန်ဘာသာစကားကျောင်းနဲ့ သင်တန်းတွေကို စစ်ဆေးပေးပါတယ်။" },
      { title: "ကျောင်းလခနဲ့ နေထိုင်စရိတ်", description: "ကျောင်းတစ်ကျောင်းချင်းစီရဲ့ ကျောင်းလခ၊ အဆောင်ရနိုင်ခြေနဲ့ စတင်နေထိုင်ချိန်မှာ ကုန်ကျမယ့် စရိတ်တွေကို စစ်ဆေးပေးပါတယ်။" },
      { title: "လျှောက်ထားရန် သတ်မှတ်ချက်နဲ့ စာရွက်စာတမ်းများ", description: "ကိုယ့်ရဲ့ ပညာအရည်အချင်းနဲ့ ဂျပန်စာအဆင့်ပေါ် မူတည်ပြီး ကျောင်းလျှောက်ဖို့ လိုအပ်တဲ့ သတ်မှတ်ချက်နဲ့ စာရွက်စာတမ်းတွေကို စစ်ဆေးပေးပါတယ်။" },
    ],
    consultDescription: "အောက်ပါ အချက်အလက်တွေကို အီးမေးလ် ဒါမှမဟုတ် ကျွန်ုပ်တို့ရဲ့ တရားဝင် Facebook စာမျက်နှာကနေ ပေးပို့ပါ။ လျှောက်ထားနိုင်မယ့် ကျောင်းတွေနဲ့ နောက်ထပ် ပြင်ဆင်ရမယ့်အရာတွေကို လမ်းညွှန်ပေးပါမယ်။",
    fields: ["အမည်", "လက်ရှိနေထိုင်တဲ့ မြို့", "အမြင့်ဆုံး ပညာအရည်အချင်း", "ဂျပန်စာအဆင့်", "ကျောင်းစတက်လိုတဲ့ အချိန်"],
    email: "အီးမေးလ်ဖြင့် မေးမြန်းရန်",
    facebook: "Facebook မှာ မေးမြန်းရန်",
    guide: "JASSO ရဲ့ ဂျပန်ပညာသင် လမ်းညွှန် (မြန်မာဘာသာ PDF)",
  },
};
