export type HskLevel = 4 | 5;

export const hskIntroAudio = {
  intro1: "audio/hsk/tinhgiangtinhluyenhsk5/de3/intro1.MP3",
  intro2: "audio/hsk/tinhgiangtinhluyenhsk5/de3/intro2.MP3",
} as const;

export type HskExplanation = {
  readonly structure: string;
  readonly example: string;
  readonly examplePinyin: string;
  readonly exampleMeaning: string;
};

export type HskQuestion = {
  readonly id: string;
  readonly test: number;
  readonly level: HskLevel;
  readonly audio: string;
  readonly prompt: string;
  readonly choices: readonly [string, string, string, string];
  readonly choicePinyin: readonly [string, string, string, string];
  readonly choiceMeaning: readonly [string, string, string, string];
  readonly answer: string;
  readonly transcript: string[];
  readonly pinyin: string[];
  readonly vietnameseMeaning: string[];
  readonly vocabs: readonly string[];
  readonly vocabsPinyin: readonly string[];
  readonly vocabsMeaning: readonly string[];
  readonly explanation?: readonly HskExplanation[];
};

export const chineseNumbers = {
  1: "一",
  2: "二",
  3: "三",
  4: "四",
  5: "五",
  6: "六",
  7: "七",
  8: "八",
  9: "九",
  10: "十",
  11: "十一",
  12: "十二",
  13: "十三",
  14: "十四",
  15: "十五",
  16: "十六",
  17: "十七",
  18: "十八",
  19: "十九",
  20: "二十",
};

/** Convert the numeric suffix in an ID such as Q01 into Chinese numerals. */
export const convertChineseNumber = (questionId: string): string => {
  const match = questionId.match(/(\d+)$/);
  const number = match ? Number(match[1]) : NaN;

  if (!Number.isInteger(number) || number < 1) {
    return questionId;
  }

  return (
    chineseNumbers[number as keyof typeof chineseNumbers] ?? String(number)
  );
};

