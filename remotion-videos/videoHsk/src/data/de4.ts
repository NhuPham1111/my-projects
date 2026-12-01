import type { HskQuestion } from "../types/hsk.types";

// Giữ import cũ tương thích; code mới dùng trực tiếp module types và utils.
export type { HskLevel, HskExplanation, HskQuestion } from "../types/hsk.types";
export { chineseNumbers, convertChineseNumber } from "../utils/chineseNumbers";

// Dữ liệu câu hỏi Đề 4.
export const hskQuestions: readonly HskQuestion[] = [
  {
    id: "Q01",
    test: 4,
    level: 5,
    audio: "audio/hsk/tinhgiangtinhluyenhsk5/de4/1.01.MP3",
    prompt: "1.1",
    choicePinyin: ["kěndìng", "yíhuò", "fǎnduì", "gǔlì"],
    choices: ["肯定", "疑惑", "反对", "鼓励"],
    choiceMeaning: ["Khẳng định", "Hoài nghi", "Phản đối", "Khích lệ"],
    answer: "疑惑",
    transcript: ["男:我辞职了。", "女:你在开玩笑吧?", "问:女的是什么语气?"],
    pinyin: [
      "Nán: Wǒ cízhí le.",
      "Nǚ: Nǐ zài kāi wánxiào ba?",
      "Wèn: Nǚ de shì shénme yǔqì?",
    ],
    vietnameseMeaning: [
      "Nam: Tôi nghỉ việc rồi.",
      "Nữ: Anh đang đùa đấy à?",
      "Hỏi: Người phụ nữ nói bằng giọng điệu gì?",
    ],
    vocabs: ["辞职", "开玩笑", "语气"],
    vocabsPinyin: ["cízhí", "kāi wánxiào", "yǔqì"],
    vocabsMeaning: ["Nghỉ việc", "Đùa", "Giọng điệu"],
    explanation: [
      {
        structure:
          "你在 + động từ + 吧？ Dùng để đoán người kia đang làm gì và chờ họ xác nhận.",
        example: "你在开玩笑吧？这怎么可能呢？",
        examplePinyin: "Nǐ zài kāi wánxiào ba? Zhè zěnme kěnéng ne?",
        exampleMeaning:
          "Bạn đang đùa đấy à? Sao chuyện này có thể xảy ra được?",
      },
    ],
  },
  {
    id: "Q02",
    test: 4,
    level: 5,
    audio: "audio/hsk/tinhgiangtinhluyenhsk5/de4/1.02.MP3",
    prompt: "1.2",
    choicePinyin: ["hěn jīngcǎi", "hěn kǒngbù", "hěn wúliáo", "kàn bu dǒng"],
    choices: ["很精彩", "很恐怖", "很无聊", "看不懂"],
    choiceMeaning: [
      "Rất hấp dẫn",
      "Rất đáng sợ",
      "Rất nhàm chán",
      "Xem không hiểu",
    ],
    answer: "很恐怖",
    transcript: [
      "男:那部电影不错吧?很刺激吧?",
      "女:什么呀?看得我头发都竖起来了,一夜没敢睡觉。",
      "问:女的觉得那部电影怎么样?",
    ],
    pinyin: [
      "Nán: Nà bù diànyǐng búcuò ba? Hěn cìjī ba?",
      "Nǚ: Shénme ya? Kàn de wǒ tóufa dōu shù qǐlái le, yí yè méi gǎn shuìjiào.",
      "Wèn: Nǚ de juéde nà bù diànyǐng zěnmeyàng?",
    ],
    vietnameseMeaning: [
      "Nam: Bộ phim đó hay đấy chứ? Hồi hộp lắm phải không?",
      "Nữ: Hay gì chứ? Xem mà tôi dựng tóc gáy, cả đêm chẳng dám ngủ.",
      "Hỏi: Người phụ nữ thấy bộ phim đó thế nào?",
    ],
    vocabs: ["刺激", "竖起来", "恐怖"],
    vocabsPinyin: ["cìjī", "shù qǐlái", "kǒngbù"],
    vocabsMeaning: ["Kích thích, hồi hộp", "Dựng lên", "Đáng sợ"],
    explanation: [
      {
        structure:
          "Động từ + 得 + mệnh đề chỉ mức độ hoặc kết quả. Nói rõ hành động gây ra phản ứng gì.",
        example: "这部电影吓得我一夜没睡。",
        examplePinyin: "Zhè bù diànyǐng xià de wǒ yí yè méi shuì.",
        exampleMeaning: "Bộ phim này làm tôi sợ đến mức thức trắng đêm.",
      },
    ],
  },
  {
    id: "Q03",
    test: 4,
    level: 5,
    audio: "audio/hsk/tinhgiangtinhluyenhsk5/de4/1.03.MP3",
    prompt: "1.3",
    choicePinyin: ["bié huīxīn", "bié fàngqì", "bié nánguò", "bié jiāo’ào"],
    choices: ["别灰心", "别放弃", "别难过", "别骄傲"],
    choiceMeaning: [
      "Đừng nản lòng",
      "Đừng bỏ cuộc",
      "Đừng buồn",
      "Đừng kiêu ngạo",
    ],
    answer: "别骄傲",
    transcript: [
      "男:奶奶,我很棒吧,得了第一名!",
      "女:第一是第一,可不能翘尾巴呀!",
      "问:奶奶是什么意思?",
    ],
    pinyin: [
      "Nán: Nǎinai, wǒ hěn bàng ba, dé le dì yī míng!",
      "Nǚ: Dì yī shì dì yī, kě bùnéng qiào wěiba ya!",
      "Wèn: Nǎinai shì shénme yìsi?",
    ],
    vietnameseMeaning: [
      "Nam: Bà ơi, cháu giỏi lắm đúng không? Cháu được hạng nhất!",
      "Nữ: Hạng nhất thì đúng là hạng nhất, nhưng cháu đừng vênh váo nhé!",
      "Hỏi: Bà muốn nói gì?",
    ],
    vocabs: ["第一名", "翘尾巴", "骄傲"],
    vocabsPinyin: ["dì yī míng", "qiào wěiba", "jiāo’ào"],
    vocabsMeaning: ["Hạng nhất", "Vênh váo, tự đắc", "Kiêu ngạo, tự hào"],
    explanation: [
      {
        structure:
          "A 是 A，可…… Công nhận A trước, rồi nêu giới hạn hoặc lời nhắc.",
        example: "赢是赢了，可也不能骄傲。",
        examplePinyin: "Yíng shì yíng le, kě yě bùnéng jiāo’ào.",
        exampleMeaning:
          "Thắng thì đúng là thắng rồi, nhưng cũng không được kiêu ngạo.",
      },
    ],
  },
  {
    id: "Q04",
    test: 4,
    level: 5,
    audio: "audio/hsk/tinhgiangtinhluyenhsk5/de4/1.04.MP3",
    prompt: "1.4",
    choicePinyin: [
      "zhàogù shēngbìng de qīzi",
      "gōngzuò máng, kāi yèchē",
      "bànyè shōushi fángjiān",
      "gēn qīzi chǎojià le",
    ],
    choices: [
      "照顾生病的妻子",
      "工作忙,开夜车",
      "半夜收拾房间",
      "跟妻子吵架了",
    ],
    choiceMeaning: [
      "Chăm sóc vợ bị ốm",
      "Bận việc, phải thức khuya làm",
      "Dọn phòng lúc nửa đêm",
      "Cãi nhau với vợ",
    ],
    answer: "跟妻子吵架了",
    transcript: [
      "女:你这是怎么了?一大早就蔫了。",
      "男:唉,昨晚媳妇跟我怄气,折腾了大半夜,哪容我睡觉呀?",
      "问:男的昨晚怎么了?",
    ],
    pinyin: [
      "Nǚ: Nǐ zhè shì zěnme le? Yí dà zǎo jiù niān le.",
      "Nán: Āi, zuówǎn xífù gēn wǒ òuqì, zhēteng le dà bànyè, nǎ róng wǒ shuìjiào ya?",
      "Wèn: Nán de zuówǎn zěnme le?",
    ],
    vietnameseMeaning: [
      "Nữ: Anh sao thế? Mới sáng sớm đã ủ rũ rồi.",
      "Nam: Haiz, tối qua vợ giận tôi, làm ầm ĩ đến quá nửa đêm. Có để tôi ngủ đâu!",
      "Hỏi: Tối qua người đàn ông gặp chuyện gì?",
    ],
    vocabs: ["蔫", "怄气", "折腾"],
    vocabsPinyin: ["niān", "òuqì", "zhēteng"],
    vocabsMeaning: ["Ủ rũ, thiếu sức sống", "Giận dỗi", "Làm ầm ĩ, quấy đảo"],
    explanation: [
      {
        structure:
          "哪容 + người + động từ？ Câu hỏi tu từ, nhấn mạnh hoàn cảnh hoặc ai đó không cho phép làm việc gì.",
        example: "孩子们吵了一晚上，哪容我睡觉呀？",
        examplePinyin: "Háizimen chǎo le yì wǎnshang, nǎ róng wǒ shuìjiào ya?",
        exampleMeaning: "Lũ trẻ ồn ào cả tối, tôi có ngủ được đâu!",
      },
    ],
  },
  {
    id: "Q05",
    test: 4,
    level: 5,
    audio: "audio/hsk/tinhgiangtinhluyenhsk5/de4/1.05.MP3",
    prompt: "1.5",
    choicePinyin: ["hěn rèzhōng", "bù xiāngxìn", "wúsuǒwèi", "hěn zhòngshì"],
    choices: ["很热衷", "不相信", "无所谓", "很重视"],
    choiceMeaning: [
      "Rất hứng thú",
      "Không tin",
      "Không bận tâm",
      "Rất coi trọng",
    ],
    answer: "无所谓",
    transcript: [
      "男:比赛虽然很艰苦,但红队最后还是赢了。",
      "女:红队赢不赢对我来说都一样。",
      "问:女的对比赛结果怎么样?",
    ],
    pinyin: [
      "Nán: Bǐsài suīrán hěn jiānkǔ, dàn hóngduì zuìhòu háishi yíng le.",
      "Nǚ: Hóngduì yíng bu yíng duì wǒ láishuō dōu yíyàng.",
      "Wèn: Nǚ de duì bǐsài jiéguǒ zěnmeyàng?",
    ],
    vietnameseMeaning: [
      "Nam: Trận đấu tuy rất khó khăn, nhưng cuối cùng đội đỏ vẫn thắng.",
      "Nữ: Đội đỏ thắng hay không thì với tôi cũng như nhau.",
      "Hỏi: Người phụ nữ có thái độ thế nào với kết quả trận đấu?",
    ],
    vocabs: ["艰苦", "对……来说", "无所谓"],
    vocabsPinyin: ["jiānkǔ", "duì…láishuō", "wúsuǒwèi"],
    vocabsMeaning: [
      "Gian khổ, khó khăn",
      "Đối với…",
      "Thế nào cũng được, không bận tâm",
    ],
    explanation: [
      {
        structure:
          "A 不 A，对……来说都一样。 Dùng khi hai khả năng không tạo khác biệt đối với ai đó.",
        example: "下不下雨，对我来说都一样。",
        examplePinyin: "Xià bu xià yǔ, duì wǒ láishuō dōu yíyàng.",
        exampleMeaning: "Mưa hay không thì với tôi cũng như nhau.",
      },
    ],
  },
  {
    id: "Q06",
    test: 4,
    level: 5,
    audio: "audio/hsk/tinhgiangtinhluyenhsk5/de4/1.06.MP3",
    prompt: "1.6",
    choicePinyin: [
      "chángcháng zì xún fánnǎo",
      "zuòshì bú gòu línghuó",
      "cháng zhǎo biérén máfan",
      "zuòshì ài jiǎng dàolǐ",
    ],
    choices: ["常常自寻烦恼", "做事不够灵活", "常找别人麻烦", "做事爱讲道理"],
    choiceMeaning: [
      "Hay tự chuốc phiền não",
      "Làm việc thiếu linh hoạt",
      "Hay gây phiền phức cho người khác",
      "Làm việc hay nói lý lẽ",
    ],
    answer: "做事不够灵活",
    transcript: [
      "男:你们部门刚来的那个高材生不错吧?",
      "女:人是不错,就是太认死理,钻牛角尖。",
      "问:女的认为那个高材生怎么样?",
    ],
    pinyin: [
      "Nán: Nǐmen bùmén gāng lái de nàge gāocáishēng búcuò ba?",
      "Nǚ: Rén shì búcuò, jiùshì tài rèn sǐlǐ, zuān niújiǎojiān.",
      "Wèn: Nǚ de rènwéi nàge gāocáishēng zěnmeyàng?",
    ],
    vietnameseMeaning: [
      "Nam: Cậu sinh viên giỏi mới vào bộ phận các cô khá đấy chứ?",
      "Nữ: Cậu ấy khá thật, chỉ có điều quá cứng nhắc, hay mắc kẹt vào tiểu tiết.",
      "Hỏi: Người phụ nữ nhận xét gì về cậu sinh viên giỏi đó?",
    ],
    vocabs: ["高材生", "认死理", "钻牛角尖"],
    vocabsPinyin: ["gāocáishēng", "rèn sǐlǐ", "zuān niújiǎojiān"],
    vocabsMeaning: [
      "Sinh viên có thành tích xuất sắc",
      "Khăng khăng theo lý lẽ của mình",
      "Sa vào ngõ cụt vì bám chặt tiểu tiết",
    ],
    explanation: [
      {
        structure:
          "A 是 A，就是…… Công nhận một điểm tốt rồi chỉ ra điểm còn hạn chế.",
        example: "办法是不错，就是有点儿费时间。",
        examplePinyin: "Bànfǎ shì búcuò, jiùshì yǒudiǎnr fèi shíjiān.",
        exampleMeaning: "Cách này khá hay, chỉ có điều hơi tốn thời gian.",
      },
    ],
  },
  {
    id: "Q07",
    test: 4,
    level: 5,
    audio: "audio/hsk/tinhgiangtinhluyenhsk5/de4/1.07.MP3",
    prompt: "1.7",
    choicePinyin: [
      "nàixīn shuōfú",
      "fāxiè fènnù",
      "gǔlì chēngzàn",
      "xúnwèn qíngkuàng",
    ],
    choices: ["耐心说服", "发泄愤怒", "鼓励称赞", "询问情况"],
    choiceMeaning: [
      "Kiên nhẫn thuyết phục",
      "Trút cơn tức giận",
      "Động viên và khen ngợi",
      "Hỏi thăm tình hình",
    ],
    answer: "发泄愤怒",
    transcript: [
      "女:你考成这样,让我在单位同事面前怎么抬得起头?",
      "男:你以为我愿意这样呀!",
      "问:女的在干什么?",
    ],
    pinyin: [
      "Nǚ: Nǐ kǎo chéng zhèyàng, ràng wǒ zài dānwèi tóngshì miànqián zěnme tái de qǐ tóu?",
      "Nán: Nǐ yǐwéi wǒ yuànyì zhèyàng ya!",
      "Wèn: Nǚ de zài gàn shénme?",
    ],
    vietnameseMeaning: [
      "Nữ: Con thi ra thế này, bảo mẹ làm sao ngẩng mặt trước đồng nghiệp đây?",
      "Nam: Mẹ tưởng con muốn thế à!",
      "Hỏi: Người phụ nữ đang làm gì?",
    ],
    vocabs: ["抬得起头", "以为", "发泄"],
    vocabsPinyin: ["tái de qǐ tóu", "yǐwéi", "fāxiè"],
    vocabsMeaning: [
      "Có thể ngẩng mặt, giữ thể diện",
      "Tưởng rằng",
      "Trút, xả cảm xúc",
    ],
    explanation: [
      {
        structure:
          "怎么 + động từ + 得起……？ Câu hỏi tu từ, hàm ý khó hoặc không thể làm được. 抬得起头 nghĩa bóng là giữ được thể diện.",
        example: "我做错了事，在同事面前怎么抬得起头？",
        examplePinyin:
          "Wǒ zuò cuò le shì, zài tóngshì miànqián zěnme tái de qǐ tóu?",
        exampleMeaning: "Tôi đã làm sai, còn mặt mũi nào nhìn đồng nghiệp?",
      },
    ],
  },
  {
    id: "Q08",
    test: 4,
    level: 5,
    audio: "audio/hsk/tinhgiangtinhluyenhsk5/de4/1.08.MP3",
    prompt: "1.8",
    choicePinyin: [
      "yòng gùnzi shì huì dǎ sǐ rén de",
      "wǒ bú huì duì nǐ dòngyòng wǔlì",
      "yīnggāi gěi wǒ gǎiguò de jīhuì",
      "fàncuò yīnggāi yǐ jiàoyù wéi zhǔ",
    ],
    choices: [
      "用棍子是会打死人的",
      "我不会对你动用武力",
      "应该给我改过的机会",
      "犯错应该以教育为主",
    ],
    choiceMeaning: [
      "Dùng gậy có thể đánh chết người",
      "Tôi sẽ không dùng vũ lực với cô",
      "Nên cho tôi cơ hội sửa sai",
      "Khi mắc lỗi, nên lấy giáo dục làm chính",
    ],
    answer: "应该给我改过的机会",
    transcript: [
      "女:这事你做不了,还是让小刘去做吧。",
      "男:我犯过错不假,但你也不能一棍子打死呀!",
      "问:男的是什么意思?",
    ],
    pinyin: [
      "Nǚ: Zhè shì nǐ zuò bu liǎo, háishi ràng Xiǎo Liú qù zuò ba.",
      "Nán: Wǒ fànguò cuò bù jiǎ, dàn nǐ yě bùnéng yí gùnzi dǎ sǐ ya!",
      "Wèn: Nán de shì shénme yìsi?",
    ],
    vietnameseMeaning: [
      "Nữ: Việc này anh làm không được đâu. Cứ để Tiểu Lưu làm thì hơn.",
      "Nam: Đúng là tôi từng mắc lỗi, nhưng cô cũng không thể vì thế mà phủ nhận tôi hoàn toàn chứ!",
      "Hỏi: Người đàn ông muốn nói gì?",
    ],
    vocabs: ["犯错", "一棍子打死", "改过"],
    vocabsPinyin: ["fàncuò", "yí gùnzi dǎ sǐ", "gǎiguò"],
    vocabsMeaning: [
      "Mắc lỗi",
      "Phủ nhận hoàn toàn, không cho cơ hội sửa sai",
      "Sửa lỗi",
    ],
    explanation: [
      {
        structure:
          "一棍子打死 · Nghĩa bóng là vì một lỗi mà phủ nhận hoàn toàn một người hoặc một việc.",
        example: "他只是犯了一次错，不能因此把他一棍子打死。",
        examplePinyin:
          "Tā zhǐshì fàn le yí cì cuò, bùnéng yīncǐ bǎ tā yí gùnzi dǎ sǐ.",
        exampleMeaning:
          "Anh ấy chỉ mắc lỗi một lần, không thể vì thế mà phủ nhận anh ấy hoàn toàn.",
      },
    ],
  },
  {
    id: "Q09",
    test: 4,
    level: 5,
    audio: "audio/hsk/tinhgiangtinhluyenhsk5/de4/1.09.MP3",
    prompt: "1.9",
    choicePinyin: ["ānwèi", "shuōfú", "zéguài", "gǔlì"],
    choices: ["安慰", "说服", "责怪", "鼓励"],
    choiceMeaning: ["An ủi", "Thuyết phục", "Trách móc", "Khích lệ"],
    answer: "安慰",
    transcript: [
      "女:如果早点儿发现,他就不会这么早就走了,都怪我!",
      "男:别这样,你也尽力了,我们都能理解。",
      "问:男的在干什么?",
    ],
    pinyin: [
      "Nǚ: Rúguǒ zǎodiǎnr fāxiàn, tā jiù bú huì zhème zǎo jiù zǒu le, dōu guài wǒ!",
      "Nán: Bié zhèyàng, nǐ yě jìnlì le, wǒmen dōu néng lǐjiě.",
      "Wèn: Nán de zài gàn shénme?",
    ],
    vietnameseMeaning: [
      "Nữ: Nếu phát hiện sớm hơn, anh ấy đã không qua đời sớm như vậy. Tất cả là lỗi của tôi!",
      "Nam: Đừng như vậy, cô đã cố hết sức rồi. Chúng tôi đều hiểu.",
      "Hỏi: Người đàn ông đang làm gì?",
    ],
    vocabs: ["走了", "尽力", "安慰"],
    vocabsPinyin: ["zǒu le", "jìnlì", "ānwèi"],
    vocabsMeaning: [
      "Ra đi, cách nói giảm về việc qua đời",
      "Cố hết sức",
      "An ủi",
    ],
    explanation: [
      {
        structure:
          "如果……，就不会……。 Dùng để nêu điều kiện giả định. Khi nói về việc đã xảy ra, có thể diễn tả sự tiếc nuối.",
        example: "如果早点儿出门，我们就不会错过火车了。",
        examplePinyin:
          "Rúguǒ zǎodiǎnr chūmén, wǒmen jiù bú huì cuòguò huǒchē le.",
        exampleMeaning: "Nếu ra khỏi nhà sớm hơn, chúng ta đã không lỡ tàu.",
      },
    ],
  },
  {
    id: "Q10",
    test: 4,
    level: 5,
    audio: "audio/hsk/tinhgiangtinhluyenhsk5/de4/1.10.MP3",
    prompt: "1.10",
    choicePinyin: [
      "xīn guān shàngrèn yídìng yǒu qǐsè",
      "zuò shǒushù cái néng qūchú jíbìng",
      "gāi zhǎo yǒu jīngyàn de yīshēng kàn",
      "yīng cóng gēnběn shàng jiějué wèntí",
    ],
    choices: [
      "新官上任一定有起色",
      "做手术才能祛除疾病",
      "该找有经验的医生看",
      "应从根本上解决问题",
    ],
    choiceMeaning: [
      "Lãnh đạo mới nhậm chức thì tình hình chắc chắn khởi sắc",
      "Phải phẫu thuật mới chữa được bệnh",
      "Nên tìm bác sĩ có kinh nghiệm để khám",
      "Nên giải quyết vấn đề từ gốc",
    ],
    answer: "应从根本上解决问题",
    transcript: [
      "女:希望这新官上任三把火,厂里的状况能有所改观。",
      "男:只是头痛医头,脚痛医脚不行,治标不治本。",
      "问:男的是什么意思?",
    ],
    pinyin: [
      "Nǚ: Xīwàng zhè xīn guān shàngrèn sān bǎ huǒ, chǎng lǐ de zhuàngkuàng néng yǒusuǒ gǎiguān.",
      "Nán: Zhǐshì tóu tòng yī tóu, jiǎo tòng yī jiǎo bù xíng, zhì biāo bú zhì běn.",
      "Wèn: Nán de shì shénme yìsi?",
    ],
    vietnameseMeaning: [
      "Nữ: Mong người quản lý mới mạnh tay cải tổ để tình hình nhà máy được cải thiện.",
      "Nam: Chỗ nào đau thì chỉ chữa chỗ đó là không được. Như thế chỉ chữa ngọn, chưa chữa gốc.",
      "Hỏi: Người đàn ông muốn nói gì?",
    ],
    vocabs: ["新官上任三把火", "改观", "治标不治本"],
    vocabsPinyin: [
      "xīn guān shàngrèn sān bǎ huǒ",
      "gǎiguān",
      "zhì biāo bú zhì běn",
    ],
    vocabsMeaning: [
      "Người mới nhậm chức thường mạnh tay cải tổ",
      "Đổi khác, cải thiện",
      "Chỉ chữa ngọn chứ không chữa gốc",
    ],
    explanation: [
      {
        structure:
          "治标不治本 · Chỉ xử lý biểu hiện bên ngoài mà chưa giải quyết nguyên nhân gốc.",
        example: "只删掉报错信息，还是治标不治本。",
        examplePinyin: "Zhǐ shāndiào bàocuò xìnxī, háishi zhì biāo bú zhì běn.",
        exampleMeaning:
          "Chỉ xóa thông báo lỗi thì vẫn là chữa ngọn chứ chưa chữa gốc.",
      },
    ],
  },
  {
    id: "Q11",
    test: 4,
    level: 5,
    audio: "audio/hsk/tinhgiangtinhluyenhsk5/de4/1.11.MP3",
    prompt: "1.11",
    choicePinyin: [
      "nǚ de gěi nán de sònglǐ",
      "nán de zhíwèi tígāo le",
      "nǚ de qiú nán de bàn shì",
      "nán de hěn shòu rén huānyíng",
    ],
    choices: [
      "女的给男的送礼",
      "男的职位提高了",
      "女的求男的办事",
      "男的很受人欢迎",
    ],
    choiceMeaning: [
      "Người phụ nữ tặng quà cho người đàn ông",
      "Người đàn ông được thăng chức",
      "Người phụ nữ nhờ người đàn ông làm việc",
      "Người đàn ông được nhiều người yêu mến",
    ],
    answer: "男的职位提高了",
    transcript: [
      "女:恭喜高升!是不是送礼的都踏破门了呀?",
      "男:你以为我会吃那一套呀?",
      "问:从对话中我们可以知道什么?",
    ],
    pinyin: [
      "Nǚ: Gōngxǐ gāoshēng! Shì bu shì sònglǐ de dōu tà pò mén le ya?",
      "Nán: Nǐ yǐwéi wǒ huì chī nà yí tào ya?",
      "Wèn: Cóng duìhuà zhōng wǒmen kěyǐ zhīdào shénme?",
    ],
    vietnameseMeaning: [
      "Nữ: Chúc mừng anh thăng chức! Chắc người đến biếu quà đông đến mức giẫm hỏng cửa rồi nhỉ?",
      "Nam: Cô tưởng tôi mắc cái chiêu đó à?",
      "Hỏi: Qua đoạn hội thoại, chúng ta biết được điều gì?",
    ],
    vocabs: ["高升", "踏破门", "吃那一套"],
    vocabsPinyin: ["gāoshēng", "tà pò mén", "chī nà yí tào"],
    vocabsMeaning: [
      "Thăng chức",
      "Đến đông đến mức như giẫm hỏng cửa",
      "Tin hoặc mắc cái chiêu đó",
    ],
    explanation: [
      {
        structure:
          "吃那一套 · Chấp nhận hoặc mắc một chiêu nào đó. 不吃那一套 nghĩa là không bị thuyết phục bởi cách đó.",
        example: "别想用好话骗他，他不吃那一套。",
        examplePinyin: "Bié xiǎng yòng hǎohuà piàn tā, tā bù chī nà yí tào.",
        exampleMeaning:
          "Đừng mong dùng lời ngon ngọt để lừa anh ấy, anh ấy không mắc chiêu đó đâu.",
      },
    ],
  },
  {
    id: "Q12",
    test: 4,
    level: 5,
    audio: "audio/hsk/tinhgiangtinhluyenhsk5/de4/1.12.MP3",
    prompt: "1.12",
    choicePinyin: [
      "zhùyì ānquán",
      "zhùyì shēntǐ",
      "zhùyì yǐnshí",
      "zhùyì jiāotōng",
    ],
    choices: ["注意安全", "注意身体", "注意饮食", "注意交通"],
    choiceMeaning: [
      "Chú ý an toàn",
      "Chú ý sức khỏe",
      "Chú ý ăn uống",
      "Chú ý giao thông",
    ],
    answer: "注意身体",
    transcript: [
      "女:你也悠着点儿吧,你当你还年轻呢!",
      "男:没事儿,我结实着呢!",
      "问:女的提醒男的什么?",
    ],
    pinyin: [
      "Nǚ: Nǐ yě yōuzhe diǎnr ba, nǐ dàng nǐ hái niánqīng ne!",
      "Nán: Méishìr, wǒ jiēshi zhe ne!",
      "Wèn: Nǚ de tíxǐng nán de shénme?",
    ],
    vietnameseMeaning: [
      "Nữ: Ông cũng nên giữ sức một chút, tưởng mình còn trẻ lắm à!",
      "Nam: Không sao đâu, tôi còn khỏe lắm!",
      "Hỏi: Người phụ nữ nhắc người đàn ông điều gì?",
    ],
    vocabs: ["悠着点儿", "结实", "提醒"],
    vocabsPinyin: ["yōuzhe diǎnr", "jiēshi", "tíxǐng"],
    vocabsMeaning: ["Giữ sức, làm vừa phải", "Khỏe, rắn chắc", "Nhắc nhở"],
    explanation: [
      {
        structure:
          "Tính từ + 着呢 · Cách nói khẩu ngữ để nhấn mạnh mức độ của một trạng thái.",
        example: "放心，这条路宽着呢！",
        examplePinyin: "Fàngxīn, zhè tiáo lù kuān zhe ne!",
        exampleMeaning: "Yên tâm, con đường này rộng lắm!",
      },
    ],
  },
  {
    id: "Q13",
    test: 4,
    level: 5,
    audio: "audio/hsk/tinhgiangtinhluyenhsk5/de4/1.13.MP3",
    prompt: "1.13",
    choicePinyin: [
      "jīngcháng dǎmà",
      "fàngrèn bù guǎn",
      "qīwàng hěn gāo",
      "bù wén bú wèn",
    ],
    choices: ["经常打骂", "放任不管", "期望很高", "不闻不问"],
    choiceMeaning: [
      "Thường xuyên đánh mắng",
      "Mặc kệ, không quản",
      "Đặt kỳ vọng rất cao",
      "Không hỏi han, không quan tâm",
    ],
    answer: "期望很高",
    transcript: [
      "男:最近我给儿子请了个家教,一定要让他考上清华。",
      "女:你可真是望子成龙啊!",
      "问:男的对孩子怎么样?",
    ],
    pinyin: [
      "Nán: Zuìjìn wǒ gěi érzi qǐng le ge jiājiào, yídìng yào ràng tā kǎoshàng Qīnghuá.",
      "Nǚ: Nǐ kě zhēn shì wàng zǐ chéng lóng a!",
      "Wèn: Nán de duì háizi zěnmeyàng?",
    ],
    vietnameseMeaning: [
      "Nam: Gần đây tôi thuê gia sư cho con trai. Nhất định phải giúp nó thi đỗ Đại học Thanh Hoa.",
      "Nữ: Anh đúng là mong con thành tài thật đấy!",
      "Hỏi: Người đàn ông có thái độ thế nào với con?",
    ],
    vocabs: ["家教", "考上", "望子成龙"],
    vocabsPinyin: ["jiājiào", "kǎoshàng", "wàng zǐ chéng lóng"],
    vocabsMeaning: ["Gia sư", "Thi đỗ", "Mong con thành tài"],
    explanation: [
      {
        structure:
          "望子成龙 · Thành ngữ chỉ cha mẹ mong con thành tài và đạt được thành tựu.",
        example: "父母望子成龙，也应该尊重孩子的选择。",
        examplePinyin:
          "Fùmǔ wàng zǐ chéng lóng, yě yīnggāi zūnzhòng háizi de xuǎnzé.",
        exampleMeaning:
          "Cha mẹ mong con thành tài cũng nên tôn trọng lựa chọn của con.",
      },
    ],
  },
  {
    id: "Q14",
    test: 4,
    level: 5,
    audio: "audio/hsk/tinhgiangtinhluyenhsk5/de4/1.14.MP3",
    prompt: "1.14",
    choicePinyin: [
      "tā bú yuànyì qǐng “wǒ” chīfàn",
      "tā shì gùyì duǒzhe “wǒ” de",
      "“wǒ” méiyǒu qǐng tā chīguò fàn",
      "“wǒ” bú yuànyì qǐng tā chīfàn",
    ],
    choices: [
      "他不愿意请“我”吃饭",
      "他是故意躲着“我”的",
      "“我”没有请他吃过饭",
      "“我”不愿意请他吃饭",
    ],
    choiceMeaning: [
      "Anh ấy không muốn mời tôi ăn cơm",
      "Anh ấy cố tình tránh mặt tôi",
      "Tôi chưa từng mời anh ấy ăn cơm",
      "Tôi không muốn mời anh ấy ăn cơm",
    ],
    answer: "他是故意躲着“我”的",
    transcript: [
      "女:要不你再去他家试试?",
      "男:还让我去呀?我都吃了两回闭门羹了!",
      "问:男的是什么意思?",
    ],
    pinyin: [
      "Nǚ: Yàobù nǐ zài qù tā jiā shìshi?",
      "Nán: Hái ràng wǒ qù ya? Wǒ dōu chī le liǎng huí bìmén gēng le!",
      "Wèn: Nán de shì shénme yìsi?",
    ],
    vietnameseMeaning: [
      "Nữ: Hay anh thử đến nhà anh ấy lần nữa xem?",
      "Nam: Còn bảo tôi đi nữa à? Tôi đã bị từ chối tiếp hai lần rồi!",
      "Hỏi: Người đàn ông muốn nói gì?",
    ],
    vocabs: ["要不", "吃闭门羹", "故意"],
    vocabsPinyin: ["yàobù", "chī bìmén gēng", "gùyì"],
    vocabsMeaning: ["Hay là…", "Đến gặp nhưng bị từ chối tiếp", "Cố ý"],
    explanation: [
      {
        structure:
          "吃闭门羹 · Đến gặp ai đó nhưng bị từ chối tiếp hoặc không được cho vào.",
        example: "我去找他谈合作，结果吃了闭门羹。",
        examplePinyin: "Wǒ qù zhǎo tā tán hézuò, jiéguǒ chī le bìmén gēng.",
        exampleMeaning:
          "Tôi đến gặp anh ấy để bàn chuyện hợp tác, kết quả là bị từ chối tiếp.",
      },
    ],
  },
  {
    id: "Q15",
    test: 4,
    level: 5,
    audio: "audio/hsk/tinhgiangtinhluyenhsk5/de4/1.15.MP3",
    prompt: "1.15",
    choicePinyin: ["zǒu cuò lù", "chū yìwài", "nào máodùn", "chūfā wǎn"],
    choices: ["走错路", "出意外", "闹矛盾", "出发晚"],
    choiceMeaning: [
      "Đi nhầm đường",
      "Gặp chuyện bất ngờ",
      "Xảy ra mâu thuẫn",
      "Khởi hành muộn",
    ],
    answer: "出意外",
    transcript: [
      "女:怎么这个时候才到?都急死人了!",
      "男:本来挺顺的,谁想到中间出了岔子。",
      "问:男的为什么来晚了?",
    ],
    pinyin: [
      "Nǚ: Zěnme zhège shíhou cái dào? Dōu jí sǐ rén le!",
      "Nán: Běnlái tǐng shùn de, shéi xiǎngdào zhōngjiān chū le chàzi.",
      "Wèn: Nán de wèishénme lái wǎn le?",
    ],
    vietnameseMeaning: [
      "Nữ: Sao giờ này anh mới đến? Tôi sốt ruột chết đi được!",
      "Nam: Ban đầu mọi chuyện khá suôn sẻ, ai ngờ giữa chừng lại xảy ra trục trặc.",
      "Hỏi: Vì sao người đàn ông đến muộn?",
    ],
    vocabs: ["急死人", "挺顺", "出岔子"],
    vocabsPinyin: ["jí sǐ rén", "tǐng shùn", "chū chàzi"],
    vocabsMeaning: ["Sốt ruột chết đi được", "Khá suôn sẻ", "Xảy ra trục trặc"],
    explanation: [
      {
        structure:
          "本来……，谁想到…… Dùng khi tình hình ban đầu đang như dự tính thì một việc bất ngờ xảy ra.",
        example: "本来一切都很顺利，谁想到半路上车坏了。",
        examplePinyin:
          "Běnlái yíqiè dōu hěn shùnlì, shéi xiǎngdào bànlù shang chē huài le.",
        exampleMeaning:
          "Ban đầu mọi chuyện đều suôn sẻ, ai ngờ xe lại hỏng giữa đường.",
      },
    ],
  },
  {
    id: "Q16",
    test: 4,
    level: 5,
    audio: "audio/hsk/tinhgiangtinhluyenhsk5/de4/1.16.MP3",
    prompt: "1.16",
    choicePinyin: ["xiūxi", "bǎonuǎn", "chīfàn", "shuìjiào"],
    choices: ["休息", "保暖", "吃饭", "睡觉"],
    choiceMeaning: ["Nghỉ ngơi", "Giữ ấm", "Ăn cơm", "Đi ngủ"],
    answer: "保暖",
    transcript: [
      "女:瞧你,打喷嚏了吧?快把外套穿上。",
      "男:没事儿,可能是昨晚着凉了。",
      "问:女的觉得男的现在需要什么?",
    ],
    pinyin: [
      "Nǚ: Qiáo nǐ, dǎ pēntì le ba? Kuài bǎ wàitào chuān shàng.",
      "Nán: Méishìr, kěnéng shì zuówǎn zháoliáng le.",
      "Wèn: Nǚ de juéde nán de xiànzài xūyào shénme?",
    ],
    vietnameseMeaning: [
      "Nữ: Xem anh kìa, hắt hơi rồi đấy. Mau mặc áo khoác vào.",
      "Nam: Không sao đâu, có lẽ tối qua tôi bị nhiễm lạnh.",
      "Hỏi: Người phụ nữ nghĩ bây giờ người đàn ông cần gì?",
    ],
    vocabs: ["打喷嚏", "着凉", "保暖"],
    vocabsPinyin: ["dǎ pēntì", "zháoliáng", "bǎonuǎn"],
    vocabsMeaning: ["Hắt hơi", "Nhiễm lạnh", "Giữ ấm"],
    explanation: [
      {
        structure:
          "把 + vật + động từ + bổ ngữ kết quả. Nhấn mạnh vật ở trạng thái nào sau hành động, như 穿上 là mặc vào.",
        example: "外面很冷，出门前把外套穿上。",
        examplePinyin: "Wàimiàn hěn lěng, chūmén qián bǎ wàitào chuān shàng.",
        exampleMeaning:
          "Bên ngoài rất lạnh, hãy mặc áo khoác trước khi ra ngoài.",
      },
    ],
  },
  {
    id: "Q17",
    test: 4,
    level: 5,
    audio: "audio/hsk/tinhgiangtinhluyenhsk5/de4/1.17.MP3",
    prompt: "1.17",
    choicePinyin: [
      "yǒu rén yào líhūn",
      "yǒu rén chēng sǐ le",
      "yǒu rén bìng sǐ le",
      "yǒu rén lái jiè qián",
    ],
    choices: ["有人要离婚", "有人撑死了", "有人病死了", "有人来借钱"],
    choiceMeaning: [
      "Có người sắp ly hôn",
      "Có người ăn no đến chết",
      "Có người chết vì bệnh",
      "Có người đến vay tiền",
    ],
    answer: "有人要离婚",
    transcript: [
      "女:这风风雨雨20年都走过来了,生活好起来了,日子却过不下去了。",
      "男:我看就是吃饱了撑的,被几个臭钱烧的。",
      "问:可能发生了什么事?",
    ],
    pinyin: [
      "Nǚ: Zhè fēngfēngyǔyǔ èrshí nián dōu zǒu guòlái le, shēnghuó hǎo qǐlái le, rìzi què guò bu xiàqù le.",
      "Nán: Wǒ kàn jiù shì chī bǎo le chēng de, bèi jǐ ge chòu qián shāo de.",
      "Wèn: Kěnéng fāshēng le shénme shì?",
    ],
    vietnameseMeaning: [
      "Nữ: Hai mươi năm sóng gió cũng đã vượt qua. Đời sống khá lên rồi mà lại không thể sống tiếp với nhau.",
      "Nam: Theo tôi, chẳng qua là no đủ rồi sinh chuyện, có tí tiền lại đâm ra thế.",
      "Hỏi: Có thể đã xảy ra chuyện gì?",
    ],
    vocabs: ["风风雨雨", "过不下去", "吃饱了撑的"],
    vocabsPinyin: ["fēngfēngyǔyǔ", "guò bu xiàqù", "chī bǎo le chēng de"],
    vocabsMeaning: [
      "Những sóng gió, thăng trầm",
      "Không thể sống tiếp như vậy",
      "No đủ rồi sinh chuyện, cách nói trách móc",
    ],
    explanation: [
      {
        structure:
          "过不下去 · Động từ + 不下去 diễn tả không thể tiếp tục một việc hoặc một trạng thái.",
        example: "如果天天吵架，这日子就过不下去了。",
        examplePinyin: "Rúguǒ tiāntiān chǎojià, zhè rìzi jiù guò bu xiàqù le.",
        exampleMeaning:
          "Nếu ngày nào cũng cãi nhau thì không thể tiếp tục sống như vậy được.",
      },
    ],
  },
  {
    id: "Q18",
    test: 4,
    level: 5,
    audio: "audio/hsk/tinhgiangtinhluyenhsk5/de4/1.18.MP3",
    prompt: "1.18",
    choicePinyin: [
      "dà chǎo dà rǎng",
      "shīqù yìshí",
      "tóunǎo hútu",
      "bù zhī fēncùn",
    ],
    choices: ["大吵大嚷", "失去意识", "头脑糊涂", "不知分寸"],
    choiceMeaning: [
      "La lối om sòm",
      "Mất ý thức",
      "Đầu óc hồ đồ",
      "Không biết chừng mực",
    ],
    answer: "不知分寸",
    transcript: [
      "男:妹妹,子军对你好吗?",
      "女:平时对我挺好的,就是一喝酒就犯浑,不知轻重,管不住自己!",
      "问:子军一喝酒就怎么样?",
    ],
    pinyin: [
      "Nán: Mèimei, Zǐjūn duì nǐ hǎo ma?",
      "Nǚ: Píngshí duì wǒ tǐng hǎo de, jiùshì yì hē jiǔ jiù fànhún, bù zhī qīngzhòng, guǎn bu zhù zìjǐ!",
      "Wèn: Zǐjūn yì hē jiǔ jiù zěnmeyàng?",
    ],
    vietnameseMeaning: [
      "Nam: Em gái, Tử Quân đối xử với em có tốt không?",
      "Nữ: Bình thường anh ấy đối xử với em khá tốt. Chỉ có điều cứ uống rượu là hành xử bừa bãi, không biết chừng mực, chẳng tự kiềm chế được!",
      "Hỏi: Tử Quân cứ uống rượu vào thì thế nào?",
    ],
    vocabs: ["犯浑", "不知轻重", "不知分寸"],
    vocabsPinyin: ["fànhún", "bù zhī qīngzhòng", "bù zhī fēncùn"],
    vocabsMeaning: [
      "Hành xử bừa bãi, thiếu suy nghĩ",
      "Không biết nặng nhẹ",
      "Không biết chừng mực",
    ],
    explanation: [
      {
        structure:
          "一……就…… Diễn tả kết quả xảy ra ngay hoặc lặp lại mỗi khi có điều kiện đó.",
        example: "他一着急就说得特别快。",
        examplePinyin: "Tā yì zháojí jiù shuō de tèbié kuài.",
        exampleMeaning: "Cứ hễ sốt ruột là anh ấy nói rất nhanh.",
      },
    ],
  },
  {
    id: "Q19",
    test: 4,
    level: 5,
    audio: "audio/hsk/tinhgiangtinhluyenhsk5/de4/1.19.MP3",
    prompt: "1.19",
    choicePinyin: ["píqi", "xuélì", "wàimào", "zhíyè"],
    choices: ["脾气", "学历", "外貌", "职业"],
    choiceMeaning: [
      "Tính khí",
      "Trình độ học vấn",
      "Ngoại hình",
      "Nghề nghiệp",
    ],
    answer: "外貌",
    transcript: [
      "女:儿子,这回见的这女孩怎么样?你赵阿姨说,这姑娘可能干了。",
      "男:工作、性格都不错,还是本科毕业,就是长相真不怎么样。",
      "问:男的对女孩哪方面不满意?",
    ],
    pinyin: [
      "Nǚ: Érzi, zhè huí jiàn de zhè nǚhái zěnmeyàng? Nǐ Zhào āyí shuō, zhè gūniang kě nénggàn le.",
      "Nán: Gōngzuò, xìnggé dōu búcuò, hái shì běnkē bìyè, jiùshì zhǎngxiàng zhēn bù zěnmeyàng.",
      "Wèn: Nán de duì nǚhái nǎ fāngmiàn bù mǎnyì?",
    ],
    vietnameseMeaning: [
      "Nữ: Con trai, cô gái con gặp lần này thế nào? Dì Triệu bảo cô ấy rất tháo vát.",
      "Nam: Công việc và tính cách đều ổn, lại tốt nghiệp đại học. Chỉ có điều ngoại hình thật sự không có gì nổi bật.",
      "Hỏi: Người đàn ông không hài lòng về mặt nào của cô gái?",
    ],
    vocabs: ["能干", "本科", "长相"],
    vocabsPinyin: ["nénggàn", "běnkē", "zhǎngxiàng"],
    vocabsMeaning: [
      "Tháo vát, có năng lực",
      "Bậc đại học",
      "Diện mạo, vẻ ngoài",
    ],
    explanation: [
      {
        structure:
          "可 + tính từ + 了 · Nhấn mạnh đặc điểm. Trong 这姑娘可能干了, tách 可 + 能干 + 了, nghĩa là cô gái này rất tháo vát.",
        example: "别看她年轻，她做事可干练了。",
        examplePinyin: "Bié kàn tā niánqīng, tā zuòshì kě gànliàn le.",
        exampleMeaning: "Đừng thấy cô ấy còn trẻ, cô ấy làm việc rất tháo vát.",
      },
    ],
  },
  {
    id: "Q20",
    test: 4,
    level: 5,
    audio: "audio/hsk/tinhgiangtinhluyenhsk5/de4/1.20.MP3",
    prompt: "1.20",
    choicePinyin: [
      "héhǎo rú chū",
      "gèxìng jiānqiáng",
      "hù bù xiāngràng",
      "guānxì hémù",
    ],
    choices: ["和好如初", "个性坚强", "互不相让", "关系和睦"],
    choiceMeaning: [
      "Làm hòa như trước",
      "Tính cách mạnh mẽ",
      "Không ai chịu nhường ai",
      "Quan hệ hòa thuận",
    ],
    answer: "互不相让",
    transcript: [
      "女:他们俩也真是,这一个公司的,低头不见抬头见的,何苦呢?你快去劝劝吧。",
      "男:他们俩是针尖儿对麦芒儿,我哪劝得了呀?",
      "问:他们俩怎么了?",
    ],
    pinyin: [
      "Nǚ: Tāmen liǎ yě zhēn shì, zhè yí ge gōngsī de, dī tóu bú jiàn tái tóu jiàn de, hékǔ ne? Nǐ kuài qù quànquan ba.",
      "Nán: Tāmen liǎ shì zhēnjiānr duì màimángr, wǒ nǎ quàn de liǎo ya?",
      "Wèn: Tāmen liǎ zěnme le?",
    ],
    vietnameseMeaning: [
      "Nữ: Hai người đó thật là. Cùng công ty, ngày nào cũng chạm mặt, cần gì phải làm khổ nhau thế? Anh mau đi khuyên họ đi.",
      "Nam: Hai người họ đối chọi nhau, chẳng ai chịu nhường. Tôi khuyên sao nổi?",
      "Hỏi: Hai người họ có chuyện gì?",
    ],
    vocabs: ["低头不见抬头见", "针尖儿对麦芒儿", "劝"],
    vocabsPinyin: [
      "dī tóu bú jiàn tái tóu jiàn",
      "zhēnjiānr duì màimángr",
      "quàn",
    ],
    vocabsMeaning: [
      "Thường xuyên chạm mặt",
      "Đối chọi gay gắt, chẳng ai nhường ai",
      "Khuyên can",
    ],
    explanation: [
      {
        structure:
          "针尖儿对麦芒儿 · Chỉ hai bên đối chọi gay gắt, bên nào cũng không chịu nhường.",
        example: "他们一谈到这件事就针尖儿对麦芒儿，谁也不让谁。",
        examplePinyin:
          "Tāmen yì tán dào zhè jiàn shì jiù zhēnjiānr duì màimángr, shéi yě bú ràng shéi.",
        exampleMeaning:
          "Hễ nói đến chuyện này là họ đối chọi gay gắt, chẳng ai nhường ai.",
      },
    ],
  },
];
