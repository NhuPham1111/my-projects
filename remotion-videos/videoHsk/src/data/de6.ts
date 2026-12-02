import type { HskQuestion } from "../types/hsk.types";

export const hskQuestions: readonly HskQuestion[] = [
  {
    id: "Q01",
    test: 6,
    level: 5,
    audio: "audio/hsk/tinhgiangtinhluyenhsk5/de6/1.01.MP3",
    prompt: "1.1",
    choicePinyin: ["huáiyí", "zànshǎng", "xīnxǐ", "xìnrèn"],
    choices: ["怀疑", "赞赏", "欣喜", "信任"],
    choiceMeaning: ["Hoài nghi", "Tán thưởng", "Vui mừng", "Tin tưởng"],
    answer: "怀疑",
    transcript: [
      "男:妈,您和我爸都歇着,我给你们露一手,保证你们吃了这顿想下顿。",
      "女:儿子,别把牛皮吹破了。",
      "问:女的是什么态度?",
    ],
    pinyin: [
      "Nán: Mā, nín hé wǒ bà dōu xiēzhe, wǒ gěi nǐmen lòu yì shǒu, bǎozhèng nǐmen chī le zhè dùn xiǎng xià dùn.",
      "Nǚ: Érzi, bié bǎ niúpí chuī pò le.",
      "Wèn: Nǚ de shì shénme tàidù?",
    ],
    vietnameseMeaning: [
      "Nam: Mẹ ơi, bố mẹ cứ nghỉ đi, con trổ tài cho bố mẹ xem. Đảm bảo ăn bữa này lại muốn ăn bữa sau.",
      "Nữ: Con trai, đừng có khoác lác quá đấy.",
      "Hỏi: Người phụ nữ có thái độ gì?",
    ],
    vocabs: ["露一手", "吹牛皮"],
    vocabsPinyin: ["lòu yì shǒu", "chuī niúpí"],
    vocabsMeaning: ["Trổ tài", "Khoác lác"],
    explanation: [
      {
        structure: "露一手 · Trổ tài để người khác thấy khả năng của mình.",
        example: "今天轮到我做饭，让我给你们露一手。",
        examplePinyin:
          "Jīntiān lúndào wǒ zuòfàn, ràng wǒ gěi nǐmen lòu yì shǒu.",
        exampleMeaning:
          "Hôm nay đến lượt tôi nấu, để tôi trổ tài cho mọi người xem.",
      },
    ],
  },
  {
    id: "Q02",
    test: 6,
    level: 5,
    audio: "audio/hsk/tinhgiangtinhluyenhsk5/de6/1.02.MP3",
    prompt: "1.2",
    choicePinyin: [
      "tāmen hé de lái",
      "tā fàn zuò de hǎo",
      "tā fēicháng néng chī",
      "tāmen tán bu lái",
    ],
    choices: ["他们合得来", "他饭做得好", "他非常能吃", "他们谈不来"],
    choiceMeaning: [
      "Hai người hợp nhau",
      "Anh ấy nấu ăn giỏi",
      "Anh ấy ăn rất khỏe",
      "Hai người nói chuyện không hợp",
    ],
    answer: "他们合得来",
    transcript: [
      "女:这个同屋怎么样?",
      "男:比较对我的胃口。",
      "问:男的是什么意思?",
    ],
    pinyin: [
      "Nǚ: Zhège tóngwū zěnmeyàng?",
      "Nán: Bǐjiào duì wǒ de wèikǒu.",
      "Wèn: Nán de shì shénme yìsi?",
    ],
    vietnameseMeaning: [
      "Nữ: Bạn cùng phòng này thế nào?",
      "Nam: Khá hợp gu tôi.",
      "Hỏi: Người đàn ông có ý gì?",
    ],
    vocabs: ["同屋", "合得来"],
    vocabsPinyin: ["tóngwū", "hé de lái"],
    vocabsMeaning: ["Bạn cùng phòng", "Hợp nhau"],
    explanation: [
      {
        structure:
          "对某人的胃口 · Nghĩa đen là hợp khẩu vị, nghĩa bóng là hợp sở thích hoặc hợp gu.",
        example: "这本小说很对我的胃口。",
        examplePinyin: "Zhè běn xiǎoshuō hěn duì wǒ de wèikǒu.",
        exampleMeaning: "Cuốn tiểu thuyết này rất hợp gu tôi.",
      },
    ],
  },
  {
    id: "Q03",
    test: 6,
    level: 5,
    audio: "audio/hsk/tinhgiangtinhluyenhsk5/de6/1.03.MP3",
    prompt: "1.3",
    choicePinyin: ["shuōfú", "gǔlì", "xúnwèn", "jiàoxun"],
    choices: ["说服", "鼓励", "询问", "教训"],
    choiceMeaning: ["Thuyết phục", "Khích lệ", "Hỏi han", "Dạy dỗ"],
    answer: "说服",
    transcript: [
      "男:我明天就去他们公司,让领导给评评理!",
      "女:你说你一把年纪了,犯得着跟一个孩子生气吗?",
      "问:女的在干什么?",
    ],
    pinyin: [
      "Nán: Wǒ míngtiān jiù qù tāmen gōngsī, ràng lǐngdǎo gěi píngping lǐ!",
      "Nǚ: Nǐ shuō nǐ yì bǎ niánjì le, fàn de zháo gēn yí ge háizi shēngqì ma?",
      "Wèn: Nǚ de zài gàn shénme?",
    ],
    vietnameseMeaning: [
      "Nam: Mai tôi sẽ đến công ty họ, nhờ lãnh đạo phân xử!",
      "Nữ: Anh từng này tuổi rồi, có đáng phải giận một đứa trẻ không?",
      "Hỏi: Người phụ nữ đang làm gì?",
    ],
    vocabs: ["评理", "一把年纪"],
    vocabsPinyin: ["pínglǐ", "yì bǎ niánjì"],
    vocabsMeaning: ["Phân xử đúng sai", "Đã lớn tuổi"],
    explanation: [
      {
        structure:
          "犯得着……吗？ · Câu hỏi tu từ, hàm ý việc đó không đáng làm.",
        example: "为这点小事，犯得着跟他吵吗？",
        examplePinyin: "Wèi zhè diǎn xiǎoshì, fàn de zháo gēn tā chǎo ma?",
        exampleMeaning:
          "Có đáng phải cãi nhau với anh ấy vì chút chuyện nhỏ này không?",
      },
    ],
  },
  {
    id: "Q04",
    test: 6,
    level: 5,
    audio: "audio/hsk/tinhgiangtinhluyenhsk5/de6/1.04.MP3",
    prompt: "1.4",
    choicePinyin: [
      "gòuwù qián yīng shènzhòng kǎolǜ",
      "huò bǐ sān jiā fēicháng zhòngyào",
      "yīnggāi ràng qián huā de zhíde",
      "hǎo dāo jiàqian zìrán jiù gāo",
    ],
    choices: [
      "购物前应慎重考虑",
      "货比三家非常重要",
      "应该让钱花得值得",
      "好刀价钱自然就高",
    ],
    choiceMeaning: [
      "Nên cân nhắc kỹ trước khi mua",
      "So sánh hàng ở nhiều nơi rất quan trọng",
      "Nên tiêu tiền sao cho đáng",
      "Dao tốt thì giá đương nhiên cao",
    ],
    answer: "应该让钱花得值得",
    transcript: [
      "女:我买几件衣服你就心疼了?",
      "男:为什么不把钱用在刀刃上呢?",
      "问:男的是什么意思?",
    ],
    pinyin: [
      "Nǚ: Wǒ mǎi jǐ jiàn yīfu nǐ jiù xīnténg le?",
      "Nán: Wèishénme bù bǎ qián yòng zài dāorèn shang ne?",
      "Wèn: Nán de shì shénme yìsi?",
    ],
    vietnameseMeaning: [
      "Nữ: Em mới mua vài bộ quần áo mà anh đã tiếc tiền à?",
      "Nam: Sao không dùng tiền vào việc thật sự cần thiết?",
      "Hỏi: Người đàn ông có ý gì?",
    ],
    vocabs: ["心疼", "刀刃"],
    vocabsPinyin: ["xīnténg", "dāorèn"],
    vocabsMeaning: ["Xót, tiếc", "Lưỡi dao, nghĩa bóng là chỗ then chốt"],
    explanation: [
      {
        structure:
          "把钱用在刀刃上 · Dành tiền cho việc quan trọng hoặc cần thiết nhất.",
        example: "预算有限，得把钱用在刀刃上。",
        examplePinyin: "Yùsuàn yǒuxiàn, děi bǎ qián yòng zài dāorèn shang.",
        exampleMeaning:
          "Ngân sách có hạn, phải dùng tiền vào đúng việc cần nhất.",
      },
    ],
  },
  {
    id: "Q05",
    test: 6,
    level: 5,
    audio: "audio/hsk/tinhgiangtinhluyenhsk5/de6/1.05.MP3",
    prompt: "1.5",
    choicePinyin: [
      "bān dào xīn de zhùchù",
      "quánjiā wàichū lǚxíng",
      "yìzhí dāi zài jiā lǐ",
      "ānpái jiārén lǚxíng",
    ],
    choices: ["搬到新的住处", "全家外出旅行", "一直待在家里", "安排家人旅行"],
    choiceMeaning: [
      "Chuyển đến chỗ ở mới",
      "Cả nhà đi du lịch",
      "Ở nhà suốt",
      "Sắp xếp chuyến đi cho người nhà",
    ],
    answer: "全家外出旅行",
    transcript: [
      "男:遇到较长假期,你一般会怎么安排呢?",
      "女:每年放寒假或暑假的时候,我们都会举家出游。",
      "问:遇到较长假期,女的一般怎么过?",
    ],
    pinyin: [
      "Nán: Yùdào jiào cháng jiàqī, nǐ yìbān huì zěnme ānpái ne?",
      "Nǚ: Měi nián fàng hánjià huò shǔjià de shíhou, wǒmen dōu huì jǔjiā chūyóu.",
      "Wèn: Yùdào jiào cháng jiàqī, nǚ de yìbān zěnme guò?",
    ],
    vietnameseMeaning: [
      "Nam: Có kỳ nghỉ dài thì cô thường sắp xếp thế nào?",
      "Nữ: Năm nào đến kỳ nghỉ đông hoặc hè, cả nhà tôi cũng đi chơi xa.",
      "Hỏi: Người phụ nữ thường làm gì trong kỳ nghỉ dài?",
    ],
    vocabs: ["寒假", "举家出游"],
    vocabsPinyin: ["hánjià", "jǔjiā chūyóu"],
    vocabsMeaning: ["Kỳ nghỉ đông", "Cả gia đình đi du lịch"],
    explanation: [
      {
        structure:
          "每逢……，都…… · Nêu một việc thường lặp lại mỗi khi đến dịp nào đó.",
        example: "每逢长假，我们都举家出游。",
        examplePinyin: "Měiféng chángjià, wǒmen dōu jǔjiā chūyóu.",
        exampleMeaning: "Cứ đến kỳ nghỉ dài là cả nhà tôi đi du lịch.",
      },
    ],
  },
  {
    id: "Q06",
    test: 6,
    level: 5,
    audio: "audio/hsk/tinhgiangtinhluyenhsk5/de6/1.06.MP3",
    prompt: "1.6",
    choicePinyin: ["qínggǎn", "nénglì", "pǐnzhì", "jīngjì"],
    choices: ["情感", "能力", "品质", "经济"],
    choiceMeaning: ["Tình cảm", "Năng lực", "Phẩm chất", "Kinh tế"],
    answer: "品质",
    transcript: [
      "男:在人与人的交往中,你觉得什么最重要?",
      "女:诚实。其次就是有责任心,讲诚信,这样的人才值得信任。",
      "问:女的重视朋友的什么方面?",
    ],
    pinyin: [
      "Nán: Zài rén yǔ rén de jiāowǎng zhōng, nǐ juéde shénme zuì zhòngyào?",
      "Nǚ: Chéngshí. Qícì jiùshì yǒu zérènxīn, jiǎng chéngxìn, zhèyàng de rén cái zhíde xìnrèn.",
      "Wèn: Nǚ de zhòngshì péngyou de shénme fāngmiàn?",
    ],
    vietnameseMeaning: [
      "Nam: Trong giao tiếp giữa người với người, cô thấy điều gì quan trọng nhất?",
      "Nữ: Sự trung thực. Kế đến là có trách nhiệm và giữ chữ tín. Người như vậy mới đáng tin.",
      "Hỏi: Người phụ nữ coi trọng mặt nào ở bạn bè?",
    ],
    vocabs: ["责任心", "诚信"],
    vocabsPinyin: ["zérènxīn", "chéngxìn"],
    vocabsMeaning: ["Tinh thần trách nhiệm", "Trung thực và giữ chữ tín"],
    explanation: [
      {
        structure:
          "……才值得…… · Nhấn mạnh điều kiện để một người hay việc xứng đáng được đánh giá theo cách nào đó.",
        example: "守信用的人才值得信任。",
        examplePinyin: "Shǒu xìnyòng de rén cái zhíde xìnrèn.",
        exampleMeaning: "Người giữ chữ tín mới đáng tin.",
      },
    ],
  },
  {
    id: "Q07",
    test: 6,
    level: 5,
    audio: "audio/hsk/tinhgiangtinhluyenhsk5/de6/1.07.MP3",
    prompt: "1.7",
    choicePinyin: [
      "fùmǔ guòfèn nì’ài érzi",
      "érzi shēng zhòngbìng qiǎngjiù zhōng",
      "tāmen de érzi chuǎng le huò",
      "fùmǔ tǎnhù fàncuò érzi",
    ],
    choices: [
      "父母过分溺爱儿子",
      "儿子生重病抢救中",
      "他们的儿子闯了祸",
      "父母袒护犯错儿子",
    ],
    choiceMeaning: [
      "Cha mẹ nuông chiều con trai quá mức",
      "Con trai bị bệnh nặng và đang cấp cứu",
      "Con trai họ gây chuyện",
      "Cha mẹ bênh con trai phạm lỗi",
    ],
    answer: "他们的儿子闯了祸",
    transcript: [
      "女:老王,你赶快拿个主意呀!等公安局找上门就晚了,你得救救儿子呀!",
      "男:我不管,还不都是你给惯得!也该让他吃吃苦头了。",
      "问:从对话中我们可以知道什么?",
    ],
    pinyin: [
      "Nǚ: Lǎo Wáng, nǐ gǎnkuài ná ge zhǔyi ya! Děng gōng’ānjú zhǎo shàng mén jiù wǎn le, nǐ děi jiùjiu érzi ya!",
      "Nán: Wǒ bù guǎn, hái bù dōu shì nǐ gěi guàn de! Yě gāi ràng tā chīchi kǔtou le.",
      "Wèn: Cóng duìhuà zhōng wǒmen kěyǐ zhīdào shénme?",
    ],
    vietnameseMeaning: [
      "Nữ: Ông Vương, mau nghĩ cách đi! Đợi công an tìm đến tận nhà thì muộn mất, ông phải cứu con chứ!",
      "Nam: Tôi mặc kệ, chẳng phải đều tại bà nuông chiều nó sao! Cũng đến lúc để nó nếm chút khổ rồi.",
      "Hỏi: Qua đoạn hội thoại, ta biết điều gì?",
    ],
    vocabs: ["闯祸", "吃苦头"],
    vocabsPinyin: ["chuǎnghuò", "chī kǔtou"],
    vocabsMeaning: ["Gây họa", "Nếm mùi khổ, chịu hậu quả"],
    explanation: [
      {
        structure:
          "等……就晚了 · Thúc giục hành động trước khi một việc xảy ra và quá muộn.",
        example: "等问题变严重了再处理就晚了。",
        examplePinyin: "Děng wèntí biàn yánzhòng le zài chǔlǐ jiù wǎn le.",
        exampleMeaning: "Đợi vấn đề nghiêm trọng rồi mới xử lý thì muộn mất.",
      },
    ],
  },
  {
    id: "Q08",
    test: 6,
    level: 5,
    audio: "audio/hsk/tinhgiangtinhluyenhsk5/de6/1.08.MP3",
    prompt: "1.8",
    choicePinyin: [
      "chángcháng kāichē cānjiā kǎoshì",
      "wèi yìngfu kǎoshì ér xuéxí",
      "chángcháng xǐhuan wǎnshang kāichē",
      "wǎnshang xuéxí fēicháng xīnkǔ",
    ],
    choices: [
      "常常开车参加考试",
      "为应付考试而学习",
      "常常喜欢晚上开车",
      "晚上学习非常辛苦",
    ],
    choiceMeaning: [
      "Thường lái xe đi thi",
      "Học để đối phó với kỳ thi",
      "Thường thích lái xe ban đêm",
      "Học buổi tối rất vất vả",
    ],
    answer: "为应付考试而学习",
    transcript: [
      "女:你那孙子成绩还好吧?",
      "男:好?平时就知道玩儿,一到考试就开夜车!",
      "问:男的觉得他的孙子怎么样?",
    ],
    pinyin: [
      "Nǚ: Nǐ nà sūnzi chéngjì hái hǎo ba?",
      "Nán: Hǎo? Píngshí jiù zhīdào wánr, yí dào kǎoshì jiù kāi yèchē!",
      "Wèn: Nán de juéde tā de sūnzi zěnmeyàng?",
    ],
    vietnameseMeaning: [
      "Nữ: Cháu trai ông học hành vẫn khá chứ?",
      "Nam: Khá á? Bình thường chỉ biết chơi, cứ đến kỳ thi là lại thức khuya học!",
      "Hỏi: Người đàn ông nhận xét gì về cháu trai mình?",
    ],
    vocabs: ["应付", "开夜车"],
    vocabsPinyin: ["yìngfu", "kāi yèchē"],
    vocabsMeaning: ["Đối phó", "Thức khuya để học hoặc làm việc"],
    explanation: [
      {
        structure:
          "一到……就…… · Hễ đến một thời điểm là một hành động lại xảy ra.",
        example: "他一到考试前就开夜车。",
        examplePinyin: "Tā yí dào kǎoshì qián jiù kāi yèchē.",
        exampleMeaning: "Cứ sát ngày thi là cậu ấy lại thức khuya học.",
      },
    ],
  },
  {
    id: "Q09",
    test: 6,
    level: 5,
    audio: "audio/hsk/tinhgiangtinhluyenhsk5/de6/1.09.MP3",
    prompt: "1.9",
    choicePinyin: [
      "méi rén kàn de dǒng yìtí",
      "dàjiā fǎnyìng hěn qiángliè",
      "dàjiā chǎo de kě xiōng le",
      "dàjiā fǎnyìng hěn lěngdàn",
    ],
    choices: [
      "没人看得懂议题",
      "大家反应很强烈",
      "大家吵得可凶了",
      "大家反应很冷淡",
    ],
    choiceMeaning: [
      "Không ai hiểu chủ đề",
      "Mọi người phản ứng rất mạnh",
      "Mọi người cãi nhau dữ dội",
      "Mọi người phản ứng rất thờ ơ",
    ],
    answer: "大家反应很强烈",
    transcript: [
      "男:大家对新议题反应如何?",
      "女:大家你一言我一语的,说得可热闹了!",
      "问:女的是什么意思?",
    ],
    pinyin: [
      "Nán: Dàjiā duì xīn yìtí fǎnyìng rúhé?",
      "Nǚ: Dàjiā nǐ yì yán wǒ yì yǔ de, shuō de kě rènao le!",
      "Wèn: Nǚ de shì shénme yìsi?",
    ],
    vietnameseMeaning: [
      "Nam: Mọi người phản ứng thế nào với chủ đề mới?",
      "Nữ: Người nói một câu, người góp một câu, bàn luận sôi nổi lắm!",
      "Hỏi: Người phụ nữ có ý gì?",
    ],
    vocabs: ["议题", "你一言我一语"],
    vocabsPinyin: ["yìtí", "nǐ yì yán wǒ yì yǔ"],
    vocabsMeaning: ["Chủ đề thảo luận", "Người nói câu này, người góp câu kia"],
    explanation: [
      {
        structure:
          "你一言我一语 · Tả nhiều người lần lượt góp lời, thường tạo không khí sôi nổi.",
        example: "同学们你一言我一语，很快想出了办法。",
        examplePinyin:
          "Tóngxuémen nǐ yì yán wǒ yì yǔ, hěn kuài xiǎngchū le bànfǎ.",
        exampleMeaning:
          "Các bạn mỗi người góp một lời và nhanh chóng nghĩ ra cách.",
      },
    ],
  },
  {
    id: "Q10",
    test: 6,
    level: 5,
    audio: "audio/hsk/tinhgiangtinhluyenhsk5/de6/1.10.MP3",
    prompt: "1.10",
    choicePinyin: [
      "zìjǐ bèi rén jiàhuò",
      "nǚ de yánxíng bù yī",
      "fǒurèn zìjǐ yǒu cuò",
      "nǚ de yán chū bì xíng",
    ],
    choices: ["自己被人嫁祸", "女的言行不一", "否认自己有错", "女的言出必行"],
    choiceMeaning: [
      "Bản thân bị đổ oan",
      "Người phụ nữ nói và làm không nhất quán",
      "Phủ nhận mình có lỗi",
      "Người phụ nữ nói là làm",
    ],
    answer: "女的言行不一",
    transcript: [
      "女:肯定是你干的,又不承认是吧?",
      "男:你口口声声说不要用老眼光看人,可是你自己是怎么做的呢?",
      "问:男的是什么意思?",
    ],
    pinyin: [
      "Nǚ: Kěndìng shì nǐ gàn de, yòu bù chéngrèn shì ba?",
      "Nán: Nǐ kǒukǒu shēngshēng shuō bú yào yòng lǎo yǎnguāng kàn rén, kěshì nǐ zìjǐ shì zěnme zuò de ne?",
      "Wèn: Nán de shì shénme yìsi?",
    ],
    vietnameseMeaning: [
      "Nữ: Chắc chắn là anh làm, lại không chịu nhận đúng không?",
      "Nam: Cô cứ nói đừng nhìn người khác bằng định kiến cũ, nhưng chính cô thì làm thế nào?",
      "Hỏi: Người đàn ông muốn nói gì?",
    ],
    vocabs: ["老眼光", "言行不一"],
    vocabsPinyin: ["lǎo yǎnguāng", "yánxíng bù yī"],
    vocabsMeaning: ["Cái nhìn cũ, định kiến cũ", "Nói một đằng làm một nẻo"],
    explanation: [
      {
        structure:
          "口口声声说……，可是…… · Nhấn mạnh sự trái ngược giữa lời nói lặp đi lặp lại và thực tế.",
        example: "他口口声声说要守时，可是每次都迟到。",
        examplePinyin:
          "Tā kǒukǒu shēngshēng shuō yào shǒushí, kěshì měi cì dōu chídào.",
        exampleMeaning:
          "Anh ấy luôn miệng nói phải đúng giờ, nhưng lần nào cũng đến muộn.",
      },
    ],
  },
  {
    id: "Q11",
    test: 6,
    level: 5,
    audio: "audio/hsk/tinhgiangtinhluyenhsk5/de6/1.11.MP3",
    prompt: "1.11",
    choicePinyin: [
      "rènhé rén yǒu cuò dōu gāi shuō",
      "yīnggāi mǎshàng zhǎo tā pínglǐ",
      "zhè diǎn xiǎoshì bú yòng shāngliang",
      "lǎobǎn bù gāi dāngzhòng shuō nǐ",
    ],
    choices: [
      "任何人有错都该说",
      "应该马上找他评理",
      "这点小事不用商量",
      "老板不该当众说你",
    ],
    choiceMeaning: [
      "Ai mắc lỗi cũng nên được nhắc nhở",
      "Nên tìm anh ta phân xử ngay",
      "Chuyện nhỏ này không cần bàn bạc",
      "Sếp không nên phê bình anh trước mặt mọi người",
    ],
    answer: "任何人有错都该说",
    transcript: [
      "男:老板也太不给人留情面了,这样我以后在公司还怎么待?明天我就辞职!",
      "女:都老大不小的了,芝麻绿豆大点儿的事也至于这样?你犯错就不能说吗?",
      "问:女的是什么意思?",
    ],
    pinyin: [
      "Nán: Lǎobǎn yě tài bù gěi rén liú qíngmiàn le, zhèyàng wǒ yǐhòu zài gōngsī hái zěnme dài? Míngtiān wǒ jiù cízhí!",
      "Nǚ: Dōu lǎodà bù xiǎo de le, zhīma lǜdòu dà diǎnr de shì yě zhìyú zhèyàng? Nǐ fàncuò jiù bùnéng shuō ma?",
      "Wèn: Nǚ de shì shénme yìsi?",
    ],
    vietnameseMeaning: [
      "Nam: Sếp chẳng giữ thể diện cho người ta chút nào. Thế này sau này tôi còn biết làm sao ở công ty? Mai tôi nghỉ việc!",
      "Nữ: Lớn từng này rồi, chuyện bé tí mà đến mức thế sao? Anh mắc lỗi thì không được góp ý à?",
      "Hỏi: Người phụ nữ muốn nói gì?",
    ],
    vocabs: ["留情面", "芝麻绿豆大的事"],
    vocabsPinyin: ["liú qíngmiàn", "zhīma lǜdòu dà de shì"],
    vocabsMeaning: ["Giữ thể diện cho người khác", "Chuyện bé tí"],
    explanation: [
      {
        structure:
          "至于……吗？ · Hỏi tu từ để nói phản ứng hoặc hành động nào đó là quá mức.",
        example: "只迟到了两分钟，你至于这么生气吗？",
        examplePinyin:
          "Zhǐ chídào le liǎng fēnzhōng, nǐ zhìyú zhème shēngqì ma?",
        exampleMeaning:
          "Chỉ đến muộn hai phút thôi, bạn có cần giận đến thế không?",
      },
    ],
  },
  {
    id: "Q12",
    test: 6,
    level: 5,
    audio: "audio/hsk/tinhgiangtinhluyenhsk5/de6/1.12.MP3",
    prompt: "1.12",
    choicePinyin: [
      "Xiǎo Tāo jìyìlì bù hǎo",
      "tā tīng bu dǒng nǐ shuō de",
      "Xiǎo Tāo bú huì tīng nǐ de",
      "méi rén ài tīng nǐ de huà",
    ],
    choices: [
      "小涛记忆力不好",
      "他听不懂你说的",
      "小涛不会听你的",
      "没人爱听你的话",
    ],
    choiceMeaning: [
      "Tiểu Đào có trí nhớ kém",
      "Cậu ấy không hiểu lời anh nói",
      "Tiểu Đào sẽ không nghe lời anh",
      "Không ai thích nghe lời anh",
    ],
    answer: "小涛不会听你的",
    transcript: [
      "男:我说小涛了,下次他不会再这样了。",
      "女:他还有那记性?能听进去才怪呢!",
      "问:女的是什么意思?",
    ],
    pinyin: [
      "Nán: Wǒ shuō Xiǎo Tāo le, xià cì tā bú huì zài zhèyàng le.",
      "Nǚ: Tā hái yǒu nà jìxing? Néng tīng jìnqu cái guài ne!",
      "Wèn: Nǚ de shì shénme yìsi?",
    ],
    vietnameseMeaning: [
      "Nam: Tôi đã nhắc Tiểu Đào rồi, lần sau cậu ấy sẽ không làm vậy nữa.",
      "Nữ: Cậu ấy nhớ được chắc? Chịu nghe lời mới lạ đấy!",
      "Hỏi: Người phụ nữ muốn nói gì?",
    ],
    vocabs: ["记性", "听进去"],
    vocabsPinyin: ["jìxing", "tīng jìnqu"],
    vocabsMeaning: ["Trí nhớ, khả năng nhớ", "Chịu nghe và tiếp thu"],
    explanation: [
      {
        structure:
          "……才怪呢！ · Cách nói mỉa, hàm ý điều vừa nêu khó có thể xảy ra.",
        example: "他从来不看地图，找得到路才怪呢！",
        examplePinyin: "Tā cónglái bú kàn dìtú, zhǎo de dào lù cái guài ne!",
        exampleMeaning:
          "Anh ấy chẳng bao giờ xem bản đồ, tìm được đường mới lạ!",
      },
    ],
  },
  {
    id: "Q13",
    test: 6,
    level: 5,
    audio: "audio/hsk/tinhgiangtinhluyenhsk5/de6/1.13.MP3",
    prompt: "1.13",
    choicePinyin: [
      "gēnběn méi tīng Wú Qiáng shuō shénme",
      "Wú Qiáng jǐnzhāng de shuō bu chū huà",
      "méi rén míngbai Wú Qiáng shuō shénme",
      "nèiróng tài fùzá gēnběn bù dǒng",
    ],
    choices: [
      "根本没听吴强说什么",
      "吴强紧张得说不出话",
      "没人明白吴强说什么",
      "内容太复杂根本不懂",
    ],
    choiceMeaning: [
      "Hoàn toàn không nghe Ngô Cường nói gì",
      "Ngô Cường căng thẳng đến mức không nói được",
      "Không ai hiểu Ngô Cường nói gì",
      "Nội dung quá phức tạp, hoàn toàn không hiểu",
    ],
    answer: "没人明白吴强说什么",
    transcript: [
      "男:你明白吴强的意思吗?",
      "女:东一句西一句的,谁听得明白?",
      "问:女的是什么意思?",
    ],
    pinyin: [
      "Nán: Nǐ míngbai Wú Qiáng de yìsi ma?",
      "Nǚ: Dōng yí jù xī yí jù de, shéi tīng de míngbai?",
      "Wèn: Nǚ de shì shénme yìsi?",
    ],
    vietnameseMeaning: [
      "Nam: Cô hiểu ý Ngô Cường không?",
      "Nữ: Nói hết chuyện này sang chuyện kia, ai mà nghe hiểu được?",
      "Hỏi: Người phụ nữ muốn nói gì?",
    ],
    vocabs: ["东一句西一句", "听得明白"],
    vocabsPinyin: ["dōng yí jù xī yí jù", "tīng de míngbai"],
    vocabsMeaning: [
      "Nói rời rạc, nhảy hết chuyện này sang chuyện kia",
      "Nghe hiểu được",
    ],
    explanation: [
      {
        structure:
          "东……西…… · Tả việc diễn ra rải rác hoặc thiếu trình tự, như 东一句西一句.",
        example: "他东一句西一句，我没听明白重点。",
        examplePinyin: "Tā dōng yí jù xī yí jù, wǒ méi tīng míngbai zhòngdiǎn.",
        exampleMeaning: "Anh ấy nói rời rạc nên tôi không hiểu ý chính.",
      },
    ],
  },
  {
    id: "Q14",
    test: 6,
    level: 5,
    audio: "audio/hsk/tinhgiangtinhluyenhsk5/de6/1.14.MP3",
    prompt: "1.14",
    choicePinyin: [
      "shēnghuó méi bìyào nàme jiǎngjiu",
      "zài yīyuàn gōngzuò bú yì shēngbìng",
      "shēnghuó zhōng yīnggāi jiǎngjiu wèishēng",
      "shūcài yīnggāi xǐ gānjìng zài chī",
    ],
    choices: [
      "生活没必要那么讲究",
      "在医院工作不易生病",
      "生活中应该讲究卫生",
      "蔬菜应该洗干净再吃",
    ],
    choiceMeaning: [
      "Trong sinh hoạt không cần quá cầu kỳ",
      "Làm việc ở bệnh viện thì ít mắc bệnh",
      "Trong sinh hoạt nên chú trọng vệ sinh",
      "Rau nên rửa sạch rồi mới ăn",
    ],
    answer: "生活没必要那么讲究",
    transcript: [
      "女:哎呀,你不知道“病从口入”吗?黄瓜不洗怎么能吃呢?",
      "男:你们学医的就是事儿多!不干不净,吃了没病。",
      "问:男的是什么意思?",
    ],
    pinyin: [
      "Nǚ: Āiyā, nǐ bù zhīdào “bìng cóng kǒu rù” ma? Huángguā bù xǐ zěnme néng chī ne?",
      "Nán: Nǐmen xué yī de jiùshì shìr duō! Bù gān bú jìng, chī le méi bìng.",
      "Wèn: Nán de shì shénme yìsi?",
    ],
    vietnameseMeaning: [
      "Nữ: Trời ơi, anh không biết bệnh từ miệng mà vào sao? Dưa chuột chưa rửa sao ăn được?",
      "Nam: Người học y như các cô lắm chuyện thật! Không sạch lắm, ăn cũng chẳng bệnh đâu.",
      "Hỏi: Người đàn ông muốn nói gì?",
    ],
    vocabs: ["病从口入", "讲究"],
    vocabsPinyin: ["bìng cóng kǒu rù", "jiǎngjiu"],
    vocabsMeaning: ["Bệnh từ miệng mà vào", "Chú trọng, cầu kỳ"],
    explanation: [
      {
        structure:
          "病从口入 · Thành ngữ nhắc rằng thức ăn hoặc nước uống nhiễm bẩn có thể gây bệnh.",
        example: "常说病从口入，吃东西前要先洗手。",
        examplePinyin:
          "Cháng shuō bìng cóng kǒu rù, chī dōngxi qián yào xiān xǐ shǒu.",
        exampleMeaning:
          "Người ta thường nói bệnh từ miệng mà vào, nên rửa tay trước khi ăn.",
      },
    ],
  },
  {
    id: "Q15",
    test: 6,
    level: 5,
    audio: "audio/hsk/tinhgiangtinhluyenhsk5/de6/1.15.MP3",
    prompt: "1.15",
    choicePinyin: [
      "érnǚ hūnshì shùn qí zìrán gèng hǎo",
      "cuòguò le niánlíng jiù bú yào miǎnqiǎng",
      "nǐ èrjiě bù gāi ràng māma cāoxīn",
      "jiéhūn yīnggāi chènzhe niánqīng zuì hǎo",
    ],
    choices: [
      "儿女婚事顺其自然更好",
      "错过了年龄就不要勉强",
      "你二姐不该让妈妈操心",
      "结婚应该趁着年轻最好",
    ],
    choiceMeaning: [
      "Chuyện cưới xin của con cứ để tự nhiên thì tốt hơn",
      "Qua tuổi rồi thì đừng miễn cưỡng",
      "Chị hai anh không nên để mẹ lo",
      "Kết hôn khi còn trẻ là tốt nhất",
    ],
    answer: "儿女婚事顺其自然更好",
    transcript: [
      "男:我二姐都成我们家老大难了,每周都要被老妈拉去相亲。",
      "女:你妈也真是,儿女自有儿女的福,这种事哪能强求?",
      "问:女的是什么意思?",
    ],
    pinyin: [
      "Nán: Wǒ èrjiě dōu chéng wǒmen jiā lǎodànán le, měi zhōu dōu yào bèi lǎomā lā qù xiāngqīn.",
      "Nǚ: Nǐ mā yě zhēn shì, érnǚ zì yǒu érnǚ de fú, zhè zhǒng shì nǎ néng qiǎngqiú?",
      "Wèn: Nǚ de shì shénme yìsi?",
    ],
    vietnameseMeaning: [
      "Nam: Chuyện của chị hai tôi thành vấn đề nan giải trong nhà rồi, tuần nào mẹ cũng kéo chị đi xem mắt.",
      "Nữ: Mẹ anh cũng thật là. Con cái có phúc phần riêng, chuyện này sao ép được?",
      "Hỏi: Người phụ nữ muốn nói gì?",
    ],
    vocabs: ["老大难", "相亲"],
    vocabsPinyin: ["lǎodànán", "xiāngqīn"],
    vocabsMeaning: ["Vấn đề tồn đọng khó giải quyết", "Xem mắt"],
    explanation: [
      {
        structure:
          "顺其自然 · Để sự việc diễn ra tự nhiên, tránh ép buộc kết quả.",
        example: "感情的事不能强求，还是顺其自然吧。",
        examplePinyin:
          "Gǎnqíng de shì bùnéng qiǎngqiú, háishi shùn qí zìrán ba.",
        exampleMeaning:
          "Chuyện tình cảm không thể ép buộc, cứ để tự nhiên thì hơn.",
      },
    ],
  },
  {
    id: "Q16",
    test: 6,
    level: 5,
    audio: "audio/hsk/tinhgiangtinhluyenhsk5/de6/1.16.MP3",
    prompt: "1.16",
    choicePinyin: [
      "qīnqi hùxiāng bāngzhù yě yīnggāi",
      "qīnqi jiān méi bìyào tài kèqi",
      "yì jiā rén shuōhuà bú yào kèqi",
      "línjū jiān bāngmáng shì yīnggāi de",
    ],
    choices: [
      "亲戚互相帮助也应该",
      "亲戚间没必要太客气",
      "一家人说话不要客气",
      "邻居间帮忙是应该的",
    ],
    choiceMeaning: [
      "Họ hàng giúp đỡ nhau cũng là điều nên làm",
      "Họ hàng không cần quá khách sáo",
      "Người một nhà nói chuyện không cần khách sáo",
      "Hàng xóm giúp nhau là chuyện nên làm",
    ],
    answer: "邻居间帮忙是应该的",
    transcript: [
      "女:多亏你帮忙,不然我真是两眼一抹黑呀!",
      "男:瞧你客气得,远亲不如近邻嘛。",
      "问:男的是什么意思?",
    ],
    pinyin: [
      "Nǚ: Duōkuī nǐ bāngmáng, bùrán wǒ zhēn shì liǎng yǎn yì mǒ hēi ya!",
      "Nán: Qiáo nǐ kèqi de, yuǎn qīn bùrú jìn lín ma.",
      "Wèn: Nán de shì shénme yìsi?",
    ],
    vietnameseMeaning: [
      "Nữ: May có anh giúp, nếu không tôi thật sự chẳng biết xoay xở thế nào!",
      "Nam: Cô khách sáo quá, bà con xa không bằng láng giềng gần mà.",
      "Hỏi: Người đàn ông muốn nói gì?",
    ],
    vocabs: ["多亏", "两眼一抹黑"],
    vocabsPinyin: ["duōkuī", "liǎng yǎn yì mǒ hēi"],
    vocabsMeaning: ["May nhờ có", "Mù mờ, không biết bắt đầu từ đâu"],
    explanation: [
      {
        structure:
          "多亏……，不然…… · Cảm ơn sự giúp đỡ bằng cách nêu kết quả xấu đã tránh được.",
        example: "多亏你提醒，不然我就错过末班车了。",
        examplePinyin: "Duōkuī nǐ tíxǐng, bùrán wǒ jiù cuòguò mòbānchē le.",
        exampleMeaning: "May nhờ bạn nhắc, nếu không tôi đã lỡ chuyến xe cuối.",
      },
    ],
  },
  {
    id: "Q17",
    test: 6,
    level: 5,
    audio: "audio/hsk/tinhgiangtinhluyenhsk5/de6/1.17.MP3",
    prompt: "1.17",
    choicePinyin: [
      "nǚ de jì cuò le shíjiān",
      "nán de méi gǎnshàng miànshì",
      "nán de qù kàn diànyǐng le",
      "nán de miànshì méi tōngguò",
    ],
    choices: [
      "女的记错了时间",
      "男的没赶上面试",
      "男的去看电影了",
      "男的面试没通过",
    ],
    choiceMeaning: [
      "Người phụ nữ nhớ nhầm giờ",
      "Người đàn ông không kịp buổi phỏng vấn",
      "Người đàn ông đi xem phim",
      "Người đàn ông không đậu phỏng vấn",
    ],
    answer: "男的没赶上面试",
    transcript: [
      "女:儿子,电影学院的面试怎么样?",
      "男:还说呢!都是你,磨磨蹭蹭的,我到那儿连个人影都没有了!",
      "问:从对话中我们可以知道什么?",
    ],
    pinyin: [
      "Nǚ: Érzi, diànyǐng xuéyuàn de miànshì zěnmeyàng?",
      "Nán: Hái shuō ne! Dōu shì nǐ, mómocèngcèng de, wǒ dào nàr lián ge rényǐng dōu méiyǒu le!",
      "Wèn: Cóng duìhuà zhōng wǒmen kěyǐ zhīdào shénme?",
    ],
    vietnameseMeaning: [
      "Nữ: Con trai, buổi phỏng vấn ở học viện điện ảnh thế nào?",
      "Nam: Mẹ còn hỏi nữa! Tại mẹ cứ chậm chạp, lúc con tới đó chẳng còn bóng người nào!",
      "Hỏi: Qua đoạn hội thoại, ta biết điều gì?",
    ],
    vocabs: ["磨磨蹭蹭", "赶上"],
    vocabsPinyin: ["mómocèngcèng", "gǎnshàng"],
    vocabsMeaning: ["Lề mề, chậm chạp", "Đến kịp"],
    explanation: [
      {
        structure:
          "连……都没有 · Nhấn mạnh đến một thứ tối thiểu cũng không có.",
        example: "我赶到车站时，连个工作人员都没有。",
        examplePinyin:
          "Wǒ gǎn dào chēzhàn shí, lián ge gōngzuò rényuán dōu méiyǒu.",
        exampleMeaning: "Khi tôi đến nhà ga, đến một nhân viên cũng không có.",
      },
    ],
  },
  {
    id: "Q18",
    test: 6,
    level: 5,
    audio: "audio/hsk/tinhgiangtinhluyenhsk5/de6/1.18.MP3",
    prompt: "1.18",
    choicePinyin: [
      "māma jiàoyù fāngshì hěn cūbào",
      "bù gāi dāngzhe háizi miàn chǎojià",
      "jiàoyù háizi děi jiǎngjiu fāngfǎ",
      "māma tǎnhù fàncuò de háizi",
    ],
    choices: [
      "妈妈教育方式很粗暴",
      "不该当着孩子面吵架",
      "教育孩子得讲究方法",
      "妈妈袒护犯错的孩子",
    ],
    choiceMeaning: [
      "Cách dạy con của mẹ rất thô bạo",
      "Không nên cãi nhau trước mặt con",
      "Dạy trẻ cần chú ý phương pháp",
      "Mẹ bênh đứa trẻ mắc lỗi",
    ],
    answer: "教育孩子得讲究方法",
    transcript: [
      "男:我管孩子,你不能跟我对着干呀!",
      "女:有你那么管孩子的吗?张口就骂,举手就打!",
      "问:从对话中我们可以知道什么?",
    ],
    pinyin: [
      "Nán: Wǒ guǎn háizi, nǐ bùnéng gēn wǒ duìzhe gàn ya!",
      "Nǚ: Yǒu nǐ nàme guǎn háizi de ma? Zhāng kǒu jiù mà, jǔ shǒu jiù dǎ!",
      "Wèn: Cóng duìhuà zhōng wǒmen kěyǐ zhīdào shénme?",
    ],
    vietnameseMeaning: [
      "Nam: Anh đang dạy con, em không thể cứ làm ngược lại anh chứ!",
      "Nữ: Có ai dạy con kiểu anh không? Mở miệng là mắng, giơ tay là đánh!",
      "Hỏi: Qua đoạn hội thoại, ta biết điều gì?",
    ],
    vocabs: ["对着干", "粗暴"],
    vocabsPinyin: ["duìzhe gàn", "cūbào"],
    vocabsMeaning: ["Cố tình chống lại hoặc làm ngược", "Thô bạo"],
    explanation: [
      {
        structure:
          "有你那么……的吗？ · Câu hỏi tu từ để phê bình cách người kia hành xử.",
        example: "有你这么跟客人说话的吗？",
        examplePinyin: "Yǒu nǐ zhème gēn kèrén shuōhuà de ma?",
        exampleMeaning: "Có ai nói chuyện với khách kiểu bạn không?",
      },
    ],
  },
  {
    id: "Q19",
    test: 6,
    level: 5,
    audio: "audio/hsk/tinhgiangtinhluyenhsk5/de6/1.19.MP3",
    prompt: "1.19",
    choicePinyin: [
      "juéde máfan",
      "bìng bù shùnlù",
      "gānggāng tīngshuō",
      "bìmiǎn wùhuì",
    ],
    choices: ["觉得麻烦", "并不顺路", "刚刚听说", "避免误会"],
    choiceMeaning: [
      "Thấy phiền",
      "Không tiện đường",
      "Vừa mới nghe nói",
      "Tránh hiểu lầm",
    ],
    answer: "避免误会",
    transcript: [
      "女:反正顺路,怎么不把莉莉送回家呢?",
      "男:她老公什么样我们都知道,何必自找麻烦呢?",
      "问:男的为什么没送莉莉回家?",
    ],
    pinyin: [
      "Nǚ: Fǎnzhèng shùnlù, zěnme bù bǎ Lìli sòng huí jiā ne?",
      "Nán: Tā lǎogōng shénme yàng wǒmen dōu zhīdào, hébì zì zhǎo máfan ne?",
      "Wèn: Nán de wèishénme méi sòng Lìli huí jiā?",
    ],
    vietnameseMeaning: [
      "Nữ: Đằng nào cũng tiện đường, sao anh không đưa Lili về nhà?",
      "Nam: Chồng cô ấy tính thế nào chúng ta đều biết, việc gì phải tự chuốc phiền phức chứ?",
      "Hỏi: Vì sao người đàn ông không đưa Lili về nhà?",
    ],
    vocabs: ["顺路", "自找麻烦"],
    vocabsPinyin: ["shùnlù", "zì zhǎo máfan"],
    vocabsMeaning: ["Tiện đường", "Tự chuốc phiền phức"],
    explanation: [
      {
        structure:
          "何必……呢？ · Hỏi tu từ để nói một việc không cần thiết hoặc không đáng làm.",
        example: "事情已经解决了，何必再争呢？",
        examplePinyin: "Shìqing yǐjīng jiějué le, hébì zài zhēng ne?",
        exampleMeaning: "Việc đã giải quyết rồi, cần gì tranh cãi thêm?",
      },
    ],
  },
  {
    id: "Q20",
    test: 6,
    level: 5,
    audio: "audio/hsk/tinhgiangtinhluyenhsk5/de6/1.20.MP3",
    prompt: "1.20",
    choicePinyin: [
      "nán de bàoyuàn nǚ de luàn dòng dōngxi",
      "nǚ de zéguài nán de luàn fàng dōngxi",
      "nǚ de nòngluàn le tā de chōuti",
      "nán de jīngcháng bù zhěnglǐ chōuti",
    ],
    choices: [
      "男的抱怨女的乱动东西",
      "女的责怪男的乱放东西",
      "女的弄乱了他的抽屉",
      "男的经常不整理抽屉",
    ],
    choiceMeaning: [
      "Người đàn ông phàn nàn cô ấy động vào đồ",
      "Người phụ nữ trách anh ấy để đồ bừa bãi",
      "Người phụ nữ làm lộn xộn ngăn kéo của anh ấy",
      "Người đàn ông thường xuyên không sắp xếp ngăn kéo",
    ],
    answer: "男的经常不整理抽屉",
    transcript: [
      "男:钥匙我明明放在抽屉里了,怎么就找不到了呢?",
      "女:你那抽屉乱得,找得到东西才怪呢!",
      "问:从对话中我们可以知道什么?",
    ],
    pinyin: [
      "Nán: Yàoshi wǒ míngmíng fàng zài chōuti lǐ le, zěnme jiù zhǎo bu dào le ne?",
      "Nǚ: Nǐ nà chōuti luàn de, zhǎo de dào dōngxi cái guài ne!",
      "Wèn: Cóng duìhuà zhōng wǒmen kěyǐ zhīdào shénme?",
    ],
    vietnameseMeaning: [
      "Nam: Rõ ràng tôi đã để chìa khóa trong ngăn kéo, sao lại không tìm thấy nhỉ?",
      "Nữ: Ngăn kéo anh bừa bộn thế, tìm thấy đồ mới lạ đấy!",
      "Hỏi: Qua đoạn hội thoại, ta biết điều gì?",
    ],
    vocabs: ["明明", "抽屉"],
    vocabsPinyin: ["míngmíng", "chōuti"],
    vocabsMeaning: ["Rõ ràng", "Ngăn kéo"],
    explanation: [
      {
        structure:
          "明明……，怎么就……呢？ · Nhấn mạnh điều mình tin là rõ ràng và sự ngạc nhiên trước kết quả trái ngược.",
        example: "我明明发过邮件了，你怎么就没收到呢？",
        examplePinyin:
          "Wǒ míngmíng fā guo yóujiàn le, nǐ zěnme jiù méi shōudào ne?",
        exampleMeaning:
          "Rõ ràng tôi đã gửi email rồi, sao bạn lại không nhận được nhỉ?",
      },
    ],
  },
];