// Intro audio is shared by every question; each question has its own audio.
export const hskQuestions: readonly HskQuestion[] = [
  {
    id: "Q01",
    test: 3,
    level: 5,
    audio: "audio/hsk/tinhgiangtinhluyenhsk5/de3/1.01.MP3",
    prompt: "1.1",
    choicePinyin: ["hěn lěngdàn", "yǒu nàixīn", "hěn gāoxìng", "bù nàifán"],
    choices: ["很冷淡", "有耐心", "很高兴", "不耐烦"],
    choiceMeaning: [
      "Rất lạnh nhạt",
      "Có kiên nhẫn",
      "Rất vui vẻ",
      "Mất kiên nhẫn",
    ],
    answer: "不耐烦",
    transcript: [
      "女:爸爸,明天我跟你一起去吧。",
      "男:去去去,小孩子凑什么热闹?",
      "问:男的是什么态度?",
    ],
    pinyin: [
      "Nǚ: Bàba, míngtiān wǒ gēn nǐ yīqǐ qù ba.",
      "Nán: Qù qù qù, xiǎo háizi còu shénme rènao?",
      "Wèn: Nán de shì shénme tàidù?",
    ],
    vietnameseMeaning: [
      "Nữ : Bố ơi, ngày mai con đi cùng bố nhé!",
      "Nam : Đi đi đi, trẻ con thì chen vào làm gì!",
      "Hỏi : Người đàn ông có thái độ như thế nào?",
    ],
    vocabs: ["耐心", "不耐烦", "凑热闹"],
    vocabsPinyin: ["nàixīn", "bù nàifán", "còu rènao"],
    vocabsMeaning: ["Kiên nhẫn", "Mất kiên nhẫn", "Góp vui; tham gia cho vui"],
    explanation: [
      {
        structure: "跟 + người + 一起 + động từ: Cùng ai làm việc gì.",
        example: "我想跟你一起学习中文。",
        examplePinyin: "Wǒ xiǎng gēn nǐ yìqǐ xuéxí Zhōngwén.",
        exampleMeaning: "Tôi muốn học tiếng Trung cùng bạn.",
      },
      {
        structure:
          "凑什么热闹？Xen vào làm gì? Tham gia làm gì cho thêm chuyện? ",
        example: "这是我们自己的事，你凑什么热闹？",
        examplePinyin: "Zhè shì wǒmen zìjǐ de shì, nǐ còu shénme rènao?",
        exampleMeaning:
          "Đây là chuyện riêng của chúng tôi, bạn xen vào làm gì?",
      },
    ],
  },
  {
    id: "Q02",
    test: 3,
    level: 5,
    audio: "audio/hsk/tinhgiangtinhluyenhsk5/de3/1.02.MP3",
    prompt: "1.2",
    choicePinyin: ["hěn jǐnzhāng", "hěn tǎnrán", "wúsuǒwèi", "hěn yànfán"],
    choices: ["很紧张", "很坦然", "无所谓", "很厌烦"],
    choiceMeaning: [
      "Rất căng thẳng, lo lắng",
      "Rất bình thản, thản nhiên",
      "Không quan tâm, không để ý",
      "Rất chán ghét, khó chịu",
    ],
    answer: "很坦然",
    transcript: [
      "女:这调查组一来,弄得人心惶惶的。",
      "男:慌什么?不过是例行检查。凭良心办事,问心无愧。",
      "问:男的是什么态度?",
    ],
    pinyin: [
      "Nǚ: Zhè diàochá zǔ yì lái, nòng de rénxīn huánghuáng de.",
      "Nán: Huāng shénme? Búguò shì lìxíng jiǎnchá. Píng liángxīn bàn shì, wènxīn wúkuì.",
      "Wèn: Nán de shì shénme tàidù?",
    ],
    vietnameseMeaning: [
      "Nữ: Đoàn điều tra vừa đến đã khiến mọi người hoang mang, lo lắng.",
      "Nam: Có gì mà phải hoảng? Chẳng qua chỉ là kiểm tra định kỳ thôi. Làm việc bằng cái tâm trong sáng thì không có gì phải hổ thẹn.",
      "Hỏi: Người đàn ông có thái độ như thế nào?",
    ],
    vocabs: ["人心惶惶", "例行检查", "凭良心", "问心无愧", "坦然"],
    vocabsPinyin: [
      "rénxīn huánghuáng",
      "lìxíng jiǎnchá",
      "píng liángxīn",
      "wènxīn wúkuì",
      "tǎnrán",
    ],
    vocabsMeaning: [
      "Lòng người hoang mang, mọi người đều lo lắng",
      "Kiểm tra định kỳ, kiểm tra thường lệ",
      "Dựa vào lương tâm, bằng cái tâm trong sáng",
      "Không hổ thẹn với lương tâm",
      "Thản nhiên, bình thản, không lo lắng",
    ],
    explanation: [
      {
        structure:
          "问心无愧: Không hổ thẹn với lương tâm; cảm thấy thanh thản vì bản thân không làm điều gì sai trái.",
        example: "只要自己努力了，就可以问心无愧。",
        examplePinyin: "Zhǐyào zìjǐ nǔlì le, jiù kěyǐ wènxīn wúkuì.",
        exampleMeaning:
          "Chỉ cần bản thân đã cố gắng thì có thể thanh thản, không phải hổ thẹn với lương tâm.",
      },
      
    ],
  },{
  id: "Q03",
  test: 3,
  level: 5,
  audio: "audio/hsk/tinhgiangtinhluyenhsk5/de3/1.03.MP3",
  prompt: "1.3",
  choices: ["我并没有喝酒", "不要多管闲事", "我也是不得已", "我只喝一点儿"],
  choicePinyin: [
    "wǒ bìng méiyǒu hējiǔ",
    "bú yào duō guǎn xiánshì",
    "wǒ yě shì bùdéyǐ",
    "wǒ zhǐ hē yìdiǎnr"
  ],
  choiceMeaning: [
    "Tôi hoàn toàn không uống rượu",
    "Đừng lo chuyện bao đồng",
    "Tôi cũng là bất đắc dĩ",
    "Tôi chỉ uống một chút"
  ],
  answer: "我也是不得已",
  transcript: [
    "女:你又喝酒了!不要命了?",
    "男:我也是身不由己呀!",
    "问:男的是什么意思?"
  ],
  pinyin: [
    "Nǚ: Nǐ yòu hējiǔ le! Bú yào mìng le?",
    "Nán: Wǒ yě shì shēn bù yóu jǐ ya!",
    "Wèn: Nán de shì shénme yìsi?"
  ],
  vietnameseMeaning: [
    "Nữ: Anh lại uống rượu rồi! Anh không muốn sống nữa à?",
    "Nam: Anh cũng là bất đắc dĩ thôi mà!",
    "Hỏi: Ý của người đàn ông là gì?"
  ],
  vocabs: ["身不由己", "不得已", "多管闲事", "不要命"],
  vocabsPinyin: [
    "shēn bù yóu jǐ",
    "bùdéyǐ",
    "duō guǎn xiánshì",
    "bú yào mìng"
  ],
  vocabsMeaning: [
    "Thân bất do kỷ, không thể tự quyết định, không thể làm theo ý mình",
    "Bất đắc dĩ, không còn cách nào khác",
    "Lo chuyện bao đồng, xen vào chuyện của người khác",
    "Không muốn sống nữa; không coi trọng tính mạng"
  ],
  explanation: [
    
  ]
},
{
  id: "Q04",
  test: 3,
  level: 5,
  audio: "audio/hsk/tinhgiangtinhluyenhsk5/de3/1.04.MP3",
  prompt: "1.4",
  choices: [
    "常挤公共汽车",
    "终于有了厨房",
    "住进了大房子",
    "汽车上人很多"
  ],
  choicePinyin: [
    "cháng jǐ gōnggòng qìchē",
    "zhōngyú yǒu le chúfáng",
    "zhù jìn le dà fángzi",
    "qìchē shàng rén hěn duō"
  ],
  choiceMeaning: [
    "Thường xuyên chen chúc trên xe buýt",
    "Cuối cùng cũng có nhà bếp",
    "Đã chuyển vào sống trong một căn nhà lớn",
    "Trên xe buýt có rất nhiều người"
  ],
  answer: "住进了大房子",
  transcript: [
    "男:大妈,这房子住得舒心吧?",
    "女:以前一家人住得挤挤巴巴的,厨房转个身都困难,现在可好了!",
    "问:从对话中可以知道大妈的什么情况?"
  ],
  pinyin: [
    "Nán: Dàmā, zhè fángzi zhù de shūxīn ba?",
    "Nǚ: Yǐqián yì jiā rén zhù de jǐjǐbābā de, chúfáng zhuǎn ge shēn dōu kùnnan, xiànzài kě hǎo le!",
    "Wèn: Cóng duìhuà zhōng kěyǐ zhīdào dàmā de shénme qíngkuàng?"
  ],
  vietnameseMeaning: [
    "Nam: Bác gái, sống trong căn nhà này thoải mái chứ ạ?",
    "Nữ: Trước đây cả gia đình sống chật chội, ngay cả việc xoay người trong bếp cũng khó khăn, bây giờ thì tốt quá rồi!",
    "Hỏi: Qua đoạn hội thoại, có thể biết được tình hình gì của bác gái?"
  ],
  vocabs: [
    "舒心",
    "挤挤巴巴",
    "转个身",
    "困难"
  ],
  vocabsPinyin: [
    "shūxīn",
    "jǐjǐbābā",
    "zhuǎn ge shēn",
    "kùnnan"
  ],
  vocabsMeaning: [
    "Thoải mái, dễ chịu, thư thái trong lòng",
    "Chật chội, chen chúc, không đủ không gian",
    "Xoay người, quay mình",
    "Khó khăn; trở ngại"
  ],
  explanation: [
    {
      structure: "……得 + tính từ: Dùng 得 để bổ sung mức độ hoặc trạng thái của hành động.",
      example: "这个房间小得连桌子都放不下。",
      examplePinyin: "Zhège fángjiān xiǎo de lián zhuōzi dōu fàng bu xià.",
      exampleMeaning: "Căn phòng này nhỏ đến mức ngay cả bàn cũng không đặt vừa."
    }
  ]
},{
  id: "Q05",
  test: 3,
  level: 5,
  audio: "audio/hsk/tinhgiangtinhluyenhsk5/de3/1.05.MP3",
  prompt: "1.5",
  choices: [
    "恶习难改",
    "需要朋友",
    "需要帮助",
    "富有爱心"
  ],
  choicePinyin: [
    "è xí nán gǎi",
    "xūyào péngyou",
    "xūyào bāngzhù",
    "fùyǒu àixīn"
  ],
  choiceMeaning: [
    "Thói quen xấu khó sửa đổi",
    "Cần bạn bè",
    "Cần sự giúp đỡ",
    "Giàu lòng yêu thương"
  ],
  answer: "恶习难改",
  transcript: [
    "女:李波刚从戒毒所出来才几天呀,又被他那些朋友叫去了。",
    "男:哼,江山易改,本性难移。早晚还得进去!",
    "问:男的觉得李波怎么样?"
  ],
  pinyin: [
    "Nǚ: Lǐ Bō gāng cóng jièdúsuǒ chūlái cái jǐ tiān ya, yòu bèi tā nàxiē péngyou jiào qù le.",
    "Nán: Hng, jiāngshān yì gǎi, běnxìng nán yí. Zǎowǎn hái děi jìnqù!",
    "Wèn: Nán de juéde Lǐ Bō zěnmeyàng?"
  ],
  vietnameseMeaning: [
    "Nữ: Lý Ba vừa mới ra khỏi trung tâm cai nghiện được vài ngày thôi mà đã lại bị đám bạn kia gọi đi rồi.",
    "Nam: Hừ, giang sơn dễ đổi, bản tính khó dời. Sớm muộn gì cũng lại phải vào đó thôi!",
    "Hỏi: Người đàn ông cảm thấy Lý Ba là người như thế nào?"
  ],
  vocabs: [
    "戒毒所",
    "江山易改，本性难移",
    "恶习",
    "早晚"
  ],
  vocabsPinyin: [
    "jièdúsuǒ",
    "jiāngshān yì gǎi, běnxìng nán yí",
    "èxí",
    "zǎowǎn"
  ],
  vocabsMeaning: [
    "Trung tâm cai nghiện ma túy",
    "Giang sơn dễ đổi, bản tính khó dời",
    "Thói quen xấu, tật xấu khó bỏ",
    "Sớm muộn gì, trước sau gì"
  ],
  explanation: [
    {
      structure: "刚……就……: Vừa mới…… đã……, diễn tả hai sự việc xảy ra liên tiếp trong thời gian rất ngắn.",
      example: "他刚回家就接到了公司的电话。",
      examplePinyin: "Tā gāng huí jiā jiù jiēdào le gōngsī de diànhuà.",
      exampleMeaning: "Anh ấy vừa về đến nhà đã nhận được điện thoại của công ty."
    }
  ]
},{
  id: "Q06",
  test: 3,
  level: 5,
  audio: "audio/hsk/tinhgiangtinhluyenhsk5/de3/1.06.MP3",
  prompt: "1.6",
  choices: [
    "公司管理者",
    "出租车司机",
    "办公室白领",
    "跑步运动员"
  ],
  choicePinyin: [
    "gōngsī guǎnlǐzhě",
    "chūzūchē sījī",
    "bàngōngshì báilǐng",
    "pǎobù yùndòngyuán"
  ],
  choiceMeaning: [
    "Người quản lý công ty",
    "Tài xế taxi",
    "Nhân viên văn phòng",
    "Vận động viên chạy bộ"
  ],
  answer: "出租车司机",
  transcript: [
    "女:哥,你知道哪里有老北京的鞋店吗?",
    "男:整天走街串巷的,我哪儿不知道呀?",
    "问:男的可能是干什么的?"
  ],
  pinyin: [
    "Nǚ: Gē, nǐ zhīdào nǎli yǒu Lǎo Běijīng de xiédiàn ma?",
    "Nán: Zhěngtiān zǒu jiē chuàn xiàng de, wǒ nǎr bù zhīdào ya?",
    "Wèn: Nán de kěnéng shì gàn shénme de?"
  ],
  vietnameseMeaning: [
    "Nữ: Anh ơi, anh có biết cửa hàng giày kiểu Bắc Kinh xưa ở đâu không?",
    "Nam: Ngày nào tôi cũng đi khắp các con phố, ngõ ngách, có chỗ nào mà tôi không biết chứ?",
    "Hỏi: Người đàn ông có thể làm nghề gì?"
  ],
  vocabs: [
    "老北京",
    "鞋店",
    "整天",
    "走街串巷"
  ],
  vocabsPinyin: [
    "Lǎo Běijīng",
    "xiédiàn",
    "zhěngtiān",
    "zǒu jiē chuàn xiàng"
  ],
  vocabsMeaning: [
    "Bắc Kinh xưa; phong cách truyền thống của Bắc Kinh",
    "Cửa hàng giày dép",
    "Suốt ngày, cả ngày",
    "Đi khắp các phố lớn ngõ nhỏ"
  ],
  explanation: [
    {
      structure: "哪儿……不……呀？: Cách hỏi tu từ, mang nghĩa khẳng định mạnh: Có chỗ nào mà không… chứ?",
      example: "这里的事情，我哪儿不知道呀？",
      examplePinyin: "Zhèlǐ de shìqing, wǒ nǎr bù zhīdào ya?",
      exampleMeaning: "Chuyện ở đây có gì mà tôi không biết chứ?"
    }
  ]
},{
  id: "Q07",
  test: 3,
  level: 5,
  audio: "audio/hsk/tinhgiangtinhluyenhsk5/de3/1.07.MP3",
  prompt: "1.7",
  choices: [
    "电脑水平高",
    "学习很辛苦",
    "不喜欢学习",
    "爱熬夜看书"
  ],
  choicePinyin: [
    "diànnǎo shuǐpíng gāo",
    "xuéxí hěn xīnkǔ",
    "bù xǐhuan xuéxí",
    "ài áoyè kànshū"
  ],
  choiceMeaning: [
    "Trình độ sử dụng máy tính cao",
    "Học tập rất vất vả",
    "Không thích học tập",
    "Thích thức khuya đọc sách"
  ],
  answer: "不喜欢学习",
  transcript: [
    "男:小涛呀,别总盯着电脑,对眼睛不好。",
    "女:他呀,一看书就犯困,玩儿起游戏来比谁都来精神。",
    "问:女的觉得小涛怎么样?"
  ],
  pinyin: [
    "Nán: Xiǎo Tāo ya, bié zǒng dīngzhe diànnǎo, duì yǎnjing bù hǎo.",
    "Nǚ: Tā ya, yí kàn shū jiù fànkùn, wánr qǐ yóuxì lái bǐ shéi dōu lái jīngshen.",
    "Wèn: Nǚ de juéde Xiǎo Tāo zěnmeyàng?"
  ],
  vietnameseMeaning: [
    "Nam: Tiểu Đào à, đừng cứ nhìn chằm chằm vào máy tính mãi, không tốt cho mắt đâu.",
    "Nữ: Cậu ấy ấy à, cứ hễ đọc sách là buồn ngủ, nhưng hễ chơi game thì lại tỉnh táo, hăng hái hơn bất cứ ai.",
    "Hỏi: Người phụ nữ cảm thấy Tiểu Đào là người như thế nào?"
  ],
  vocabs: [
    "盯着",
    "犯困",
    "来精神",
    "总"
  ],
  vocabsPinyin: [
    "dīngzhe",
    "fànkùn",
    "lái jīngshen",
    "zǒng"
  ],
  vocabsMeaning: [
    "Nhìn chằm chằm, chăm chú nhìn",
    "Buồn ngủ, cảm thấy buồn ngủ",
    "Trở nên tỉnh táo, phấn chấn, hăng hái",
    "Cứ, luôn luôn, thường xuyên"
  ],
  explanation: [
    {
      structure: "一……就……: Hễ vừa…… thì……, diễn tả hai hành động hoặc sự việc xảy ra liên tiếp.",
      example: "他一听音乐就想跳舞。",
      examplePinyin: "Tā yì tīng yīnyuè jiù xiǎng tiàowǔ.",
      exampleMeaning: "Cứ hễ nghe nhạc là anh ấy lại muốn nhảy."
    }
  ]
},{
  id: "Q08",
  test: 3,
  level: 5,
  audio: "audio/hsk/tinhgiangtinhluyenhsk5/de3/1.08.MP3",
  prompt: "1.8",
  choices: [
    "头脑糊涂",
    "生活寂寞",
    "独自生活",
    "工作忙碌"
  ],
  choicePinyin: [
    "tóunǎo hútu",
    "shēnghuó jìmò",
    "dúzì shēnghuó",
    "gōngzuò mánglù"
  ],
  choiceMeaning: [
    "Đầu óc hồ đồ/lơ mơ, không tỉnh táo",
    "Cuộc sống cô đơn, buồn tẻ",
    "Sống một mình",
    "Công việc bận rộn"
  ],
  answer: "生活寂寞",
  transcript: [
    "女: 老钱啊,坐着发什么呆呢?",
    "男: 你说,忙的时候盼着能闲下来好好儿歇歇,可这真闲下来 了,心里倒空落落的。",
    "问: 下列哪项符合老钱现在的情况?"
  ],
  pinyin: [
    "Nǚ: Lǎo Qián a, zuòzhe fā shénme dāi ne?",
    "Nán: Nǐ shuō, máng de shíhou pànzhe néng xián xiàlái hǎohāor xiēxie, kě zhè zhēn xián xiàlái le, xīnli dào kōngluòluò de.",
    "Wèn: Xiàliè nǎ xiàng fúhé Lǎo Qián xiànzài de qíngkuàng?"
  ],
  vietnameseMeaning: [
    "Nữ: Ông Tiền à, ông ngồi thẫn thờ làm gì thế?",
    "Nam: Bà nói xem, lúc bận rộn thì mong có thể rảnh rỗi để nghỉ ngơi thật thoải mái. Nhưng đến khi thực sự rảnh rồi, trong lòng lại cảm thấy trống trải.",
    "Hỏi: Phương án nào sau đây phù hợp với tình trạng hiện tại của ông Tiền?"
  ],
  vocabs: [
    "发呆",
    "盼着",
    "歇歇",
    "空落落"
  ],
  vocabsPinyin: [
    "fādāi",
    "pànzhe",
    "xiēxie",
    "kōngluòluò"
  ],
  vocabsMeaning: [
    "Ngẩn người, thẫn thờ (động từ li hợp)",
    "Mong ngóng, trông mong",
    "Nghỉ ngơi một lát",
    "Trống trải, hụt hẫng trong lòng"
  ],
  explanation: [
    {
      structure: "盼着 + động từ / cụm động từ: mong ngóng, hy vọng điều gì đó sẽ xảy ra.",
      example: "我一直盼着能有机会去中国学习。",
      examplePinyin: "Wǒ yìzhí pànzhe néng yǒu jīhuì qù Zhōngguó xuéxí.",
      exampleMeaning: "Tôi luôn mong có cơ hội đến Trung Quốc học tập."
    }
  ]
},
{
  id: "Q09",
  test: 3,
  level: 5,
  audio: "audio/hsk/tinhgiangtinhluyenhsk5/de3/1.09.MP3",
  prompt: "1.9",
  choices: [
    "邻居",
    "医患",
    "同事",
    "夫妻"
  ],
  choicePinyin: [
    "línjū",
    "yīhuàn",
    "tóngshì",
    "fūqī"
  ],
  choiceMeaning: [
    "Hàng xóm",
    "Bác sĩ và bệnh nhân",
    "Đồng nghiệp",
    "Vợ chồng"
  ],
  answer: "邻居",
  transcript: [
    "男: 您好,我叫周浩,就住您对门,是个医生,以后有个小病小痛的尽管找我。",
    "女: 少不了麻烦你。叫我老冯吧,今年刚退下来,有什么事儿就说一声。",
    "问: 他们最可能是什么关系?"
  ],
  pinyin: [
    "Nán: Nín hǎo, wǒ jiào Zhōu Hào, jiù zhù nín duìmén, shì ge yīshēng, yǐhòu yǒu ge xiǎobìng xiǎotòng de jǐnguǎn zhǎo wǒ.",
    "Nǚ: Shǎo bù liǎo máfan nǐ. Jiào wǒ Lǎo Féng ba, jīnnián gāng tuì xiàlái, yǒu shénme shìr jiù shuō yì shēng.",
    "Wèn: Tāmen zuì kěnéng shì shénme guānxì?"
  ],
  vietnameseMeaning: [
    "Nam: Xin chào, tôi tên là Chu Hạo, nhà tôi ở ngay đối diện nhà ông/bà. Tôi là bác sĩ, sau này nếu có bệnh vặt hay đau ốm gì thì cứ tìm tôi nhé.",
    "Nữ: Vậy thì sau này chắc phải làm phiền cậu nhiều rồi. Cứ gọi tôi là ông/bà Phùng nhé. Năm nay tôi vừa nghỉ hưu, có việc gì thì cứ nói một tiếng.",
    "Hỏi: Họ có khả năng có mối quan hệ gì nhất?"
  ],
  vocabs: [
    "对门",
    "小病小痛",
    "少不了",
    "退下来"
  ],
  vocabsPinyin: [
    "duìmén",
    "xiǎobìng xiǎotòng",
    "shǎo bù liǎo",
    "tuì xiàlái"
  ],
  vocabsMeaning: [
    "Nhà đối diện, đối diện cửa nhà",
    "Bệnh vặt, đau ốm nhẹ",
    "Không tránh khỏi, chắc chắn sẽ cần",
    "Nghỉ hưu, rời khỏi vị trí công tác"
  ],
  explanation: [
    {
      structure: "有什么……就……: Có bất cứ điều gì… thì cứ…",
      example: "有什么困难就告诉我。",
      examplePinyin: "Yǒu shénme kùnnan jiù gàosu wǒ.",
      exampleMeaning: "Có khó khăn gì thì cứ nói với tôi."
    }
  ]
},{
  id: "Q10",
  test: 3,
  level: 5,
  audio: "audio/hsk/tinhgiangtinhluyenhsk5/de3/1.10.MP3",
  prompt: "1.10",
  choices: [
    "解决邻居间的矛盾",
    "女的应该交物业费",
    "收费就该清理垃圾",
    "小区内未设垃圾桶"
  ],
  choicePinyin: [
    "jiějué línjū jiān de máodùn",
    "nǚ de yīnggāi jiāo wùyèfèi",
    "shōufèi jiù gāi qīnglǐ lājī",
    "xiǎoqū nèi wèi shè lājītǒng"
  ],
  choiceMeaning: [
    "Giải quyết mâu thuẫn giữa hàng xóm với nhau",
    "Người phụ nữ nên đóng phí quản lý khu dân cư",
    "Đã thu phí thì phải dọn dẹp rác",
    "Trong khu dân cư chưa lắp đặt thùng rác"
  ],
  answer: "收费就该清理垃圾",
  transcript: [
    "女: 你怎么能把垃圾放在门口呢?这大夏天的,谁受得了呀!",
    "男: 那不是我的问题了。我交物业费了,你找物业去吧!",
    "问: 男的为什么让女的找物业?"
  ],
  pinyin: [
    "Nǚ: Nǐ zěnme néng bǎ lājī fàng zài ménkǒu ne? Zhè dà xiàtiān de, shéi shòu de liǎo ya!",
    "Nán: Nà bú shì wǒ de wèntí le. Wǒ jiāo wùyèfèi le, nǐ zhǎo wùyè qù ba!",
    "Wèn: Nán de wèishénme ràng nǚ de zhǎo wùyè?"
  ],
  vietnameseMeaning: [
    "Nữ: Sao anh có thể để rác trước cửa nhà như vậy chứ? Trời mùa hè nóng nực thế này, ai mà chịu nổi!",
    "Nam: Đó không còn là vấn đề của tôi nữa. Tôi đã đóng phí quản lý rồi, cô đi tìm ban quản lý đi!",
    "Hỏi: Tại sao người đàn ông lại bảo người phụ nữ tìm ban quản lý?"
  ],
  vocabs: [
    "物业费",
    "受得了",
    "清理",
    "矛盾"
  ],
  vocabsPinyin: [
    "wùyèfèi",
    "shòu de liǎo",
    "qīnglǐ",
    "máodùn"
  ],
  vocabsMeaning: [
    "Phí quản lý khu dân cư, phí dịch vụ bất động sản",
    "Chịu đựng được",
    "Dọn dẹp, làm sạch",
    "Mâu thuẫn, xung đột"
  ],
  explanation: [
    {
      structure: "怎么能……呢？: Sao có thể… được chứ? Dùng để thể hiện sự trách móc hoặc không hài lòng.",
      example: "你怎么能随便拿别人的东西呢？",
      examplePinyin: "Nǐ zěnme néng suíbiàn ná biérén de dōngxi ne?",
      exampleMeaning: "Sao bạn có thể tùy tiện lấy đồ của người khác như vậy chứ?"
    }
  ]
},{
  id: "Q11",
  test: 3,
  level: 5,
  audio: "audio/hsk/tinhgiangtinhluyenhsk5/de3/1.11.MP3",
  prompt: "1.11",
  choices: [
    "喝酒后易导致疾病",
    "酒精依赖是一种病",
    "醉酒的样子很可怕",
    "酒能治疗身体疾病"
  ],
  choicePinyin: [
    "hējiǔ hòu yì dǎozhì jíbìng",
    "jiǔjīng yīlài shì yì zhǒng bìng",
    "zuìjiǔ de yàngzi hěn kěpà",
    "jiǔ néng zhìliáo shēntǐ jíbìng"
  ],
  choiceMeaning: [
    "Sau khi uống rượu dễ dẫn đến bệnh tật",
    "Phụ thuộc vào rượu là một loại bệnh",
    "Dáng vẻ khi say rượu rất đáng sợ",
    "Rượu có thể chữa bệnh cho cơ thể"
  ],
  answer: "酒精依赖是一种病",
  transcript: [
    "女: 你说我爸,岁数越来越大,可酒却越喝越凶,量也越来越大,怪吓人的。",
    "男: 你爸这是形成酒精依赖了,是一种病了。",
    "问: 男的是什么意思?"
  ],
  pinyin: [
    "Nǚ: Nǐ shuō wǒ bà, suìshu yueláiyuè dà, kě jiǔ què yuè hē yuè xiōng, liàng yě yuèláiyuè dà, guài xiàrén de.",
    "Nán: Nǐ bà zhè shì xíngchéng jiǔjīng yīlài le, shì yì zhǒng bìng le.",
    "Wèn: Nán de shì shénme yìsi?"
  ],
  vietnameseMeaning: [
    "Nữ: Anh xem, bố em tuổi ngày càng cao, vậy mà lại càng uống rượu dữ dội hơn, lượng rượu cũng ngày càng tăng, thật đáng lo ngại.",
    "Nam: Bố em đã hình thành sự lệ thuộc vào rượu rồi, đây là một loại bệnh.",
    "Hỏi: Ý của người đàn ông là gì?"
  ],
  vocabs: [
    "岁数",
    "越……越……",
    "形成",
    "酒精依赖"
  ],
  vocabsPinyin: [
    "suìshu",
    "yuè...yuè...",
    "xíngchéng",
    "jiǔjīng yīlài"
  ],
  vocabsMeaning: [
    "Tuổi tác",
    "Càng… càng…",
    "Hình thành, tạo thành",
    "Sự lệ thuộc vào rượu"
  ],
  explanation: [
    {
      structure: "越 + động từ / tính từ + 越 + động từ / tính từ: Càng… thì càng…",
      example: "他越忙，越需要合理安排时间。",
      examplePinyin: "Tā yuè máng, yuè xūyào hélǐ ānpái shíjiān.",
      exampleMeaning: "Anh ấy càng bận thì càng cần sắp xếp thời gian hợp lý."
    }
  ]
},
{
  id: "Q12",
  test: 3,
  level: 5,
  audio: "audio/hsk/tinhgiangtinhluyenhsk5/de3/1.12.MP3",
  prompt: "1.12",
  choices: [
    "人不能过于自私",
    "被人议论免不了",
    "家人感受最重要",
    "别在意别人感受"
  ],
  choicePinyin: [
    "rén bù néng guòyú zìsī",
    "bèi rén yìlùn miǎnbuliǎo",
    "jiārén gǎnshòu zuì zhòngyào",
    "bié zàiyì biérén gǎnshòu"
  ],
  choiceMeaning: [
    "Con người không nên quá ích kỷ",
    "Bị người khác bàn tán là điều khó tránh khỏi",
    "Cảm nhận của gia đình là quan trọng nhất",
    "Đừng quan tâm đến cảm nhận của người khác"
  ],
  answer: "人不能过于自私",
  transcript: [
    "男: 我自己的事轮不上别人说三道四!",
    "女: 人不能光为自己想,总得顾及一下家人的感受吧。",
    "问: 女的是什么意思?"
  ],
  pinyin: [
    "Nán: Wǒ zìjǐ de shì lún bu shàng biérén shuōsāndàosì!",
    "Nǚ: Rén bù néng guāng wèi zìjǐ xiǎng, zǒng děi gùjí yíxià jiārén de gǎnshòu ba.",
    "Wèn: Nǚ de shì shénme yìsi?"
  ],
  vietnameseMeaning: [
    "Nam: Chuyện của riêng tôi, không đến lượt người khác指手画脚, bàn ra tán vào!",
    "Nữ: Con người không thể chỉ nghĩ cho bản thân, dù sao cũng phải quan tâm đến cảm nhận của người nhà chứ.",
    "Hỏi: Ý của người phụ nữ là gì?"
  ],
  vocabs: [
    "说三道四",
    "轮不上",
    "顾及",
    "自私"
  ],
  vocabsPinyin: [
    "shuōsāndàosì",
    "lún bu shàng",
    "gùjí",
    "zìsī"
  ],
  vocabsMeaning: [
    "Bàn tán, chỉ trích chuyện của người khác",
    "Không đến lượt, không có phần",
    "Quan tâm, cân nhắc đến",
    "Ích kỷ, chỉ nghĩ cho bản thân"
  ],
  explanation: [
    {
      structure: "不能光……，总得……: Không thể chỉ…, dù sao cũng phải…",
      example: "做事情不能光考虑自己，总得为别人着想。",
      examplePinyin: "Zuò shìqing bù néng guāng kǎolǜ zìjǐ, zǒng děi wèi biérén zhuóxiǎng.",
      exampleMeaning: "Làm việc không thể chỉ nghĩ đến bản thân, dù sao cũng phải suy nghĩ cho người khác."
    }
  ]
},{
  id: "Q13",
  test: 3,
  level: 5,
  audio: "audio/hsk/tinhgiangtinhluyenhsk5/de3/1.13.MP3",
  prompt: "1.13",
  choices: [
    "勤快而能干",
    "会讲大道理",
    "很会搞关系",
    "擅长说服人"
  ],
  choicePinyin: [
    "qínkuài ér nénggàn",
    "huì jiǎng dà dàolǐ",
    "hěn huì gǎo guānxi",
    "shàncháng shuōfú rén"
  ],
  choiceMeaning: [
    "Chăm chỉ và có năng lực",
    "Giỏi nói những đạo lý lớn lao",
    "Rất giỏi tạo dựng quan hệ",
    "Giỏi thuyết phục người khác"
  ],
  answer: "会讲大道理",
  transcript: [
    "男: 研究所新来的小鲁怎么样?",
    "女: 说起话来倒是一套一套的,不知道做事怎么样。",
    "问: 女的认为小鲁怎么样?"
  ],
  pinyin: [
    "Nán: Yánjiūsuǒ xīn lái de Xiǎo Lǔ zěnmeyàng?",
    "Nǚ: Shuō qǐ huà lái dào shì yí tào yí tào de, bù zhīdào zuò shì zěnmeyàng.",
    "Wèn: Nǚ de rènwéi Xiǎo Lǔ zěnmeyàng?"
  ],
  vietnameseMeaning: [
    "Nam: Tiểu Lỗ mới đến viện nghiên cứu làm việc thế nào?",
    "Nữ: Nói chuyện thì đúng là rất trôi chảy, nói đâu ra đấy, nhưng không biết làm việc thì thế nào.",
    "Hỏi: Người phụ nữ nhận xét Tiểu Lỗ như thế nào?"
  ],
  vocabs: [
    "研究所",
    "一套一套",
    "倒是",
    "大道理"
  ],
  vocabsPinyin: [
    "yánjiūsuǒ",
    "yí tào yí tào",
    "dào shì",
    "dàdàolǐ"
  ],
  vocabsMeaning: [
    "Viện nghiên cứu",
    "Nói năng rất bài bản, có vẻ rất thạo lý lẽ",
    "Quả thật, đúng là (thường mang sắc thái đối lập hoặc nhấn mạnh)",
    "Đạo lý lớn lao, những lời lẽ có vẻ sâu sắc"
  ],
  explanation: [
    {
      structure: "说起……来: Xét về…, nói đến phương diện…",
      example: "说起中文来，他说得非常流利。",
      examplePinyin: "Shuō qǐ Zhōngwén lái, tā shuō de fēicháng liúlì.",
      exampleMeaning: "Xét về tiếng Trung, anh ấy nói rất lưu loát."
    }
  ]
},{
  id: "Q14",
  test: 3,
  level: 5,
  audio: "audio/hsk/tinhgiangtinhluyenhsk5/de3/1.14.MP3",
  prompt: "1.14",
  choices: [
    "赚了一些",
    "全赔光了",
    "背上债务",
    "经营很好"
  ],
  choicePinyin: [
    "zhuàn le yìxiē",
    "quán péi guāng le",
    "bēi shàng zhàiwù",
    "jīngyíng hěn hǎo"
  ],
  choiceMeaning: [
    "Kiếm được một ít tiền",
    "Lỗ sạch, mất hết vốn",
    "Gánh khoản nợ",
    "Kinh doanh rất tốt"
  ],
  answer: "全赔光了",
  transcript: [
    "男: 刚开店就遇上了经济危机,几万块钱都打水漂了。",
    "女: 你也太背了。",
    "问: 男的做生意做得怎么样?"
  ],
  pinyin: [
    "Nán: Gāng kāi diàn jiù yù shàng le jīngjì wēijī, jǐ wàn kuài qián dōu dǎ shuǐpiāo le.",
    "Nǚ: Nǐ yě tài bèi le.",
    "Wèn: Nán de zuò shēngyi zuò de zěnmeyàng?"
  ],
  vietnameseMeaning: [
    "Nam: Vừa mới mở cửa hàng đã gặp khủng hoảng kinh tế, mấy chục nghìn tệ cũng mất trắng rồi.",
    "Nữ: Anh xui xẻo quá đi mất!",
    "Hỏi: Người đàn ông kinh doanh như thế nào?"
  ],
  vocabs: [
    "经济危机",
    "打水漂",
    "背",
    "赔光"
  ],
  vocabsPinyin: [
    "jīngjì wēijī",
    "dǎ shuǐpiāo",
    "bèi",
    "péi guāng"
  ],
  vocabsMeaning: [
    "Khủng hoảng kinh tế",
    "Mất trắng, tiền bỏ ra coi như mất",
    "Xui xẻo, gặp vận rủi (khẩu ngữ)",
    "Thua lỗ, mất sạch tiền"
  ],
  explanation: [   
  ]
},{
  id: "Q15",
  test: 3,
  level: 5,
  audio: "audio/hsk/tinhgiangtinhluyenhsk5/de3/1.15.MP3",
  prompt: "1.15",
  choices: [
    "言听计从",
    "虚情假意",
    "虚张声势",
    "身不由己"
  ],
  choicePinyin: [
    "yán tīng jì cóng",
    "xū qíng jiǎ yì",
    "xū zhāng shēng shì",
    "shēn bù yóu jǐ"
  ],
  choiceMeaning: [
    "Nghe theo và làm theo mọi lời chỉ bảo",
    "Tình cảm giả tạo, giả vờ có tình nghĩa",
    "Phô trương thanh thế, làm ra vẻ đáng sợ để dọa người khác",
    "Không thể tự làm chủ bản thân, bất đắc dĩ"
  ],
  answer: "虚张声势",
  transcript: [
    "女: 你看孩子委屈得!宝贝,别哭了,小心哭坏了身子。",
    "男: 哼,雷声大雨点小,吓唬谁呢?",
    "问: 男的觉得孩子怎么样?"
  ],
  pinyin: [
    "Nǚ: Nǐ kàn háizi wěiqu de! Bǎobèi, bié kū le, xiǎoxīn kū huài le shēnzi.",
    "Nán: Hng, léishēng dà yǔdiǎn xiǎo, xiàhu shuí ne?",
    "Wèn: Nán de juéde háizi zěnmeyàng?"
  ],
  vietnameseMeaning: [
    "Nữ: Nhìn đứa bé tủi thân chưa kìa! Con yêu, đừng khóc nữa, coi chừng khóc đến hại sức khỏe đấy.",
    "Nam: Hừ, chỉ làm ra vẻ ầm ĩ thôi chứ chẳng có gì đáng kể, định dọa ai vậy?",
    "Hỏi: Người đàn ông cho rằng đứa trẻ như thế nào?"
  ],
  vocabs: [
    "委屈",
    "雷声大雨点小",
    "吓唬",
    "虚张声势"
  ],
  vocabsPinyin: [
    "wěiqu",
    "léishēng dà yǔdiǎn xiǎo",
    "xiàhu",
    "xū zhāng shēng shì"
  ],
  vocabsMeaning: [
    "Tủi thân, ấm ức, chịu thiệt thòi",
    "Nói thì rầm rộ nhưng hành động lại chẳng đáng kể",
    "Dọa nạt, hù dọa",
    "Phô trương thanh thế, làm ra vẻ nghiêm trọng để dọa người khác"
  ],
  explanation: [
    {
      structure: "小心 + động từ / cụm động từ: Cẩn thận kẻo…, chú ý đừng để xảy ra việc gì.",
      example: "小心别把手机掉在地上。",
      examplePinyin: "Xiǎoxīn bié bǎ shǒujī diào zài dìshang.",
      exampleMeaning: "Cẩn thận kẻo làm rơi điện thoại xuống đất."
    }
  ]
},{
  id: "Q16",
  test: 3,
  level: 5,
  audio: "audio/hsk/tinhgiangtinhluyenhsk5/de3/1.16.MP3",
  prompt: "1.16",
  choices: [
    "周末加班",
    "逃避家务",
    "躲避打扰",
    "完成任务"
  ],
  choicePinyin: [
    "zhōumò jiābān",
    "táobì jiāwù",
    "duǒbì dǎrǎo",
    "wánchéng rènwu"
  ],
  choiceMeaning: [
    "Làm thêm vào cuối tuần",
    "Trốn tránh việc nhà",
    "Tránh bị làm phiền",
    "Hoàn thành nhiệm vụ"
  ],
  answer: "躲避打扰",
  transcript: [
    "女: 怎么周末也不休息?赶任务呀?",
    "男: 哪儿啊,来单位是为了图个耳根清净,顺便整理一下材料。",
    "问: 男的为什么来单位?"
  ],
  pinyin: [
    "Nǚ: Zěnme zhōumò yě bù xiūxi? Gǎn rènwu ya?",
    "Nán: Nǎr a, lái dānwèi shì wèile tú ge ěrgēn qīngjìng, shùnbiàn zhěnglǐ yíxià cáiliào.",
    "Wèn: Nán de wèishénme lái dānwèi?"
  ],
  vietnameseMeaning: [
    "Nữ: Sao cuối tuần mà anh cũng không nghỉ ngơi? Đang gấp rút hoàn thành nhiệm vụ à?",
    "Nam: Đâu có, tôi đến cơ quan là để được yên tĩnh, tránh bị làm phiền, tiện thể sắp xếp lại một số tài liệu.",
    "Hỏi: Tại sao người đàn ông đến cơ quan?"
  ],
  vocabs: [
    "赶任务",
    "单位",
    "耳根清净",
    "顺便"
  ],
  vocabsPinyin: [
    "gǎn rènwu",
    "dānwèi",
    "ěrgēn qīngjìng",
    "shùnbiàn"
  ],
  vocabsMeaning: [
    "Gấp rút hoàn thành nhiệm vụ",
    "Cơ quan, đơn vị công tác",
    "Được yên tĩnh, không bị người khác làm phiền",
    "Nhân tiện, tiện thể"
  ],
  explanation: [
    {
      structure: "为了……: Để…, nhằm mục đích…",
      example: "为了提高汉语水平，他每天坚持练习。",
      examplePinyin: "Wèile tígāo Hànyǔ shuǐpíng, tā měitiān jiānchí liànxí.",
      exampleMeaning: "Để nâng cao trình độ tiếng Trung, anh ấy kiên trì luyện tập mỗi ngày."
    }
  ]
},{
  id: "Q17",
  test: 3,
  level: 5,
  audio: "audio/hsk/tinhgiangtinhluyenhsk5/de3/1.17.MP3",
  prompt: "1.17",
  choices: [
    "顺其自然",
    "努力争取",
    "被动等待",
    "积极主动"
  ],
  choicePinyin: [
    "shùn qí zìrán",
    "nǔlì zhēngqǔ",
    "bèidòng děngdài",
    "jījí zhǔdòng"
  ],
  choiceMeaning: [
    "Thuận theo tự nhiên, để mọi việc diễn ra tự nhiên",
    "Nỗ lực giành lấy, cố gắng tranh thủ",
    "Thụ động chờ đợi",
    "Chủ động, tích cực hành động"
  ],
  answer: "顺其自然",
  transcript: [
    "女: 军子,你就这么让她走了呀?这家说散就散了?",
    "男: 妈,强扭的瓜不甜,随她去吧。",
    "问: 男的觉得应该怎么做?"
  ],
  pinyin: [
    "Nǚ: Jūnzi, nǐ jiù zhème ràng tā zǒu le ya? Zhè jiā shuō sàn jiù sàn le?",
    "Nán: Mā, qiǎng niǔ de guā bù tián, suí tā qù ba.",
    "Wèn: Nán de juéde yīnggāi zěnme zuò?"
  ],
  vietnameseMeaning: [
    "Nữ: Quân Tử, con cứ để cô ấy đi như vậy sao? Gia đình này nói tan là tan thật à?",
    "Nam: Mẹ à, dưa cưỡng ép hái xuống thì không ngọt đâu, cứ để cô ấy đi theo ý mình đi.",
    "Hỏi: Người đàn ông cho rằng nên làm thế nào?"
  ],
  vocabs: [
    "强扭的瓜不甜",
    "顺其自然",
    "随……去",
    "散"
  ],
  vocabsPinyin: [
    "qiǎng niǔ de guā bù tián",
    "shùn qí zìrán",
    "suí...qù",
    "sàn"
  ],
  vocabsMeaning: [
    "Dưa cưỡng ép hái xuống thì không ngọt; việc miễn cưỡng ép buộc thường không có kết quả tốt",
    "Thuận theo tự nhiên, không cưỡng cầu",
    "Cứ để… tự quyết định hoặc tự diễn ra",
    "Tan vỡ, chia lìa (nói về gia đình hoặc quan hệ)"
  ],
  explanation: [
    {
      structure: "强扭的瓜不甜: Việc cưỡng ép thường không đem lại kết quả tốt; dùng để khuyên không nên miễn cưỡng.",
      example: "既然他不愿意，就别勉强他，强扭的瓜不甜。",
      examplePinyin: "Jìrán tā bú yuànyì, jiù bié miǎnqiǎng tā, qiǎng niǔ de guā bù tián.",
      exampleMeaning: "Nếu anh ấy không muốn thì đừng ép buộc; việc cưỡng ép thường không có kết quả tốt."
    }
  ]
},{
  id: "Q18",
  test: 3,
  level: 5,
  audio: "audio/hsk/tinhgiangtinhluyenhsk5/de3/1.18.MP3",
  prompt: "1.18",
  choices: [
    "年轻人应努力工作",
    "经历挫折是难免的",
    "工作应该坚持不懈",
    "年轻人应锻炼身体"
  ],
  choicePinyin: [
    "niánqīngrén yīng nǔlì gōngzuò",
    "jīnglì cuòzhé shì nánmiǎn de",
    "gōngzuò yīnggāi jiānchí bùxiè",
    "niánqīngrén yīng duànliàn shēntǐ"
  ],
  choiceMeaning: [
    "Người trẻ nên chăm chỉ làm việc",
    "Trải qua thất bại, khó khăn là điều khó tránh khỏi",
    "Công việc cần phải kiên trì không ngừng",
    "Người trẻ nên rèn luyện thân thể"
  ],
  answer: "经历挫折是难免的",
  transcript: [
    "女: 子君一回来就耷拉着脑袋,看来找工作不太顺利。",
    "男: 他还年轻,碰碰钉子也未必是坏事。",
    "问: 男的是什么意思?"
  ],
  pinyin: [
    "Nǚ: Zǐjūn yì huílái jiù dāla zhe nǎodai, kànlái zhǎo gōngzuò bú tài shùnlì.",
    "Nán: Tā hái niánqīng, pèng peng dīngzi yě wèibì shì huài shì.",
    "Wèn: Nán de shì shénme yìsi?"
  ],
  vietnameseMeaning: [
    "Nữ: Tử Quân vừa về đến nhà đã cúi gằm mặt xuống, xem ra việc tìm việc làm không được thuận lợi lắm.",
    "Nam: Cậu ấy vẫn còn trẻ, gặp phải chút trở ngại cũng chưa chắc đã là chuyện xấu.",
    "Hỏi: Ý của người đàn ông là gì?"
  ],
  vocabs: [
    "耷拉着脑袋",
    "看来",
    "碰钉子",
    "未必"
  ],
  vocabsPinyin: [
    "dāla zhe nǎodai",
    "kànlái",
    "pèng dīngzi",
    "wèibì"
  ],
  vocabsMeaning: [
    "Cúi gằm đầu, vẻ mặt buồn bã hoặc thất vọng",
    "Xem ra, có vẻ như",
    "Gặp trở ngại, bị từ chối hoặc thất bại",
    "Chưa chắc, không nhất thiết"
  ],
  explanation: [
    {
      structure: "……也未必是……: … cũng chưa chắc đã là…; dùng để phủ định một nhận định chắc chắn.",
      example: "失败也未必是一件坏事。",
      examplePinyin: "Shībài yě wèibì shì yí jiàn huài shì.",
      exampleMeaning: "Thất bại cũng chưa chắc đã là một chuyện xấu."
    }
  ]
},{
  id: "Q19",
  test: 3,
  level: 5,
  audio: "audio/hsk/tinhgiangtinhluyenhsk5/de3/1.19.MP3",
  prompt: "1.19",
  choices: [
    "很冷淡",
    "很无奈",
    "很热情",
    "无所谓"
  ],
  choicePinyin: [
    "hěn lěngdàn",
    "hěn wúnài",
    "hěn rèqíng",
    "wúsuǒwèi"
  ],
  choiceMeaning: [
    "Rất lạnh nhạt, thờ ơ",
    "Rất bất lực, không biết phải làm sao",
    "Rất nhiệt tình, niềm nở",
    "Không quan tâm, không bận tâm"
  ],
  answer: "很热情",
  transcript: [
    "男: 升职决定还没公布呢,那些以前不冷不热的人态度就突然一百八十度大转弯。",
    "女: 这人呀,真是没法儿说。",
    "问: 听说男的升职,一般人有什么反应?"
  ],
  pinyin: [
    "Nán: Shēngzhí juédìng hái méi gōngbù ne, nàxiē yǐqián bù lěng bù rè de rén tàidu jiù tūrán yì bǎi bāshí dù dà zhuǎnwān.",
    "Nǚ: Zhè rén ya, zhēn shì méi fǎr shuō.",
    "Wèn: Tīngshuō nán de shēngzhí, yìbān rén yǒu shénme fǎnyìng?"
  ],
  vietnameseMeaning: [
    "Nam: Quyết định thăng chức còn chưa được công bố, vậy mà những người trước đây vốn lạnh nhạt với tôi đã đột nhiên thay đổi thái độ hoàn toàn.",
    "Nữ: Con người ấy mà, thật chẳng biết nói sao nữa.",
    "Hỏi: Khi nghe tin người đàn ông được thăng chức, mọi người thường có phản ứng như thế nào?"
  ],
  vocabs: [
    "升职",
    "公布",
    "不冷不热",
    "一百八十度大转弯"
  ],
  vocabsPinyin: [
    "shēngzhí",
    "gōngbù",
    "bù lěng bù rè",
    "yì bǎi bāshí dù dà zhuǎnwān"
  ],
  vocabsMeaning: [
    "Thăng chức",
    "Công bố, thông báo công khai",
    "Lạnh nhạt, không nhiệt tình cũng không thờ ơ hẳn",
    "Thay đổi hoàn toàn, chuyển biến thái độ 180 độ"
  ],
  explanation: [
    {
      structure: "以前……，现在 / 就……: Trước đây…, nhưng bây giờ / lại…; dùng để nhấn mạnh sự thay đổi.",
      example: "他以前不爱说话，现在却变得很开朗。",
      examplePinyin: "Tā yǐqián bú ài shuōhuà, xiànzài què biàn de hěn kāilǎng.",
      exampleMeaning: "Trước đây anh ấy không thích nói chuyện, nhưng bây giờ lại trở nên rất cởi mở."
    }
  ]
},{
  id: "Q20",
  test: 3,
  level: 5,
  audio: "audio/hsk/tinhgiangtinhluyenhsk5/de3/1.20.MP3",
  prompt: "1.20",
  choices: [
    "年轻人凡事别认真",
    "老人比年轻人糊涂",
    "年轻人应该大度点",
    "应该让老人多吃些"
  ],
  choicePinyin: [
    "niánqīngrén fánshì bié rènzhēn",
    "lǎorén bǐ niánqīngrén hútu",
    "niánqīngrén yīnggāi dàdù diǎn",
    "yīnggāi ràng lǎorén duō chī xiē"
  ],
  choiceMeaning: [
    "Người trẻ đừng quá để tâm đến mọi chuyện",
    "Người già hồ đồ hơn người trẻ",
    "Người trẻ nên rộng lượng hơn một chút",
    "Nên nhường cho người già ăn nhiều hơn"
  ],
  answer: "年轻人应该大度点",
  transcript: [
    "男: 我凭什么让着她呀?就因为她比我老?",
    "女: 你呀,跟一个老人家何必这么较真呢?气坏了还不是自己吃亏!",
    "问: 女的是什么意思?"
  ],
  pinyin: [
    "Nán: Wǒ píng shénme ràngzhe tā ya? Jiù yīnwèi tā bǐ wǒ lǎo?",
    "Nǚ: Nǐ ya, gēn yí ge lǎorénjiā hébì zhème jiàozhēn ne? Qì huài le hái bú shì zìjǐ chīkuī!",
    "Wèn: Nǚ de shì shénme yìsi?"
  ],
  vietnameseMeaning: [
    "Nam: Dựa vào đâu mà tôi phải nhường bà ấy chứ? Chỉ vì bà ấy lớn tuổi hơn tôi thôi sao?",
    "Nữ: Anh này, với một người lớn tuổi thì cần gì phải tính toán, tranh cãi đến thế? Cuối cùng tức giận hại sức khỏe chẳng phải chính anh là người chịu thiệt sao!",
    "Hỏi: Ý của người phụ nữ là gì?"
  ],
  vocabs: [
    "凭什么",
    "让着",
    "较真",
    "吃亏"
  ],
  vocabsPinyin: [
    "píng shénme",
    "ràngzhe",
    "jiàozhēn",
    "chīkuī"
  ],
  vocabsMeaning: [
    "Dựa vào đâu, dựa vào lý do gì",
    "Nhường nhịn, nhường cho ai đó",
    "Quá nghiêm túc, cố chấp tranh luận đến cùng",
    "Chịu thiệt, bị thua thiệt"
  ],
  explanation: [
    {
      structure: "何必……呢？: Cần gì phải… chứ? Dùng để khuyên người khác không nên làm một việc không cần thiết.",
      example: "一点儿小事，何必生这么大的气呢？",
      examplePinyin: "Yìdiǎnr xiǎoshì, hébì shēng zhème dà de qì ne?",
      exampleMeaning: "Chỉ là chuyện nhỏ thôi, cần gì phải tức giận đến thế?"
    }
  ]
},
];
