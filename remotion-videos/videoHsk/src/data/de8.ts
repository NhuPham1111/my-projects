import type { HskQuestion } from "../types/hsk.types";

export const hskQuestions: readonly HskQuestion[] = [
  {
    id: "Q01",
    test: 8,
    level: 5,
    audio: "audio/hsk/tinhgiangtinhluyenhsk5/de8/1.01.MP3",
    prompt: "1.1",
    choicePinyin: ["lùshang", "shāngdiàn", "fàndiàn", "jiālǐ"],
    choices: ["路上", "商店", "饭店", "家里"],
    choiceMeaning: ["Trên đường", "Cửa hàng", "Nhà hàng", "Ở nhà"],
    answer: "饭店",
    transcript: [
      "女:叫了这么一大桌子,太浪费了吧?",
      "男:没事儿,可以打包嘛!",
      "问:他们在哪里说话?",
    ],
    pinyin: [
      "Nǚ: Jiào le zhème yí dà zhuōzi, tài làngfèi le ba?",
      "Nán: Méishìr, kěyǐ dǎbāo ma!",
      "Wèn: Tāmen zài nǎlǐ shuōhuà?",
    ],
    vietnameseMeaning: [
      "Nữ: Gọi cả một bàn đầy thế này, lãng phí quá nhỉ?",
      "Nam: Không sao, có thể gói mang về mà!",
      "Hỏi: Họ đang nói chuyện ở đâu?",
    ],
    vocabs: ["浪费", "打包"],
    vocabsPinyin: ["làngfèi", "dǎbāo"],
    vocabsMeaning: ["Lãng phí", "Gói đồ ăn mang về"],
    explanation: [
      {
        structure:
          "太……了吧？ · Bày tỏ sự ngạc nhiên hoặc nhận xét rằng điều gì đó có phần quá mức.",
        example: "只点两道菜就要三百块，太贵了吧？",
        examplePinyin:
          "Zhǐ diǎn liǎng dào cài jiù yào sān bǎi kuài, tài guì le ba?",
        exampleMeaning: "Chỉ gọi hai món đã hết 300 tệ, đắt quá nhỉ?",
      },
    ],
  },
  {
    id: "Q02",
    test: 8,
    level: 5,
    audio: "audio/hsk/tinhgiangtinhluyenhsk5/de8/1.02.MP3",
    prompt: "1.2",
    choicePinyin: [
      "tā bú huì tīng nǐ de",
      "méiyǒu rén rènshi nǐ",
      "tā zhǐ huì tīng nǐ de",
      "tā bìng bú rènshi nǐ",
    ],
    choices: ["他不会听你的", "没有人认识你", "他只会听你的", "他并不认识你"],
    choiceMeaning: [
      "Anh ấy sẽ không nghe lời anh",
      "Không ai biết anh",
      "Anh ấy chỉ nghe lời anh",
      "Anh ấy không quen anh",
    ],
    answer: "他不会听你的",
    transcript: [
      "男:放心吧,我去找他说说。",
      "女:你以为你是谁呀?",
      "问:女的是什么意思?",
    ],
    pinyin: [
      "Nán: Fàngxīn ba, wǒ qù zhǎo tā shuōshuo.",
      "Nǚ: Nǐ yǐwéi nǐ shì shéi ya?",
      "Wèn: Nǚ de shì shénme yìsi?",
    ],
    vietnameseMeaning: [
      "Nam: Yên tâm đi, tôi sẽ tìm anh ấy nói chuyện.",
      "Nữ: Anh tưởng anh là ai chứ?",
      "Hỏi: Người phụ nữ muốn nói gì?",
    ],
    vocabs: ["放心", "以为"],
    vocabsPinyin: ["fàngxīn", "yǐwéi"],
    vocabsMeaning: ["Yên tâm", "Tưởng rằng"],
    explanation: [
      {
        structure:
          "你以为……呀？ · Câu hỏi tu từ để bác bỏ suy nghĩ hoặc sự tự tin của người kia.",
        example: "你以为说两句好话，他就会同意呀？",
        examplePinyin: "Nǐ yǐwéi shuō liǎng jù hǎohuà, tā jiù huì tóngyì ya?",
        exampleMeaning: "Bạn tưởng nói vài lời dễ nghe là anh ấy sẽ đồng ý à?",
      },
    ],
  },
  {
    id: "Q03",
    test: 8,
    level: 5,
    audio: "audio/hsk/tinhgiangtinhluyenhsk5/de8/1.03.MP3",
    prompt: "1.3",
    choicePinyin: [
      "nǚ de sòng háizi wánjù",
      "háizi xǐhuan chī zhūròu",
      "háizi suǒyào wánjùxióng",
      "nǚ de zhǎng de bǐjiào pàng",
    ],
    choices: [
      "女的送孩子玩具",
      "孩子喜欢吃猪肉",
      "孩子索要玩具熊",
      "女的长得比较胖",
    ],
    choiceMeaning: [
      "Người phụ nữ tặng đồ chơi cho trẻ",
      "Đứa trẻ thích ăn thịt heo",
      "Đứa trẻ đòi gấu đồ chơi",
      "Người phụ nữ có dáng khá mập",
    ],
    answer: "女的长得比较胖",
    transcript: [
      "女:你真乖,今天怎么这么听话呢?",
      "男:我妈妈说,如果我不叫你“猪胖胖”的话,她就给我买玩具熊。",
      "问:从对话中我们可以知道什么?",
    ],
    pinyin: [
      "Nǚ: Nǐ zhēn guāi, jīntiān zěnme zhème tīnghuà ne?",
      "Nán: Wǒ māma shuō, rúguǒ wǒ bú jiào nǐ “Zhū Pàngpàng” de huà, tā jiù gěi wǒ mǎi wánjùxióng.",
      "Wèn: Cóng duìhuà zhōng wǒmen kěyǐ zhīdào shénme?",
    ],
    vietnameseMeaning: [
      "Nữ: Cháu ngoan quá, sao hôm nay nghe lời thế?",
      "Nam: Mẹ cháu nói nếu cháu không gọi cô là “Heo Mập Mạp” thì mẹ sẽ mua gấu đồ chơi cho cháu.",
      "Hỏi: Qua đoạn hội thoại, ta biết được điều gì?",
    ],
    vocabs: ["听话", "索要"],
    vocabsPinyin: ["tīnghuà", "suǒyào"],
    vocabsMeaning: ["Ngoan, nghe lời", "Đòi, yêu cầu được cho"],
    explanation: [
      {
        structure:
          "如果……的话，就…… · Nêu điều kiện rồi nói kết quả nếu điều kiện đó được đáp ứng.",
        example: "如果你按时完成作业的话，我们就一起去公园。",
        examplePinyin:
          "Rúguǒ nǐ ànshí wánchéng zuòyè de huà, wǒmen jiù yìqǐ qù gōngyuán.",
        exampleMeaning:
          "Nếu con làm xong bài tập đúng giờ thì chúng ta cùng đi công viên.",
      },
    ],
  },
  {
    id: "Q04",
    test: 8,
    level: 5,
    audio: "audio/hsk/tinhgiangtinhluyenhsk5/de8/1.04.MP3",
    prompt: "1.4",
    choicePinyin: [
      "wǒmen bìng bù xiāngshí",
      "nǐ dàodǐ zěnme bàn",
      "bú yào zhème kèqi",
      "nǐ zǎo gāi zhèyàng shuō",
    ],
    choices: ["我们并不相识", "你到底怎么办", "不要这么客气", "你早该这样说"],
    choiceMeaning: [
      "Chúng ta không quen nhau",
      "Rốt cuộc cô sẽ làm sao",
      "Đừng khách sáo như vậy",
      "Cô đáng lẽ nên nói thế từ lâu",
    ],
    answer: "不要这么客气",
    transcript: [
      "女:这次多亏你了,不然我真不知道该怎么办。",
      "男:瞧你说的,咱俩谁跟谁呀?",
      "问:男的是什么意思?",
    ],
    pinyin: [
      "Nǚ: Zhè cì duōkuī nǐ le, bùrán wǒ zhēn bù zhīdào gāi zěnme bàn.",
      "Nán: Qiáo nǐ shuō de, zán liǎ shéi gēn shéi ya?",
      "Wèn: Nán de shì shénme yìsi?",
    ],
    vietnameseMeaning: [
      "Nữ: Lần này may nhờ có anh, nếu không tôi thật sự chẳng biết làm sao.",
      "Nam: Cô khách sáo quá, chỗ thân quen với nhau mà!",
      "Hỏi: Người đàn ông muốn nói gì?",
    ],
    vocabs: ["多亏", "客气"],
    vocabsPinyin: ["duōkuī", "kèqi"],
    vocabsMeaning: ["May nhờ có", "Khách sáo"],
    explanation: [
      {
        structure:
          "咱俩谁跟谁呀？ · Cách nói thân mật để nhắc rằng hai người đã thân thiết, không cần khách sáo.",
        example: "你别谢来谢去的，咱俩谁跟谁呀？",
        examplePinyin: "Nǐ bié xiè lái xiè qù de, zán liǎ shéi gēn shéi ya?",
        exampleMeaning: "Bạn đừng cảm ơn mãi, chỗ thân quen với nhau mà!",
      },
    ],
  },
  {
    id: "Q05",
    test: 8,
    level: 5,
    audio: "audio/hsk/tinhgiangtinhluyenhsk5/de8/1.05.MP3",
    prompt: "1.5",
    choicePinyin: [
      "línlǐ zhījiān yīng hùxiāng bāoróng",
      "línjū jiànmiàn yīnggāi dǎ zhāohu",
      "nǚ de chángcháng gēn línjū chǎojià",
      "nán de xúnwèn chǎojià de yuányīn",
    ],
    choices: [
      "邻里之间应互相包容",
      "邻居见面应该打招呼",
      "女的常常跟邻居吵架",
      "男的询问吵架的原因",
    ],
    choiceMeaning: [
      "Hàng xóm nên bao dung lẫn nhau",
      "Hàng xóm gặp nhau nên chào hỏi",
      "Người phụ nữ hay cãi nhau với hàng xóm",
      "Người đàn ông hỏi lý do cãi nhau",
    ],
    answer: "邻里之间应互相包容",
    transcript: [
      "女:不行,我得找他们评评理,太欺负人了!",
      "男:瞧你,街坊邻居住着,抬头不见低头见的,忍忍吧。",
      "问:男的是什么意思?",
    ],
    pinyin: [
      "Nǚ: Bù xíng, wǒ děi zhǎo tāmen píngping lǐ, tài qīfu rén le!",
      "Nán: Qiáo nǐ, jiēfang línjū zhùzhe, tái tóu bú jiàn dī tóu jiàn de, rěnren ba.",
      "Wèn: Nán de shì shénme yìsi?",
    ],
    vietnameseMeaning: [
      "Nữ: Không được, tôi phải đi nói cho ra lẽ, họ quá đáng quá!",
      "Nam: Cô xem, hàng xóm sống cạnh nhau, ra vào đều gặp mặt. Nhịn một chút đi.",
      "Hỏi: Người đàn ông muốn nói gì?",
    ],
    vocabs: ["评理", "街坊邻居"],
    vocabsPinyin: ["pínglǐ", "jiēfang línjū"],
    vocabsMeaning: ["Phân xử đúng sai", "Hàng xóm láng giềng"],
    explanation: [
      {
        structure:
          "抬头不见低头见 · Nói về những người thường xuyên chạm mặt vì sống hoặc làm việc cùng một nơi.",
        example: "大家住在同一层，抬头不见低头见，别为小事伤了和气。",
        examplePinyin:
          "Dàjiā zhù zài tóng yì céng, tái tóu bú jiàn dī tóu jiàn, bié wèi xiǎoshì shāng le héqi.",
        exampleMeaning:
          "Mọi người ở cùng tầng, ra vào đều gặp nhau, đừng vì chuyện nhỏ mà mất hòa khí.",
      },
    ],
  },
  {
    id: "Q06",
    test: 8,
    level: 5,
    audio: "audio/hsk/tinhgiangtinhluyenhsk5/de8/1.06.MP3",
    prompt: "1.6",
    choicePinyin: [
      "“wǒ” wánquán zànchéng nǐ de juédìng",
      "yīnggāi líkāi miànlín pòchǎn de qǐyè",
      "zuòwéi gōngsī zérènrén bùnéng líkāi",
      "gōngsī xiànrù wēijī qǐng bú yào líkāi",
    ],
    choices: [
      "“我”完全赞成你的决定",
      "应该离开面临破产的企业",
      "作为公司责任人不能离开",
      "公司陷入危机请不要离开",
    ],
    choiceMeaning: [
      "Tôi hoàn toàn tán thành quyết định của anh",
      "Nên rời doanh nghiệp sắp phá sản",
      "Người chịu trách nhiệm công ty không thể rời đi",
      "Công ty đang gặp khủng hoảng, xin đừng rời đi",
    ],
    answer: "公司陷入危机请不要离开",
    transcript: [
      "男:我想月底辞职,看来公司关门只是时间问题了。",
      "女:如果你是个有责任感的人,请不要落井下石,更不要在这个时候提出这样的请求。",
      "问:女的是什么意思?",
    ],
    pinyin: [
      "Nán: Wǒ xiǎng yuèdǐ cízhí, kànlái gōngsī guānmén zhǐshì shíjiān wèntí le.",
      "Nǚ: Rúguǒ nǐ shì ge yǒu zérèngǎn de rén, qǐng bú yào luò jǐng xià shí, gèng bú yào zài zhège shíhou tíchū zhèyàng de qǐngqiú.",
      "Wèn: Nǚ de shì shénme yìsi?",
    ],
    vietnameseMeaning: [
      "Nam: Tôi muốn nghỉ việc cuối tháng. Xem ra công ty đóng cửa chỉ còn là vấn đề thời gian.",
      "Nữ: Nếu anh là người có trách nhiệm, xin đừng đẩy người đang gặp khó vào cảnh tệ hơn, càng đừng đưa ra đề nghị như vậy lúc này.",
      "Hỏi: Người phụ nữ muốn nói gì?",
    ],
    vocabs: ["责任感", "陷入危机"],
    vocabsPinyin: ["zérèngǎn", "xiànrù wēijī"],
    vocabsMeaning: ["Ý thức trách nhiệm", "Rơi vào khủng hoảng"],
    explanation: [
      {
        structure:
          "落井下石 · Lợi dụng lúc người khác gặp nạn để làm họ khốn đốn thêm.",
        example: "别人遇到困难时，别落井下石。",
        examplePinyin: "Biérén yùdào kùnnan shí, bié luò jǐng xià shí.",
        exampleMeaning:
          "Khi người khác gặp khó khăn, đừng đẩy họ vào cảnh tệ hơn.",
      },
    ],
  },
  {
    id: "Q07",
    test: 8,
    level: 5,
    audio: "audio/hsk/tinhgiangtinhluyenhsk5/de8/1.07.MP3",
    prompt: "1.7",
    choicePinyin: [
      "nán de juéde nǚ de hěn nánkàn",
      "nǚ de yīn nán de dǎnào shēngqì",
      "tāmen gānggāng xiāochú le wùhuì",
      "nán de juéde nǚ de shēngbìng le",
    ],
    choices: [
      "男的觉得女的很难看",
      "女的因男的打闹生气",
      "他们刚刚消除了误会",
      "男的觉得女的生病了",
    ],
    choiceMeaning: [
      "Anh ấy thấy cô ấy xấu",
      "Cô ấy giận vì anh ấy đùa nghịch",
      "Họ vừa giải tỏa hiểu lầm",
      "Anh ấy nghĩ cô ấy bị ốm",
    ],
    answer: "他们刚刚消除了误会",
    transcript: [
      "女:闹了半天是这么回事呀!你要是早说,我就不会生气了嘛!",
      "男:你哪容我说话呀?上来就鼻子不是鼻子,脸不是脸的。",
      "问:从对话中我们可以知道什么?",
    ],
    pinyin: [
      "Nǚ: Nào le bàntiān shì zhème huí shì ya! Nǐ yàoshi zǎo shuō, wǒ jiù bú huì shēngqì le ma!",
      "Nán: Nǐ nǎ róng wǒ shuōhuà ya? Shànglái jiù bízi bú shì bízi, liǎn bú shì liǎn de.",
      "Wèn: Cóng duìhuà zhōng wǒmen kěyǐ zhīdào shénme?",
    ],
    vietnameseMeaning: [
      "Nữ: Hóa ra đầu đuôi là vậy! Nếu anh nói sớm thì tôi đã không giận rồi!",
      "Nam: Cô có cho tôi nói đâu? Vừa gặp đã mặt nặng mày nhẹ rồi.",
      "Hỏi: Qua đoạn hội thoại, ta biết được điều gì?",
    ],
    vocabs: ["误会", "鼻子不是鼻子，脸不是脸"],
    vocabsPinyin: ["wùhuì", "bízi bú shì bízi, liǎn bú shì liǎn"],
    vocabsMeaning: ["Hiểu lầm", "Mặt nặng mày nhẹ"],
    explanation: [
      {
        structure:
          "闹了半天，原来…… · Sau một hồi bối rối hoặc hiểu lầm, cuối cùng mới biết sự thật.",
        example: "闹了半天，原来我们记错了时间。",
        examplePinyin: "Nào le bàntiān, yuánlái wǒmen jì cuò le shíjiān.",
        exampleMeaning: "Loay hoay mãi, hóa ra chúng tôi nhớ nhầm giờ.",
      },
    ],
  },
  {
    id: "Q08",
    test: 8,
    level: 5,
    audio: "audio/hsk/tinhgiangtinhluyenhsk5/de8/1.08.MP3",
    prompt: "1.8",
    choicePinyin: [
      "jīngjì bù kuānyù",
      "péngyou dōu hěn máng",
      "shēntǐ bù shūfu",
      "gōngzuò fēicháng máng",
    ],
    choices: ["经济不宽裕", "朋友都很忙", "身体不舒服", "工作非常忙"],
    choiceMeaning: [
      "Tài chính không dư dả",
      "Bạn bè đều bận",
      "Trong người không khỏe",
      "Công việc rất bận",
    ],
    answer: "经济不宽裕",
    transcript: [
      "女:少见呀,怎么这么早就回来了?不去找你那些朋友了?",
      "男:嘿嘿,最近手头有点儿紧。",
      "问:男的最近怎么了?",
    ],
    pinyin: [
      "Nǚ: Shǎojiàn ya, zěnme zhème zǎo jiù huílái le? Bú qù zhǎo nǐ nàxiē péngyou le?",
      "Nán: Hēihēi, zuìjìn shǒutóu yǒudiǎnr jǐn.",
      "Wèn: Nán de zuìjìn zěnme le?",
    ],
    vietnameseMeaning: [
      "Nữ: Hiếm thấy nhỉ, sao về sớm thế? Không đi gặp mấy người bạn của anh à?",
      "Nam: Hì hì, dạo này hơi eo hẹp tiền bạc.",
      "Hỏi: Gần đây người đàn ông gặp chuyện gì?",
    ],
    vocabs: ["手头", "宽裕"],
    vocabsPinyin: ["shǒutóu", "kuānyù"],
    vocabsMeaning: ["Số tiền hoặc nguồn lực đang có", "Dư dả"],
    explanation: [
      {
        structure:
          "手头紧 · Cách nói khẩu ngữ chỉ việc tạm thời thiếu tiền hoặc không dư dả.",
        example: "这个月手头有点儿紧，我先不换手机了。",
        examplePinyin:
          "Zhège yuè shǒutóu yǒudiǎnr jǐn, wǒ xiān bú huàn shǒujī le.",
        exampleMeaning: "Tháng này hơi eo hẹp, tôi tạm chưa đổi điện thoại.",
      },
    ],
  },
  {
    id: "Q09",
    test: 8,
    level: 5,
    audio: "audio/hsk/tinhgiangtinhluyenhsk5/de8/1.09.MP3",
    prompt: "1.9",
    choicePinyin: [
      "nán de xǐhuan mǎi guì de dōngxi",
      "chuānzhuó shì rén de shēnfèn xiàngzhēng",
      "pǐnzhì hǎo de dōngxi cái huì guì",
      "nán de zìjǐ kāi fúzhuāng shāngdiàn",
    ],
    choices: [
      "男的喜欢买贵的东西",
      "穿着是人的身份象征",
      "品质好的东西才会贵",
      "男的自己开服装商店",
    ],
    choiceMeaning: [
      "Anh ấy thích mua đồ đắt",
      "Trang phục thể hiện địa vị",
      "Đồ có chất lượng tốt mới có giá cao",
      "Anh ấy tự mở cửa hàng quần áo",
    ],
    answer: "品质好的东西才会贵",
    transcript: [
      "女:这件衣服要1000块?太贵了吧!能在街边小店里买好几件呢!",
      "男:一分钱一分货呀!贵是贵点儿,但耐穿啊。",
      "问:从对话中我们可以知道什么?",
    ],
    pinyin: [
      "Nǚ: Zhè jiàn yīfu yào yì qiān kuài? Tài guì le ba! Néng zài jiēbiān xiǎodiàn lǐ mǎi hǎo jǐ jiàn ne!",
      "Nán: Yì fēn qián yì fēn huò ya! Guì shì guì diǎnr, dàn nàichuān a.",
      "Wèn: Cóng duìhuà zhōng wǒmen kěyǐ zhīdào shénme?",
    ],
    vietnameseMeaning: [
      "Nữ: Cái áo này giá 1.000 tệ à? Đắt quá! Số tiền đó mua được mấy cái ở tiệm ven đường đấy!",
      "Nam: Tiền nào của nấy mà! Đắt thì có hơi đắt, nhưng mặc bền.",
      "Hỏi: Qua đoạn hội thoại, ta biết được điều gì?",
    ],
    vocabs: ["耐穿", "品质"],
    vocabsPinyin: ["nàichuān", "pǐnzhì"],
    vocabsMeaning: ["Mặc bền", "Chất lượng"],
    explanation: [
      {
        structure:
          "一分钱一分货 · Tục ngữ tương đương với tiền nào của nấy, nói về mối liên hệ giữa giá và chất lượng.",
        example: "这双鞋虽然贵，但是很耐穿，确实是一分钱一分货。",
        examplePinyin:
          "Zhè shuāng xié suīrán guì, dànshì hěn nàichuān, quèshí shì yì fēn qián yì fēn huò.",
        exampleMeaning:
          "Đôi giày này tuy đắt nhưng rất bền, đúng là tiền nào của nấy.",
      },
    ],
  },
  {
    id: "Q10",
    test: 8,
    level: 5,
    audio: "audio/hsk/tinhgiangtinhluyenhsk5/de8/1.10.MP3",
    prompt: "1.10",
    choicePinyin: [
      "nǐ gāi jìde tā de míngzi",
      "qù wènwen tā de míngzi ba",
      "gēn bú rènshi wánquán yíyàng",
      "zǎo jiù zhīdào nǐ rènshi tā",
    ],
    choices: [
      "你该记得他的名字",
      "去问问他的名字吧",
      "跟不认识完全一样",
      "早就知道你认识他",
    ],
    choiceMeaning: [
      "Cô nên nhớ tên anh ấy",
      "Đi hỏi tên anh ấy đi",
      "Cũng y như không quen biết",
      "Tôi biết từ lâu là cô quen anh ấy",
    ],
    answer: "跟不认识完全一样",
    transcript: [
      "女:咦,这人我怎么看着这么眼熟呀?",
      "男:眼熟有啥用?",
      "问:男的是什么意思?",
    ],
    pinyin: [
      "Nǚ: Yí, zhè rén wǒ zěnme kànzhe zhème yǎnshú ya?",
      "Nán: Yǎnshú yǒu shá yòng?",
      "Wèn: Nán de shì shénme yìsi?",
    ],
    vietnameseMeaning: [
      "Nữ: Ơ, sao người này trông quen mặt thế nhỉ?",
      "Nam: Quen mặt thì có ích gì?",
      "Hỏi: Người đàn ông muốn nói gì?",
    ],
    vocabs: ["眼熟", "啥"],
    vocabsPinyin: ["yǎnshú", "shá"],
    vocabsMeaning: ["Quen mặt, trông quen", "Gì, cách nói khẩu ngữ"],
    explanation: [
      {
        structure:
          "……有啥用？ · Câu hỏi tu từ, hàm ý chỉ như thế thì không giúp ích gì.",
        example: "光着急有啥用？先想个办法吧。",
        examplePinyin: "Guāng zháojí yǒu shá yòng? Xiān xiǎng ge bànfǎ ba.",
        exampleMeaning: "Chỉ sốt ruột thì có ích gì? Trước hết nghĩ cách đi.",
      },
    ],
  },
  {
    id: "Q11",
    test: 8,
    level: 5,
    audio: "audio/hsk/tinhgiangtinhluyenhsk5/de8/1.11.MP3",
    prompt: "1.11",
    choicePinyin: [
      "yīfu zhìliàng hěn bù hǎo",
      "nǚ de nǎozi shòushāng le",
      "nǚ de jīnnián yòu pàng le",
      "nán de hěn xiànmù nǚ de",
    ],
    choices: [
      "衣服质量很不好",
      "女的脑子受伤了",
      "女的今年又胖了",
      "男的很羡慕女的",
    ],
    choiceMeaning: [
      "Chất lượng quần áo rất kém",
      "Người phụ nữ bị thương ở đầu",
      "Năm nay cô ấy lại tăng cân",
      "Người đàn ông rất ngưỡng mộ cô ấy",
    ],
    answer: "女的今年又胖了",
    transcript: [
      "女:这去年买的衣服今年就不能穿了,真伤脑筋!",
      "男:又发福了吧?那就赶紧减肥吧!",
      "问:从对话中我们可以知道什么?",
    ],
    pinyin: [
      "Nǚ: Zhè qùnián mǎi de yīfu jīnnián jiù bùnéng chuān le, zhēn shāng nǎojīn!",
      "Nán: Yòu fāfú le ba? Nà jiù gǎnjǐn jiǎnféi ba!",
      "Wèn: Cóng duìhuà zhōng wǒmen kěyǐ zhīdào shénme?",
    ],
    vietnameseMeaning: [
      "Nữ: Quần áo mua năm ngoái mà năm nay đã mặc không vừa rồi, thật đau đầu!",
      "Nam: Lại lên cân rồi phải không? Thế thì mau giảm cân đi!",
      "Hỏi: Qua đoạn hội thoại, ta biết được điều gì?",
    ],
    vocabs: ["伤脑筋", "发福"],
    vocabsPinyin: ["shāng nǎojīn", "fāfú"],
    vocabsMeaning: ["Đau đầu vì khó xử", "Phát tướng, lên cân"],
    explanation: [
      {
        structure:
          "伤脑筋 · Chỉ việc gây khó nghĩ hoặc làm mình đau đầu vì phải tìm cách giải quyết.",
        example: "这件事该怎么处理，真让人伤脑筋。",
        examplePinyin:
          "Zhè jiàn shì gāi zěnme chǔlǐ, zhēn ràng rén shāng nǎojīn.",
        exampleMeaning: "Phải xử lý chuyện này thế nào đây, thật đau đầu.",
      },
    ],
  },
  {
    id: "Q12",
    test: 8,
    level: 5,
    audio: "audio/hsk/tinhgiangtinhluyenhsk5/de8/1.12.MP3",
    prompt: "1.12",
    choicePinyin: [
      "nán de zhùhè nǚ de yùnqi hǎo",
      "nǚ de méiyǒu qián jiè gěi nán de",
      "nǚ de zuò mèng mǎi le tiěgōngjī",
      "Jiāhuá bú huì jiè qián gěi biérén",
    ],
    choices: [
      "男的祝贺女的运气好",
      "女的没有钱借给男的",
      "女的做梦买了铁公鸡",
      "嘉华不会借钱给别人",
    ],
    choiceMeaning: [
      "Anh ấy chúc mừng cô ấy gặp may",
      "Cô ấy không có tiền cho anh ấy vay",
      "Cô ấy mơ thấy mình mua gà trống sắt",
      "Gia Hoa sẽ không cho người khác vay tiền",
    ],
    answer: "嘉华不会借钱给别人",
    transcript: [
      "女:向嘉华借钱?那铁公鸡,别做梦了!",
      "男:实在没辙了,碰碰运气吧!",
      "问:从对话中我们可以知道什么?",
    ],
    pinyin: [
      "Nǚ: Xiàng Jiāhuá jiè qián? Nà tiěgōngjī, bié zuò mèng le!",
      "Nán: Shízài méi zhé le, pèngpeng yùnqi ba!",
      "Wèn: Cóng duìhuà zhōng wǒmen kěyǐ zhīdào shénme?",
    ],
    vietnameseMeaning: [
      "Nữ: Vay tiền Gia Hoa á? Cái người keo kiệt ấy, đừng mơ!",
      "Nam: Hết cách thật rồi, cứ thử vận may xem!",
      "Hỏi: Qua đoạn hội thoại, ta biết được điều gì?",
    ],
    vocabs: ["没辙", "碰碰运气"],
    vocabsPinyin: ["méi zhé", "pèngpeng yùnqi"],
    vocabsMeaning: ["Hết cách", "Thử vận may"],
    explanation: [
      {
        structure:
          "铁公鸡 · Cách gọi người cực kỳ keo kiệt, ám chỉ gà trống sắt không nhổ được một cọng lông.",
        example: "他是个铁公鸡，连一块钱也舍不得花。",
        examplePinyin:
          "Tā shì ge tiěgōngjī, lián yí kuài qián yě shě bu de huā.",
        exampleMeaning:
          "Anh ấy keo kiệt lắm, đến một tệ cũng tiếc không muốn tiêu.",
      },
    ],
  },
  {
    id: "Q13",
    test: 8,
    level: 5,
    audio: "audio/hsk/tinhgiangtinhluyenhsk5/de8/1.13.MP3",
    prompt: "1.13",
    choicePinyin: [
      "biérén hěn xiànmù Dàwěi shì ge nánhái",
      "māma chángcháng dàizhe Dàwěi kàn fēngjǐng",
      "māma chéngwéi biérén de xiànmù duìxiàng",
      "māma dàitì Dàwěi xiàng biérén dàoqiàn",
    ],
    choices: [
      "别人很羡慕大伟是个男孩",
      "妈妈常常带着大伟看风景",
      "妈妈成为别人的羡慕对象",
      "妈妈代替大伟向别人道歉",
    ],
    choiceMeaning: [
      "Người khác ngưỡng mộ vì Đại Vĩ là con trai",
      "Mẹ thường đưa Đại Vĩ đi ngắm cảnh",
      "Người mẹ được người khác ngưỡng mộ",
      "Mẹ thay Đại Vĩ xin lỗi người khác",
    ],
    answer: "妈妈成为别人的羡慕对象",
    transcript: [
      "男:大伟妈妈,你可真够风光的!瞧你那儿子,又是全校第一。",
      "女:哪里哪里,还差得远呢!",
      "问:从对话中我们可以知道什么?",
    ],
    pinyin: [
      "Nán: Dàwěi māma, nǐ kě zhēn gòu fēngguāng de! Qiáo nǐ nà érzi, yòu shì quánxiào dì yī.",
      "Nǚ: Nǎli nǎli, hái chà de yuǎn ne!",
      "Wèn: Cóng duìhuà zhōng wǒmen kěyǐ zhīdào shénme?",
    ],
    vietnameseMeaning: [
      "Nam: Mẹ Đại Vĩ, chị thật nở mày nở mặt! Xem con trai chị kìa, lại đứng nhất trường.",
      "Nữ: Có đâu, cháu còn phải cố gắng nhiều!",
      "Hỏi: Qua đoạn hội thoại, ta biết được điều gì?",
    ],
    vocabs: ["风光", "羡慕"],
    vocabsPinyin: ["fēngguāng", "xiànmù"],
    vocabsMeaning: [
      "Nở mày nở mặt, vẻ vang trong ngữ cảnh này",
      "Ngưỡng mộ, ao ước được như người khác",
    ],
    explanation: [
      {
        structure:
          "哪里哪里，…… · Cách đáp khiêm tốn khi được khen. 哪里 ở đây không hỏi địa điểm.",
        example: "哪里哪里，我还有很多地方需要学习。",
        examplePinyin: "Nǎli nǎli, wǒ hái yǒu hěn duō dìfang xūyào xuéxí.",
        exampleMeaning: "Có đâu, tôi vẫn còn nhiều điều cần học.",
      },
    ],
  },
  {
    id: "Q14",
    test: 8,
    level: 5,
    audio: "audio/hsk/tinhgiangtinhluyenhsk5/de8/1.14.MP3",
    prompt: "1.14",
    choicePinyin: [
      "“wǒ” wàng le shì shénme shíhou shuō de",
      "“wǒ” zài mǒu ge shíhou zhèyàng shuōguo",
      "“wǒ” gàosu nǐ wèishénme wàng le",
      "“wǒ” gēnběn méi shuōguo zhèyàng de huà",
    ],
    choices: [
      "“我”忘了是什么时候说的",
      "“我”在某个时候这样说过",
      "“我”告诉你为什么忘了",
      "“我”根本没说过这样的话",
    ],
    choiceMeaning: [
      "Tôi quên mình nói lúc nào",
      "Tôi từng nói như thế vào lúc nào đó",
      "Tôi nói cho anh biết vì sao tôi quên",
      "Tôi hoàn toàn chưa từng nói như vậy",
    ],
    answer: "“我”根本没说过这样的话",
    transcript: [
      "男:明明是你这样告诉我的嘛!怎么一转眼的工夫就不承认了呢?",
      "女:你撒谎,我什么时候这样说过?",
      "问:女的是什么意思?",
    ],
    pinyin: [
      "Nán: Míngmíng shì nǐ zhèyàng gàosu wǒ de ma! Zěnme yì zhuǎnyǎn de gōngfu jiù bù chéngrèn le ne?",
      "Nǚ: Nǐ sāhuǎng, wǒ shénme shíhou zhèyàng shuōguo?",
      "Wèn: Nǚ de shì shénme yìsi?",
    ],
    vietnameseMeaning: [
      "Nam: Rõ ràng chính cô nói với tôi như vậy mà! Sao chỉ chớp mắt đã không chịu nhận nữa?",
      "Nữ: Anh nói dối, tôi đã nói như thế bao giờ?",
      "Hỏi: Người phụ nữ muốn nói gì?",
    ],
    vocabs: ["一转眼", "撒谎"],
    vocabsPinyin: ["yì zhuǎnyǎn", "sāhuǎng"],
    vocabsMeaning: ["Trong chớp mắt", "Nói dối"],
    explanation: [
      {
        structure:
          "我什么时候……过？ · Hỏi tu từ để phủ nhận đã từng làm hoặc nói điều đó.",
        example: "我什么时候答应过要替你值班？",
        examplePinyin: "Wǒ shénme shíhou dāying guo yào tì nǐ zhíbān?",
        exampleMeaning: "Tôi đã đồng ý trực thay bạn bao giờ?",
      },
    ],
  },
  {
    id: "Q15",
    test: 8,
    level: 5,
    audio: "audio/hsk/tinhgiangtinhluyenhsk5/de8/1.15.MP3",
    prompt: "1.15",
    choicePinyin: [
      "zhuīqiú jīngjì dúlì",
      "zhuīqiú shēnghuó pǐnzhì",
      "zūnzhòng gèrén yǐnsī",
      "zhuīqiú shíshàng shēnghuó",
    ],
    choices: ["追求经济独立", "追求生活品质", "尊重个人隐私", "追求时尚生活"],
    choiceMeaning: [
      "Theo đuổi sự độc lập tài chính",
      "Theo đuổi chất lượng cuộc sống",
      "Tôn trọng quyền riêng tư cá nhân",
      "Theo đuổi lối sống thời thượng",
    ],
    answer: "追求时尚生活",
    transcript: [
      "女:真不理解现在的年轻人,钱上搞AA制不说,对方的事也不过问,说什么尊重对方隐私,那干吗还结婚呢?",
      "男:现在的年轻人跟咱们那时候可不一样了,想得开,都追求什么生活质量,叫什么“自己的人生自己做主”。唉,时代变了!",
      "问:对话中没提到哪个方面?",
    ],
    pinyin: [
      "Nǚ: Zhēn bù lǐjiě xiànzài de niánqīngrén, qián shang gǎo ēi ēi zhì bù shuō, duìfāng de shì yě bú guòwèn, shuō shénme zūnzhòng duìfāng yǐnsī, nà gànmá hái jiéhūn ne?",
      "Nán: Xiànzài de niánqīngrén gēn zánmen nà shíhou kě bù yíyàng le, xiǎng de kāi, dōu zhuīqiú shénme shēnghuó zhìliàng, jiào shénme “zìjǐ de rénshēng zìjǐ zuòzhǔ”. Āi, shídài biàn le!",
      "Wèn: Duìhuà zhōng méi tídào nǎge fāngmiàn?",
    ],
    vietnameseMeaning: [
      "Nữ: Thật không hiểu giới trẻ bây giờ. Chưa kể tiền nong chia phần ai nấy trả, chuyện của nhau cũng chẳng hỏi, bảo là tôn trọng riêng tư. Thế còn kết hôn làm gì?",
      "Nam: Giới trẻ bây giờ khác thời chúng ta rồi. Họ nghĩ thoáng, theo đuổi chất lượng cuộc sống, còn nói “đời mình do mình quyết”. Haiz, thời thế thay đổi rồi!",
      "Hỏi: Khía cạnh nào không được nhắc đến trong đoạn hội thoại?",
    ],
    vocabs: ["过问", "隐私"],
    vocabsPinyin: ["guòwèn", "yǐnsī"],
    vocabsMeaning: ["Hỏi han, can dự vào", "Chuyện riêng tư"],
    explanation: [
      {
        structure:
          "……不说，还／也…… · Nêu một điều đã đáng chú ý rồi bổ sung thêm điều khác.",
        example: "这家店价格贵不说，服务也不好。",
        examplePinyin: "Zhè jiā diàn jiàgé guì bù shuō, fúwù yě bù hǎo.",
        exampleMeaning: "Cửa hàng này giá đã đắt, phục vụ cũng không tốt.",
      },
    ],
  },
  {
    id: "Q16",
    test: 8,
    level: 5,
    audio: "audio/hsk/tinhgiangtinhluyenhsk5/de8/1.16.MP3",
    prompt: "1.16",
    choicePinyin: [
      "yuè yuǎn yuè hǎo",
      "bǎochí jùlí",
      "hù bù gānshè",
      "yuè jìn yuè hǎo",
    ],
    choices: ["越远越好", "保持距离", "互不干涉", "越近越好"],
    choiceMeaning: [
      "Càng xa càng tốt",
      "Giữ khoảng cách",
      "Không can thiệp vào nhau",
      "Càng gần càng tốt",
    ],
    answer: "保持距离",
    transcript: [
      "男:你们家小唐天天泡在美女堆里，你不跟着，就不怕出点儿什么事？",
      "女:没必要,再说也不可能。其实这夫妻之间过远过近都不好，太近了审美疲劳，太远了心就飞了,彼此留有空间最好。",
      "问:女的认为夫妻之间怎么做最好?",
    ],
    pinyin: [
      "Nán: Nǐmen jiā Xiǎo Táng tiāntiān pào zài měinǚ duī lǐ, nǐ bù gēnzhe, jiù bú pà chū diǎnr shénme shì?",
      "Nǚ: Méi bìyào, zàishuō yě bù kěnéng. Qíshí zhè fūqī zhījiān guò yuǎn guò jìn dōu bù hǎo, tài jìn le shěnměi píláo, tài yuǎn le xīn jiù fēi le, bǐcǐ liúyǒu kōngjiān zuì hǎo.",
      "Wèn: Nǚ de rènwéi fūqī zhījiān zěnme zuò zuì hǎo?",
    ],
    vietnameseMeaning: [
      "Nam: Tiểu Đường nhà cô ngày nào cũng ở giữa một nhóm toàn người đẹp. Cô không đi theo, không sợ có chuyện gì à?",
      "Nữ: Không cần, vả lại cũng chẳng thể. Vợ chồng quá xa hay quá gần đều không tốt. Gần quá thì dễ chán nhau, xa quá thì lòng dễ hướng đi nơi khác. Tốt nhất là cho nhau không gian riêng.",
      "Hỏi: Theo người phụ nữ, vợ chồng nên làm gì là tốt nhất?",
    ],
    vocabs: ["审美疲劳", "彼此"],
    vocabsPinyin: ["shěnměi píláo", "bǐcǐ"],
    vocabsMeaning: ["Chán vì đã nhìn quá quen", "Lẫn nhau, hai bên"],
    explanation: [
      {
        structure:
          "没必要……，再说…… · Đưa ra nhận định rồi bổ sung một lý do bằng 再说.",
        example: "没必要这么早出门，再说外面还下着雨。",
        examplePinyin:
          "Méi bìyào zhème zǎo chūmén, zàishuō wàimiàn hái xiàzhe yǔ.",
        exampleMeaning:
          "Không cần ra ngoài sớm thế, vả lại bên ngoài vẫn đang mưa.",
      },
    ],
  },
  {
    id: "Q17",
    test: 8,
    level: 5,
    audio: "audio/hsk/tinhgiangtinhluyenhsk5/de8/1.17.MP3",
    prompt: "1.17",
    choicePinyin: ["shāngchǎng", "xuéxiào", "jūnduì", "jiātíng"],
    choices: ["商场", "学校", "军队", "家庭"],
    choiceMeaning: ["Thương trường", "Trường học", "Quân đội", "Gia đình"],
    answer: "家庭",
    transcript: [
      "男:你怎么好好儿地就辞职了呢?不会是应了那句“婚姻是事业的坟墓”吧?你真的甘心吗?",
      "女:他尊重我的选择。商场如战场,那不是我要的生活,相夫教子的生活才更适合我。",
      "问:女的觉得哪里更适合她?",
    ],
    pinyin: [
      "Nán: Nǐ zěnme hǎohāor de jiù cízhí le ne? Bú huì shì yìng le nà jù “hūnyīn shì shìyè de fénmù” ba? Nǐ zhēn de gānxīn ma?",
      "Nǚ: Tā zūnzhòng wǒ de xuǎnzé. Shāngchǎng rú zhànchǎng, nà bú shì wǒ yào de shēnghuó, xiàng fū jiào zǐ de shēnghuó cái gèng shìhé wǒ.",
      "Wèn: Nǚ de juéde nǎlǐ gèng shìhé tā?",
    ],
    vietnameseMeaning: [
      "Nam: Đang làm yên ổn, sao cô lại nghỉ việc? Chẳng lẽ đúng như câu “hôn nhân là nấm mồ của sự nghiệp” à? Cô thật sự cam lòng sao?",
      "Nữ: Anh ấy tôn trọng lựa chọn của tôi. Thương trường như chiến trường, đó không phải cuộc sống tôi muốn. Cuộc sống chăm lo cho chồng và dạy con mới hợp với tôi hơn.",
      "Hỏi: Người phụ nữ thấy môi trường nào hợp với mình hơn?",
    ],
    vocabs: ["甘心", "相夫教子"],
    vocabsPinyin: ["gānxīn", "xiàng fū jiào zǐ"],
    vocabsMeaning: ["Cam lòng", "Lo cho chồng, dạy dỗ con"],
    explanation: [
      {
        structure:
          "A 如 B · So sánh A với B theo lối cô đọng. 商场如战场 ví thương trường với chiến trường.",
        example: "赛场如战场，每一次失误都可能改变结果。",
        examplePinyin:
          "Sàichǎng rú zhànchǎng, měi yí cì shīwù dōu kěnéng gǎibiàn jiéguǒ.",
        exampleMeaning:
          "Sân thi đấu như chiến trường, mỗi sai sót đều có thể thay đổi kết quả.",
      },
    ],
  },
  {
    id: "Q18",
    test: 8,
    level: 5,
    audio: "audio/hsk/tinhgiangtinhluyenhsk5/de8/1.18.MP3",
    prompt: "1.18",
    choicePinyin: [
      "bìngrén hái bùnéng chūyuàn",
      "kě huí jiā jìngxīn xiūyǎng",
      "xū zhuǎnrù chuánrǎn bìngfáng",
      "gǎnjué hǎo jí kě chūyuàn",
    ],
    choices: [
      "病人还不能出院",
      "可回家静心休养",
      "需转入传染病房",
      "感觉好即可出院",
    ],
    choiceMeaning: [
      "Bệnh nhân vẫn chưa thể xuất viện",
      "Có thể về nhà yên tâm nghỉ dưỡng",
      "Cần chuyển sang khu bệnh truyền nhiễm",
      "Thấy khỏe là có thể xuất viện",
    ],
    answer: "病人还不能出院",
    transcript: [
      "男:大夫,您看我已经退烧了,是不是可以出院了?",
      "女:虽然已经不发烧了,但是病因还没有找到,我们怀疑跟一些传染病有关,如果这时出院,易造成病情反复,所以还需要留院观察几天。",
      "问:大夫是什么意思?",
    ],
    pinyin: [
      "Nán: Dàifu, nín kàn wǒ yǐjīng tuìshāo le, shì bu shì kěyǐ chūyuàn le?",
      "Nǚ: Suīrán yǐjīng bù fāshāo le, dànshì bìngyīn hái méiyǒu zhǎodào, wǒmen huáiyí gēn yìxiē chuánrǎnbìng yǒuguān, rúguǒ zhè shí chūyuàn, yì zàochéng bìngqíng fǎnfù, suǒyǐ hái xūyào liúyuàn guānchá jǐ tiān.",
      "Wèn: Dàifu shì shénme yìsi?",
    ],
    vietnameseMeaning: [
      "Nam: Bác sĩ, tôi đã hạ sốt rồi, có thể xuất viện được chưa?",
      "Nữ: Tuy anh đã hết sốt nhưng vẫn chưa tìm ra nguyên nhân. Chúng tôi nghi có liên quan đến một số bệnh truyền nhiễm. Nếu xuất viện lúc này, bệnh dễ tái phát, nên anh vẫn cần ở viện theo dõi vài ngày.",
      "Hỏi: Bác sĩ muốn nói gì?",
    ],
    vocabs: ["退烧", "留院观察"],
    vocabsPinyin: ["tuìshāo", "liúyuàn guānchá"],
    vocabsMeaning: ["Hạ sốt", "Ở lại viện để theo dõi"],
    explanation: [
      {
        structure:
          "虽然……，但是……，所以…… · Thừa nhận một tình trạng, nêu điều còn vướng rồi rút ra quyết định.",
        example: "虽然样品已经做好了，但是还没通过检测，所以暂时不能发货。",
        examplePinyin:
          "Suīrán yàngpǐn yǐjīng zuò hǎo le, dànshì hái méi tōngguò jiǎncè, suǒyǐ zànshí bùnéng fāhuò.",
        exampleMeaning:
          "Mẫu đã làm xong nhưng chưa qua kiểm định, nên tạm thời chưa thể giao hàng.",
      },
    ],
  },
  {
    id: "Q19",
    test: 8,
    level: 5,
    audio: "audio/hsk/tinhgiangtinhluyenhsk5/de8/1.19.MP3",
    prompt: "1.19",
    choicePinyin: [
      "fúhé dàzhòng shěnměi guānniàn",
      "shíshàng shì búduàn biànhuà de",
      "bùtóng yú dàzhòng pǐnwèi de",
      "kuǎnshì sècǎi biāo xīn lì yì",
    ],
    choices: [
      "符合大众审美观念",
      "时尚是不断变化的",
      "不同于大众品位的",
      "款式色彩标新立异",
    ],
    choiceMeaning: [
      "Phù hợp quan niệm thẩm mỹ của số đông",
      "Thời trang luôn thay đổi",
      "Khác với thị hiếu số đông",
      "Kiểu dáng và màu sắc khác biệt",
    ],
    answer: "时尚是不断变化的",
    transcript: [
      "女:你觉得到底什么是时尚呢?是受大众欢迎的,还是那种标新立异的服装?",
      "男:时尚不仅是款式、色彩,更多的是渗透到各方面的生活方式。生活方式随着社会的发展而变化,衣服也发生着变化,不断改变的生活方式本身就是一种时尚,而这种时尚会通过服装、色彩表现出来。",
      "问:男的认为什么是时尚?",
    ],
    pinyin: [
      "Nǚ: Nǐ juéde dàodǐ shénme shì shíshàng ne? Shì shòu dàzhòng huānyíng de, háishi nà zhǒng biāo xīn lì yì de fúzhuāng?",
      "Nán: Shíshàng bùjǐn shì kuǎnshì, sècǎi, gèng duō de shì shèntòu dào gè fāngmiàn de shēnghuó fāngshì. Shēnghuó fāngshì suízhe shèhuì de fāzhǎn ér biànhuà, yīfu yě fāshēngzhe biànhuà, búduàn gǎibiàn de shēnghuó fāngshì běnshēn jiù shì yì zhǒng shíshàng, ér zhè zhǒng shíshàng huì tōngguò fúzhuāng, sècǎi biǎoxiàn chūlái.",
      "Wèn: Nán de rènwéi shénme shì shíshàng?",
    ],
    vietnameseMeaning: [
      "Nữ: Theo anh, rốt cuộc thời trang là gì? Là kiểu được số đông ưa chuộng hay những trang phục cố tạo sự khác biệt?",
      "Nam: Thời trang không chỉ là kiểu dáng và màu sắc, mà còn là lối sống thấm vào nhiều mặt. Lối sống đổi theo sự phát triển của xã hội, trang phục cũng thay đổi. Bản thân lối sống luôn thay đổi đã là một dạng thời trang, thể hiện qua quần áo và màu sắc.",
      "Hỏi: Theo người đàn ông, thời trang là gì?",
    ],
    vocabs: ["标新立异", "渗透"],
    vocabsPinyin: ["biāo xīn lì yì", "shèntòu"],
    vocabsMeaning: ["Đề cao cái mới, tạo sự khác biệt", "Thấm vào, len vào"],
    explanation: [
      {
        structure:
          "随着……而变化 · Diễn tả một việc thay đổi theo sự thay đổi của việc khác.",
        example: "人们的消费习惯随着技术的发展而变化。",
        examplePinyin:
          "Rénmen de xiāofèi xíguàn suízhe jìshù de fāzhǎn ér biànhuà.",
        exampleMeaning:
          "Thói quen tiêu dùng của mọi người thay đổi theo sự phát triển của công nghệ.",
      },
    ],
  },
  {
    id: "Q20",
    test: 8,
    level: 5,
    audio: "audio/hsk/tinhgiangtinhluyenhsk5/de8/1.20.MP3",
    prompt: "1.20",
    choicePinyin: [
      "bùzhì fángjiān",
      "cānjiā jùhuì",
      "jièshào péngyou",
      "gòumǎi yǐnliào",
    ],
    choices: ["布置房间", "参加聚会", "介绍朋友", "购买饮料"],
    choiceMeaning: [
      "Trang trí phòng",
      "Dự buổi gặp mặt",
      "Giới thiệu bạn bè",
      "Mua đồ uống",
    ],
    answer: "布置房间",
    transcript: [
      "男:梅子,你愿意明天参加我举办的小型聚会吗?你可以结识很多新朋友。",
      "女:听起来很不错,我当然愿意。什么时候开始?",
      "男:晚上六点。不过今天还有点儿事情要做,我现在去买些饮料零食什么的。另外,我想把房间好好儿布置一下,但你知道我这方面……",
      "女:放心吧,交给我好了。我很乐意做这些。",
      "男:太好了,这是钥匙。要人帮忙吗?",
      "女:不用,我一个人应付得来。",
      "问:男的现在找女的干什么?",
    ],
    pinyin: [
      "Nán: Méizi, nǐ yuànyì míngtiān cānjiā wǒ jǔbàn de xiǎoxíng jùhuì ma? Nǐ kěyǐ jiéshí hěn duō xīn péngyou.",
      "Nǚ: Tīng qǐlái hěn búcuò, wǒ dāngrán yuànyì. Shénme shíhou kāishǐ?",
      "Nán: Wǎnshang liù diǎn. Búguò jīntiān hái yǒudiǎnr shìqing yào zuò, wǒ xiànzài qù mǎi xiē yǐnliào língshí shénme de. Lìngwài, wǒ xiǎng bǎ fángjiān hǎohāor bùzhì yíxià, dàn nǐ zhīdào wǒ zhè fāngmiàn…",
      "Nǚ: Fàngxīn ba, jiāo gěi wǒ hǎo le. Wǒ hěn lèyì zuò zhèxiē.",
      "Nán: Tài hǎo le, zhè shì yàoshi. Yào rén bāngmáng ma?",
      "Nǚ: Bú yòng, wǒ yí ge rén yìngfu de lái.",
      "Wèn: Nán de xiànzài zhǎo nǚ de gàn shénme?",
    ],
    vietnameseMeaning: [
      "Nam: Mai Tử, ngày mai cô có muốn dự buổi gặp mặt nhỏ tôi tổ chức không? Cô có thể làm quen với nhiều bạn mới.",
      "Nữ: Nghe hay đấy, tất nhiên tôi muốn. Mấy giờ bắt đầu?",
      "Nam: Sáu giờ tối. Hôm nay vẫn còn vài việc, giờ tôi đi mua đồ uống, đồ ăn vặt và mấy thứ tương tự. Tôi còn muốn trang trí phòng cho đẹp, nhưng cô biết khoản này tôi…",
      "Nữ: Yên tâm, cứ giao cho tôi. Tôi rất sẵn lòng làm mấy việc này.",
      "Nam: Tuyệt quá, chìa khóa đây. Có cần người giúp không?",
      "Nữ: Không cần, một mình tôi xoay xở được.",
      "Hỏi: Lúc này người đàn ông tìm người phụ nữ để nhờ làm gì?",
    ],
    vocabs: ["结识", "布置"],
    vocabsPinyin: ["jiéshí", "bùzhì"],
    vocabsMeaning: ["Làm quen, kết bạn", "Bố trí, trang trí"],
    explanation: [
      {
        structure:
          "应付得来／应付不来 · Bổ ngữ khả năng diễn tả có hoặc không thể xoay xở với một việc.",
        example: "事情虽然多，我一个人也应付得来。",
        examplePinyin: "Shìqing suīrán duō, wǒ yí ge rén yě yìngfu de lái.",
        exampleMeaning:
          "Tuy có nhiều việc nhưng một mình tôi vẫn xoay xở được.",
      },
    ],
  },
];
