import type { HskQuestion } from "../types/hsk.types";

export const hskQuestions: readonly HskQuestion[] = [
  {
    id: "Q01",
    test: 7,
    level: 5,
    audio: "audio/hsk/tinhgiangtinhluyenhsk5/de7/1.01.MP3",
    prompt: "1.1",
    choicePinyin: ["gōngwei", "píngjià", "gǔlì", "pīpíng"],
    choices: ["恭维", "评价", "鼓励", "批评"],
    choiceMeaning: ["Tâng bốc", "Đánh giá", "Khích lệ", "Phê bình"],
    answer: "恭维",
    transcript: [
      "男:这是我听到的最棒的演讲!",
      "女:你就别给我戴高帽子了。",
      "问:男的在干什么?",
    ],
    pinyin: [
      "Nán: Zhè shì wǒ tīngdào de zuì bàng de yǎnjiǎng!",
      "Nǚ: Nǐ jiù bié gěi wǒ dài gāomàozi le.",
      "Wèn: Nán de zài gàn shénme?",
    ],
    vietnameseMeaning: [
      "Nam: Đây là bài diễn thuyết hay nhất tôi từng nghe!",
      "Nữ: Anh đừng tâng bốc tôi nữa.",
      "Hỏi: Người đàn ông đang làm gì?",
    ],
    vocabs: ["演讲", "恭维"],
    vocabsPinyin: ["yǎnjiǎng", "gōngwei"],
    vocabsMeaning: ["Bài diễn thuyết", "Khen để lấy lòng"],
    explanation: [
      {
        structure: "给某人戴高帽子 · Khen quá lời để tâng bốc ai đó.",
        example: "别给我戴高帽子了，有事就直说。",
        examplePinyin: "Bié gěi wǒ dài gāomàozi le, yǒu shì jiù zhí shuō.",
        exampleMeaning: "Đừng tâng bốc tôi nữa, có chuyện gì thì nói thẳng.",
      },
    ],
  },
  {
    id: "Q02",
    test: 7,
    level: 5,
    audio: "audio/hsk/tinhgiangtinhluyenhsk5/de7/1.02.MP3",
    prompt: "1.2",
    choicePinyin: ["gānhuā", "xiānhuā", "shūcài", "shuǐguǒ"],
    choices: ["干花", "鲜花", "蔬菜", "水果"],
    choiceMeaning: ["Hoa khô", "Hoa tươi", "Rau củ", "Trái cây"],
    answer: "鲜花",
    transcript: [
      "男:怎么才插这么两天就蔫了?",
      "女:谁说不是呢?看来以后得到早市买新鲜的。",
      "问:他们在谈论什么?",
    ],
    pinyin: [
      "Nán: Zěnme cái chā zhème liǎng tiān jiù niān le?",
      "Nǚ: Shéi shuō bú shì ne? Kànlái yǐhòu děi dào zǎoshì mǎi xīnxiān de.",
      "Wèn: Tāmen zài tánlùn shénme?",
    ],
    vietnameseMeaning: [
      "Nam: Sao mới cắm có hai hôm mà đã héo rồi?",
      "Nữ: Đúng vậy. Xem ra sau này phải ra chợ sớm mua loại tươi.",
      "Hỏi: Họ đang nói về thứ gì?",
    ],
    vocabs: ["蔫", "早市"],
    vocabsPinyin: ["niān", "zǎoshì"],
    vocabsMeaning: ["Héo rũ", "Chợ buổi sáng"],
    explanation: [
      {
        structure: "才……就…… · Nhấn mạnh một kết quả xảy ra sớm hơn dự kiến.",
        example: "这束花才买回来两天就蔫了。",
        examplePinyin: "Zhè shù huā cái mǎi huílái liǎng tiān jiù niān le.",
        exampleMeaning: "Bó hoa này mới mua về hai hôm mà đã héo.",
      },
    ],
  },
  {
    id: "Q03",
    test: 7,
    level: 5,
    audio: "audio/hsk/tinhgiangtinhluyenhsk5/de7/1.03.MP3",
    prompt: "1.3",
    choicePinyin: [
      "shàngdàng shòupiàn le",
      "rě le máfan le",
      "yuānwang biérén le",
      "shòu le wěiqu le",
    ],
    choices: ["上当受骗了", "惹了麻烦了", "冤枉别人了", "受了委屈了"],
    choiceMeaning: [
      "Bị mắc lừa",
      "Đã gây rắc rối",
      "Đổ oan cho người khác",
      "Chịu ấm ức",
    ],
    answer: "受了委屈了",
    transcript: [
      "女:你还好吧?没事儿吧?",
      "男:明明是他自己闯的祸,反倒让我背黑锅,真咽不下这口气!",
      "问:从对话中我们可以知道男的怎么了?",
    ],
    pinyin: [
      "Nǚ: Nǐ hái hǎo ba? Méishìr ba?",
      "Nán: Míngmíng shì tā zìjǐ chuǎng de huò, fǎndào ràng wǒ bēi hēiguō, zhēn yàn bu xià zhè kǒu qì!",
      "Wèn: Cóng duìhuà zhōng wǒmen kěyǐ zhīdào nán de zěnme le?",
    ],
    vietnameseMeaning: [
      "Nữ: Anh vẫn ổn chứ? Không sao chứ?",
      "Nam: Rõ ràng là anh ta tự gây chuyện, vậy mà lại bắt tôi chịu tiếng oan. Tôi thật sự không nuốt trôi cục tức này!",
      "Hỏi: Qua đoạn hội thoại, ta biết người đàn ông gặp chuyện gì?",
    ],
    vocabs: ["闯祸", "背黑锅", "咽不下这口气"],
    vocabsPinyin: ["chuǎnghuò", "bēi hēiguō", "yàn bu xià zhè kǒu qì"],
    vocabsMeaning: ["Gây họa", "Gánh tội thay", "Không nuốt trôi cục tức"],
    explanation: [
      {
        structure:
          "明明……，反倒…… · Nêu sự thật rõ ràng rồi nhấn mạnh kết quả trái ngược.",
        example: "明明是他迟到了，反倒怪我没等他。",
        examplePinyin: "Míngmíng shì tā chídào le, fǎndào guài wǒ méi děng tā.",
        exampleMeaning:
          "Rõ ràng anh ấy đến muộn, vậy mà lại trách tôi không đợi.",
      },
    ],
  },
  {
    id: "Q04",
    test: 7,
    level: 5,
    audio: "audio/hsk/tinhgiangtinhluyenhsk5/de7/1.04.MP3",
    prompt: "1.4",
    choicePinyin: [
      "gēnběn méiyǒu cānjiā miànshì",
      "miànshì gēn nǐ shuō de yíyàng",
      "miànshì bǐ nǐ shuō de hái nán",
      "miànshì méiyǒu nǐ shuō de nán",
    ],
    choices: [
      "根本没有参加面试",
      "面试跟你说的一样",
      "面试比你说的还难",
      "面试没有你说的难",
    ],
    choiceMeaning: [
      "Hoàn toàn không tham gia phỏng vấn",
      "Buổi phỏng vấn đúng như cô nói",
      "Buổi phỏng vấn còn khó hơn cô nói",
      "Buổi phỏng vấn không khó như cô nói",
    ],
    answer: "面试没有你说的难",
    transcript: [
      "女:面试结果怎么样?难吧?",
      "男:哪像你说的那么难啊?",
      "问:男的是什么意思?",
    ],
    pinyin: [
      "Nǚ: Miànshì jiéguǒ zěnmeyàng? Nán ba?",
      "Nán: Nǎ xiàng nǐ shuō de nàme nán a?",
      "Wèn: Nán de shì shénme yìsi?",
    ],
    vietnameseMeaning: [
      "Nữ: Kết quả phỏng vấn thế nào? Khó lắm nhỉ?",
      "Nam: Có khó như cô nói đâu!",
      "Hỏi: Người đàn ông có ý gì?",
    ],
    vocabs: ["面试", "根本"],
    vocabsPinyin: ["miànshì", "gēnběn"],
    vocabsMeaning: ["Phỏng vấn", "Hoàn toàn, dùng để nhấn mạnh"],
    explanation: [
      {
        structure:
          "哪有……那么……？ · Câu hỏi tu từ để bác bỏ mức độ mà người khác nêu.",
        example: "这道题哪有你想的那么难？",
        examplePinyin: "Zhè dào tí nǎ yǒu nǐ xiǎng de nàme nán?",
        exampleMeaning: "Câu này đâu có khó như bạn nghĩ?",
      },
    ],
  },
  {
    id: "Q05",
    test: 7,
    level: 5,
    audio: "audio/hsk/tinhgiangtinhluyenhsk5/de7/1.05.MP3",
    prompt: "1.5",
    choicePinyin: [
      "méiyǒu cānjiā gāokǎo",
      "zhèng zhǔnbèi kǎo dàxué",
      "děngdài gāokǎo fābǎng",
      "méiyǒu kǎoshàng dàxué",
    ],
    choices: ["没有参加高考", "正准备考大学", "等待高考发榜", "没有考上大学"],
    choiceMeaning: [
      "Không dự kỳ thi đại học",
      "Đang chuẩn bị thi đại học",
      "Đang chờ công bố kết quả thi",
      "Không đỗ đại học",
    ],
    answer: "等待高考发榜",
    transcript: [
      "男:趁着放假,没让儿子出去玩儿玩儿?",
      "女:这高考成绩一天不下来,哪定得下心呀?",
      "问:从对话中可以知道女的的儿子什么情况?",
    ],
    pinyin: [
      "Nán: Chènzhe fàngjià, méi ràng érzi chūqù wánrwanr?",
      "Nǚ: Zhè gāokǎo chéngjì yì tiān bù xiàlái, nǎ dìng de xià xīn ya?",
      "Wèn: Cóng duìhuà zhōng kěyǐ zhīdào nǚ de de érzi shénme qíngkuàng?",
    ],
    vietnameseMeaning: [
      "Nam: Đang nghỉ, cô không cho con trai ra ngoài chơi một chút à?",
      "Nữ: Điểm thi đại học còn chưa có thì làm sao yên lòng được?",
      "Hỏi: Qua đoạn hội thoại, ta biết gì về con trai của người phụ nữ?",
    ],
    vocabs: ["趁着", "发榜"],
    vocabsPinyin: ["chènzhe", "fābǎng"],
    vocabsMeaning: ["Tranh thủ lúc", "Công bố kết quả thi"],
    explanation: [
      {
        structure:
          "一天不……，就…… · Chừng nào điều kiện đầu chưa xảy ra thì tình trạng sau vẫn tiếp diễn.",
        example: "成绩一天不公布，我就一天放不下心。",
        examplePinyin:
          "Chéngjì yì tiān bù gōngbù, wǒ jiù yì tiān fàng bu xià xīn.",
        exampleMeaning:
          "Chừng nào điểm chưa công bố, tôi vẫn chưa thể yên tâm.",
      },
    ],
  },
  {
    id: "Q06",
    test: 7,
    level: 5,
    audio: "audio/hsk/tinhgiangtinhluyenhsk5/de7/1.06.MP3",
    prompt: "1.6",
    choicePinyin: ["chūntiān", "xiàtiān", "qiūtiān", "dōngtiān"],
    choices: ["春天", "夏天", "秋天", "冬天"],
    choiceMeaning: ["Mùa xuân", "Mùa hè", "Mùa thu", "Mùa đông"],
    answer: "夏天",
    transcript: [
      "男:这件羊绒大衣才1000块钱?真不敢相信,我那件花了4000多呢!",
      "女:这你就不懂了,这叫反季节销售。这件羽绒服才300元,原价1500呢!",
      "问:现在可能是什么季节?",
    ],
    pinyin: [
      "Nán: Zhè jiàn yángróng dàyī cái yì qiān kuài qián? Zhēn bù gǎn xiāngxìn, wǒ nà jiàn huā le sì qiān duō ne!",
      "Nǚ: Zhè nǐ jiù bù dǒng le, zhè jiào fǎn jìjié xiāoshòu. Zhè jiàn yǔróngfú cái sān bǎi yuán, yuánjià yì qiān wǔ bǎi ne!",
      "Wèn: Xiànzài kěnéng shì shénme jìjié?",
    ],
    vietnameseMeaning: [
      "Nam: Áo khoác cashmere này chỉ 1.000 tệ thôi à? Khó tin thật, cái của tôi tốn hơn 4.000 cơ!",
      "Nữ: Anh chưa biết rồi, đây gọi là bán trái mùa. Áo lông vũ này chỉ 300 tệ, giá gốc tận 1.500 cơ!",
      "Hỏi: Bây giờ có thể là mùa nào?",
    ],
    vocabs: ["反季节销售", "原价"],
    vocabsPinyin: ["fǎn jìjié xiāoshòu", "yuánjià"],
    vocabsMeaning: ["Bán hàng trái mùa", "Giá gốc"],
    explanation: [
      {
        structure:
          "才 + số lượng, ……呢 · Dùng 才 để nhấn mạnh số nhỏ, còn 呢 cuối vế sau làm nổi bật mức chênh lệch.",
        example: "这件外套才两百块，原价七百呢！",
        examplePinyin: "Zhè jiàn wàitào cái liǎng bǎi kuài, yuánjià qī bǎi ne!",
        exampleMeaning: "Áo khoác này chỉ 200 tệ thôi, giá gốc tận 700 cơ!",
      },
    ],
  },
  {
    id: "Q07",
    test: 7,
    level: 5,
    audio: "audio/hsk/tinhgiangtinhluyenhsk5/de7/1.07.MP3",
    prompt: "1.7",
    choicePinyin: [
      "xiǎo liǎngkǒu zhēn ràng rén dānxīn",
      "fūqī nánmiǎn bú nào máodùn",
      "nǐ qù jiàoxun yíxià tāmen",
      "fūqī yǐnshí xíguàn bùtóng",
    ],
    choices: [
      "小两口真让人担心",
      "夫妻难免不闹矛盾",
      "你去教训一下他们",
      "夫妻饮食习惯不同",
    ],
    choiceMeaning: [
      "Đôi vợ chồng trẻ thật đáng lo",
      "Vợ chồng khó tránh khỏi bất hòa",
      "Bà đi dạy cho họ một bài học đi",
      "Hai vợ chồng có thói quen ăn uống khác nhau",
    ],
    answer: "夫妻难免不闹矛盾",
    transcript: [
      "女:这小两口又拌嘴了,谁也不理谁!真让人担心。",
      "男:唉,哪有舌头不碰牙的?你甭瞎操心!",
      "问:男的是什么意思?",
    ],
    pinyin: [
      "Nǚ: Zhè xiǎo liǎngkǒu yòu bànzuǐ le, shéi yě bù lǐ shéi! Zhēn ràng rén dānxīn.",
      "Nán: Āi, nǎ yǒu shétou bú pèng yá de? Nǐ béng xiā cāoxīn!",
      "Wèn: Nán de shì shénme yìsi?",
    ],
    vietnameseMeaning: [
      "Nữ: Hai vợ chồng trẻ lại cãi nhau, chẳng ai thèm nói với ai! Thật đáng lo.",
      "Nam: Haiz, lưỡi sao tránh được lúc chạm răng? Bà đừng lo hão!",
      "Hỏi: Người đàn ông có ý gì?",
    ],
    vocabs: ["拌嘴", "瞎操心"],
    vocabsPinyin: ["bànzuǐ", "xiā cāoxīn"],
    vocabsMeaning: ["Cãi cọ", "Lo hão, lo chuyện không cần thiết"],
    explanation: [
      {
        structure:
          "哪有……的？ · Câu hỏi tu từ để phủ định một giả định. 舌头碰牙 ví va chạm giữa người thân.",
        example: "哪有夫妻从来不拌嘴的？",
        examplePinyin: "Nǎ yǒu fūqī cónglái bú bànzuǐ de?",
        exampleMeaning: "Có đôi vợ chồng nào chưa từng cãi cọ đâu?",
      },
    ],
  },
  {
    id: "Q08",
    test: 7,
    level: 5,
    audio: "audio/hsk/tinhgiangtinhluyenhsk5/de7/1.08.MP3",
    prompt: "1.8",
    choicePinyin: [
      "xiàndàirén xìngfúgǎn jiàngdī",
      "xìngfú xūyào zìjǐ bǎwò",
      "néng chī bǎo fàn rén cái xìngfú",
      "niánqīngrén bù dǒngde xìngfú",
    ],
    choices: [
      "现代人幸福感降低",
      "幸福需要自己把握",
      "能吃饱饭人才幸福",
      "年轻人不懂得幸福",
    ],
    choiceMeaning: [
      "Cảm nhận hạnh phúc của người hiện đại giảm",
      "Hạnh phúc cần do mình nắm lấy",
      "No bụng thì con người mới hạnh phúc",
      "Người trẻ không biết trân trọng hạnh phúc",
    ],
    answer: "现代人幸福感降低",
    transcript: [
      "女:真不明白现在的年轻人,要啥有啥,还不知足,还嚷嚷着不幸福。",
      "男:谁说不是呢?咱们那会儿有啥?能吃饱饭就不错了,也感觉日子过得蛮幸福的。我看这些孩子是生在福中不知福呀!",
      "问:从对话中我们可以知道什么?",
    ],
    pinyin: [
      "Nǚ: Zhēn bù míngbai xiànzài de niánqīngrén, yào shá yǒu shá, hái bù zhīzú, hái rāngrang zhe bù xìngfú.",
      "Nán: Shéi shuō bú shì ne? Zánmen nà huìr yǒu shá? Néng chī bǎo fàn jiù búcuò le, yě gǎnjué rìzi guò de mán xìngfú de. Wǒ kàn zhèxiē háizi shì shēng zài fú zhōng bù zhī fú ya!",
      "Wèn: Cóng duìhuà zhōng wǒmen kěyǐ zhīdào shénme?",
    ],
    vietnameseMeaning: [
      "Nữ: Tôi thật không hiểu giới trẻ bây giờ. Muốn gì có nấy, vẫn chưa biết đủ, lại còn than không hạnh phúc.",
      "Nam: Đúng thế. Hồi mình có gì đâu? Ăn no đã là may mà vẫn thấy cuộc sống khá hạnh phúc. Tôi thấy bọn trẻ này sống trong sung sướng mà chẳng biết quý cái mình có!",
      "Hỏi: Qua đoạn hội thoại, ta biết được điều gì?",
    ],
    vocabs: ["知足", "嚷嚷"],
    vocabsPinyin: ["zhīzú", "rāngrang"],
    vocabsMeaning: ["Biết đủ", "Kêu ca, la lối"],
    explanation: [
      {
        structure:
          "生在福中不知福 · Sống trong điều kiện tốt mà không nhận ra hay trân trọng điều đó.",
        example: "大家这么照顾你，你可别生在福中不知福。",
        examplePinyin:
          "Dàjiā zhème zhàogù nǐ, nǐ kě bié shēng zài fú zhōng bù zhī fú.",
        exampleMeaning:
          "Mọi người quan tâm bạn như thế, hãy biết quý những gì mình đang có.",
      },
    ],
  },
  {
    id: "Q09",
    test: 7,
    level: 5,
    audio: "audio/hsk/tinhgiangtinhluyenhsk5/de7/1.09.MP3",
    prompt: "1.9",
    choicePinyin: [
      "nán de jùjué le tā de qǐngqiú",
      "nǚ de qǐngqiú nán de mǎshàng qù",
      "nǚ de xiàng nán de biǎoshì qiànyì",
      "nǚ de qǐngqiú nán de pǎobù qù",
    ],
    choices: [
      "男的拒绝了她的请求",
      "女的请求男的马上去",
      "女的向男的表示歉意",
      "女的请求男的跑步去",
    ],
    choiceMeaning: [
      "Người đàn ông từ chối lời nhờ",
      "Người phụ nữ nhờ anh ấy đi ngay",
      "Người phụ nữ bày tỏ sự áy náy",
      "Người phụ nữ nhờ anh ấy chạy bộ đi",
    ],
    answer: "女的向男的表示歉意",
    transcript: [
      "女:还得麻烦你再跑一趟,你看我,实在走不开。",
      "男:没事儿,反正我也是顺路。",
      "问:从对话中我们可以知道什么?",
    ],
    pinyin: [
      "Nǚ: Hái děi máfan nǐ zài pǎo yí tàng, nǐ kàn wǒ, shízài zǒu bu kāi.",
      "Nán: Méishìr, fǎnzhèng wǒ yě shì shùnlù.",
      "Wèn: Cóng duìhuà zhōng wǒmen kěyǐ zhīdào shénme?",
    ],
    vietnameseMeaning: [
      "Nữ: Lại phải phiền anh đi thêm một chuyến, tôi thật sự không rời đi được.",
      "Nam: Không sao, đằng nào tôi cũng tiện đường.",
      "Hỏi: Qua đoạn hội thoại, ta biết được điều gì?",
    ],
    vocabs: ["跑一趟", "走不开"],
    vocabsPinyin: ["pǎo yí tàng", "zǒu bu kāi"],
    vocabsMeaning: ["Đi một chuyến", "Không rời đi được"],
    explanation: [
      {
        structure:
          "还得麻烦你…… · Mở lời nhờ vả lịch sự khi việc đó lại làm phiền người kia.",
        example: "还得麻烦你帮我确认一次时间。",
        examplePinyin: "Hái děi máfan nǐ bāng wǒ quèrèn yí cì shíjiān.",
        exampleMeaning: "Lại phải phiền bạn xác nhận giờ giúp tôi một lần nữa.",
      },
    ],
  },
  {
    id: "Q10",
    test: 7,
    level: 5,
    audio: "audio/hsk/tinhgiangtinhluyenhsk5/de7/1.10.MP3",
    prompt: "1.10",
    choicePinyin: [
      "xīngqītiān bú huì yǒu kèrén",
      "xīngqītiān bú bì nàme zǎo",
      "“wǒmen” jǐ diǎn chūmén héshì",
      "“wǒmen” dàodǐ jǐ diǎn chūmén",
    ],
    choices: [
      "星期天不会有客人",
      "星期天不必那么早",
      "“我们”几点出门合适",
      "“我们”到底几点出门",
    ],
    choiceMeaning: [
      "Chủ nhật sẽ không có khách",
      "Chủ nhật không cần đi sớm thế",
      "Mấy giờ chúng ta ra ngoài thì hợp lý",
      "Rốt cuộc mấy giờ chúng ta ra ngoài",
    ],
    answer: "星期天不必那么早",
    transcript: [
      "女:我们这就走吧。",
      "男:大礼拜天的,这才几点呀!",
      "问:男的是什么意思?",
    ],
    pinyin: [
      "Nǚ: Wǒmen zhè jiù zǒu ba.",
      "Nán: Dà lǐbàitiān de, zhè cái jǐ diǎn ya!",
      "Wèn: Nán de shì shénme yìsi?",
    ],
    vietnameseMeaning: [
      "Nữ: Mình đi ngay bây giờ nhé.",
      "Nam: Chủ nhật mà, mới có mấy giờ chứ!",
      "Hỏi: Người đàn ông có ý gì?",
    ],
    vocabs: ["礼拜天", "这就"],
    vocabsPinyin: ["lǐbàitiān", "zhè jiù"],
    vocabsMeaning: ["Chủ nhật", "Ngay bây giờ"],
    explanation: [
      {
        structure:
          "大……的，…… · Đưa thời điểm hoặc hoàn cảnh lên đầu để nhấn mạnh sự bất ngờ hay phàn nàn.",
        example: "大半夜的，你怎么还不睡？",
        examplePinyin: "Dà bànyè de, nǐ zěnme hái bú shuì?",
        exampleMeaning: "Nửa đêm rồi, sao bạn vẫn chưa ngủ?",
      },
    ],
  },
  {
    id: "Q11",
    test: 7,
    level: 5,
    audio: "audio/hsk/tinhgiangtinhluyenhsk5/de7/1.11.MP3",
    prompt: "1.11",
    choicePinyin: [
      "māma bù xǐhuan háizi chàngxì",
      "háizi chángcháng gēn māma zuòduì",
      "háizi hé māma tóngtái biǎoyǎn",
      "māma dàizhe háizi qù kànxì",
    ],
    choices: [
      "妈妈不喜欢孩子唱戏",
      "孩子常常跟妈妈作对",
      "孩子和妈妈同台表演",
      "妈妈带着孩子去看戏",
    ],
    choiceMeaning: [
      "Mẹ không thích con hát tuồng",
      "Con thường xuyên chống đối mẹ",
      "Con và mẹ biểu diễn cùng sân khấu",
      "Mẹ dẫn con đi xem tuồng",
    ],
    answer: "孩子常常跟妈妈作对",
    transcript: [
      "女:这孩子怎么老跟我唱对台戏?",
      "男:过了这阵子就好了,青春期嘛!",
      "问:从对话中我们可以知道什么?",
    ],
    pinyin: [
      "Nǚ: Zhè háizi zěnme lǎo gēn wǒ chàng duìtáixì?",
      "Nán: Guò le zhè zhènzi jiù hǎo le, qīngchūnqī ma!",
      "Wèn: Cóng duìhuà zhōng wǒmen kěyǐ zhīdào shénme?",
    ],
    vietnameseMeaning: [
      "Nữ: Sao đứa trẻ này cứ chống đối tôi thế?",
      "Nam: Qua giai đoạn này là ổn thôi, tuổi dậy thì mà!",
      "Hỏi: Qua đoạn hội thoại, ta biết được điều gì?",
    ],
    vocabs: ["这阵子", "青春期"],
    vocabsPinyin: ["zhè zhènzi", "qīngchūnqī"],
    vocabsMeaning: ["Khoảng thời gian này", "Tuổi dậy thì"],
    explanation: [
      {
        structure: "跟某人唱对台戏 · Cố tình làm trái hoặc chống đối ai đó.",
        example: "咱们有不同意见可以商量，别总唱对台戏。",
        examplePinyin:
          "Zánmen yǒu bùtóng yìjiàn kěyǐ shāngliang, bié zǒng chàng duìtáixì.",
        exampleMeaning:
          "Có ý kiến khác nhau thì bàn bạc, đừng cứ chống đối nhau.",
      },
    ],
  },
  {
    id: "Q12",
    test: 7,
    level: 5,
    audio: "audio/hsk/tinhgiangtinhluyenhsk5/de7/1.12.MP3",
    prompt: "1.12",
    choicePinyin: [
      "nán de de xìnggé nèixiàng hàixiū",
      "nán de yīnggāi jīngcháng péi fùmǔ",
      "nán de bù gāi xiàng fùmǔ yào qián",
      "nǚ de yào huí jiā tànwàng fùmǔ",
    ],
    choices: [
      "男的的性格内向害羞",
      "男的应该经常陪父母",
      "男的不该向父母要钱",
      "女的要回家探望父母",
    ],
    choiceMeaning: [
      "Người đàn ông hướng nội và nhút nhát",
      "Anh ấy nên thường xuyên ở bên bố mẹ",
      "Anh ấy không nên xin tiền bố mẹ",
      "Người phụ nữ muốn về thăm bố mẹ",
    ],
    answer: "男的不该向父母要钱",
    transcript: [
      "女:你呀你,都多大了,还三天两头向父母伸手,我都替你脸红!",
      "男:我也去找工作了,可是没有合适的呀!",
      "问:女的是什么意思?",
    ],
    pinyin: [
      "Nǚ: Nǐ ya nǐ, dōu duō dà le, hái sān tiān liǎng tóu xiàng fùmǔ shēn shǒu, wǒ dōu tì nǐ liǎnhóng!",
      "Nán: Wǒ yě qù zhǎo gōngzuò le, kěshì méiyǒu héshì de ya!",
      "Wèn: Nǚ de shì shénme yìsi?",
    ],
    vietnameseMeaning: [
      "Nữ: Anh ấy à, lớn từng này rồi mà vẫn suốt ngày xin tiền bố mẹ, tôi còn thấy ngượng thay!",
      "Nam: Tôi cũng đi tìm việc rồi, nhưng chẳng có việc nào phù hợp!",
      "Hỏi: Người phụ nữ muốn nói gì?",
    ],
    vocabs: ["三天两头", "向父母伸手"],
    vocabsPinyin: ["sān tiān liǎng tóu", "xiàng fùmǔ shēn shǒu"],
    vocabsMeaning: [
      "Dăm ba hôm lại, rất thường xuyên",
      "Ngửa tay xin tiền bố mẹ",
    ],
    explanation: [
      {
        structure:
          "三天两头 + động từ · Tả việc lặp lại thường xuyên, thường mang sắc thái phàn nàn.",
        example: "他三天两头迟到，大家都有意见。",
        examplePinyin: "Tā sān tiān liǎng tóu chídào, dàjiā dōu yǒu yìjiàn.",
        exampleMeaning:
          "Anh ấy cứ vài hôm lại đến muộn, mọi người đều không hài lòng.",
      },
    ],
  },
  {
    id: "Q13",
    test: 7,
    level: 5,
    audio: "audio/hsk/tinhgiangtinhluyenhsk5/de7/1.13.MP3",
    prompt: "1.13",
    choicePinyin: [
      "zhèlǐ zhǐ yǒu chuānghu méiyǒu mén",
      "dào shí kěndìng huì yǒu bànfǎ de",
      "yìbān shānjiǎo xià huì yǒu chēdào",
      "lǎobǎn bù tóngyì ānzhuāng xīn mén",
    ],
    choices: [
      "这里只有窗户没有门",
      "到时肯定会有办法的",
      "一般山脚下会有车道",
      "老板不同意安装新门",
    ],
    choiceMeaning: [
      "Ở đây chỉ có cửa sổ, không có cửa ra vào",
      "Đến lúc đó chắc chắn sẽ có cách",
      "Dưới chân núi thường có đường xe chạy",
      "Sếp không đồng ý lắp cửa mới",
    ],
    answer: "到时肯定会有办法的",
    transcript: [
      "女:我看你这办法多半行不通,让抠门儿老板同意更是没门儿!",
      "男:呵呵,没门有窗户呀!车到山前必有路!",
      "问:男的是什么意思?",
    ],
    pinyin: [
      "Nǚ: Wǒ kàn nǐ zhè bànfǎ duōbàn xíng bu tōng, ràng kōuménr lǎobǎn tóngyì gèng shì méiménr!",
      "Nán: Hēhē, méi mén yǒu chuānghu ya! Chē dào shān qián bì yǒu lù!",
      "Wèn: Nán de shì shénme yìsi?",
    ],
    vietnameseMeaning: [
      "Nữ: Tôi thấy cách này khó mà thành, khiến ông sếp keo kiệt đồng ý lại càng vô vọng!",
      "Nam: Ha ha, hết cửa chính thì còn cửa sổ! Đến lúc đó thể nào cũng có cách!",
      "Hỏi: Người đàn ông muốn nói gì?",
    ],
    vocabs: ["行不通", "抠门儿"],
    vocabsPinyin: ["xíng bu tōng", "kōuménr"],
    vocabsMeaning: ["Không khả thi", "Keo kiệt"],
    explanation: [
      {
        structure:
          "车到山前必有路 · Tục ngữ dùng để an ủi rằng đến lúc gặp khó sẽ tìm được cách giải quyết.",
        example: "先别急，车到山前必有路。",
        examplePinyin: "Xiān bié jí, chē dào shān qián bì yǒu lù.",
        exampleMeaning: "Đừng vội lo, đến lúc đó rồi sẽ có cách.",
      },
    ],
  },
  {
    id: "Q14",
    test: 7,
    level: 5,
    audio: "audio/hsk/tinhgiangtinhluyenhsk5/de7/1.14.MP3",
    prompt: "1.14",
    choicePinyin: [
      "jīdàn hé gǔtou hěn yǒu yíngyǎng",
      "fēnmíng gùyì zhǎo tā de máfan",
      "shéi chī le jīdàn lǐ de gǔtou",
      "rènzhēn xiě bàogào shì yīnggāi de",
    ],
    choices: [
      "鸡蛋和骨头很有营养",
      "分明故意找他的麻烦",
      "谁吃了鸡蛋里的骨头",
      "认真写报告是应该的",
    ],
    choiceMeaning: [
      "Trứng và xương rất bổ dưỡng",
      "Rõ ràng họ cố tình gây khó dễ cho anh ấy",
      "Ai đã ăn xương trong trứng",
      "Viết báo cáo nghiêm túc là điều nên làm",
    ],
    answer: "分明故意找他的麻烦",
    transcript: [
      "女:你的那份调查报告又返工了?",
      "男:哼,还不是鸡蛋里挑骨头!!",
      "问:男的是什么意思?",
    ],
    pinyin: [
      "Nǚ: Nǐ de nà fèn diàochá bàogào yòu fǎngōng le?",
      "Nán: Hēng, hái bú shì jīdàn lǐ tiāo gǔtou!",
      "Wèn: Nán de shì shénme yìsi?",
    ],
    vietnameseMeaning: [
      "Nữ: Báo cáo khảo sát của anh lại phải làm lại à?",
      "Nam: Hừ, chẳng qua là họ cố tình bới móc thôi!",
      "Hỏi: Người đàn ông muốn nói gì?",
    ],
    vocabs: ["返工", "分明"],
    vocabsPinyin: ["fǎngōng", "fēnmíng"],
    vocabsMeaning: ["Làm lại", "Rõ ràng, rành rành"],
    explanation: [
      {
        structure:
          "鸡蛋里挑骨头 · Bới móc tiểu tiết, cố tìm lỗi ở một việc vốn đã ổn.",
        example: "报告已经改了三遍，他还在鸡蛋里挑骨头。",
        examplePinyin:
          "Bàogào yǐjīng gǎi le sān biàn, tā hái zài jīdàn lǐ tiāo gǔtou.",
        exampleMeaning: "Báo cáo đã sửa ba lần mà anh ta vẫn cố bới móc.",
      },
    ],
  },
  {
    id: "Q15",
    test: 7,
    level: 5,
    audio: "audio/hsk/tinhgiangtinhluyenhsk5/de7/1.15.MP3",
    prompt: "1.15",
    choicePinyin: [
      "nǐ shǒu lǐ ná de shì shénme dōngxi",
      "“wǒ” bù xiǎng jiàndào nǐ de péngyou",
      "“wǒ” méi shíjiān zhāodài nǐ péngyou",
      "“wǒ” zuò bu liǎo tài nán de tímù",
    ],
    choices: [
      "你手里拿的是什么东西",
      "“我”不想见到你的朋友",
      "“我”没时间招待你朋友",
      "“我”做不了太难的题目",
    ],
    choiceMeaning: [
      "Anh đang cầm thứ gì trong tay",
      "Tôi không muốn gặp bạn của anh",
      "Tôi không có thời gian tiếp đãi bạn anh",
      "Tôi không làm được bài quá khó",
    ],
    answer: "“我”没时间招待你朋友",
    transcript: [
      "男:周五想请几个朋友来家里,老婆,能给我们露一手吗?",
      "女:这不是给我出难题吗?我周六答辩呀!",
      "问:女的是什么意思?",
    ],
    pinyin: [
      "Nán: Zhōuwǔ xiǎng qǐng jǐ ge péngyou lái jiā lǐ, lǎopo, néng gěi wǒmen lòu yì shǒu ma?",
      "Nǚ: Zhè bú shì gěi wǒ chū nántí ma? Wǒ zhōuliù dábiàn ya!",
      "Wèn: Nǚ de shì shénme yìsi?",
    ],
    vietnameseMeaning: [
      "Nam: Thứ Sáu anh định mời vài người bạn đến nhà. Em trổ tài cho bọn anh xem được không?",
      "Nữ: Thế chẳng phải làm khó em à? Thứ Bảy em phải bảo vệ luận văn đấy!",
      "Hỏi: Người phụ nữ muốn nói gì?",
    ],
    vocabs: ["露一手", "答辩"],
    vocabsPinyin: ["lòu yì shǒu", "dábiàn"],
    vocabsMeaning: [
      "Trổ tài",
      "Bảo vệ công trình, luận văn hoặc phần trình bày",
    ],
    explanation: [
      {
        structure:
          "这不是给我出难题吗？ · Câu hỏi tu từ để nói đề nghị của người kia đặt mình vào thế khó.",
        example: "明天就要交稿，你现在让我重写，这不是给我出难题吗？",
        examplePinyin:
          "Míngtiān jiù yào jiāogǎo, nǐ xiànzài ràng wǒ chóngxiě, zhè bú shì gěi wǒ chū nántí ma?",
        exampleMeaning:
          "Mai phải nộp bản thảo rồi, giờ bạn bảo tôi viết lại, thế chẳng phải làm khó tôi à?",
      },
    ],
  },
  {
    id: "Q16",
    test: 7,
    level: 5,
    audio: "audio/hsk/tinhgiangtinhluyenhsk5/de7/1.16.MP3",
    prompt: "1.16",
    choicePinyin: [
      "shēnghuó bùnéng yāoqiú tài gāo",
      "jiārén zhījiān yīnggāi kuānróng",
      "shēnghuó běnlái xūyào rěnnài",
      "yīnggāi yángé yāoqiú zìjǐ",
    ],
    choices: [
      "生活不能要求太高",
      "家人之间应该宽容",
      "生活本来需要忍耐",
      "应该严格要求自己",
    ],
    choiceMeaning: [
      "Trong cuộc sống đừng đòi hỏi quá cao",
      "Người nhà nên bao dung với nhau",
      "Cuộc sống vốn cần nhẫn nhịn",
      "Nên nghiêm khắc với bản thân",
    ],
    answer: "生活不能要求太高",
    transcript: [
      "女:既不想委屈自己,又不想看嫂子的脸色,你说我该怎么办?",
      "男:我看你就别高不成低不就的了,差不多就行了。",
      "问:男的是什么意思?",
    ],
    pinyin: [
      "Nǚ: Jì bù xiǎng wěiqu zìjǐ, yòu bù xiǎng kàn sǎozi de liǎnsè, nǐ shuō wǒ gāi zěnme bàn?",
      "Nán: Wǒ kàn nǐ jiù bié gāo bù chéng dī bú jiù de le, chàbuduō jiù xíng le.",
      "Wèn: Nán de shì shénme yìsi?",
    ],
    vietnameseMeaning: [
      "Nữ: Tôi vừa không muốn chịu ấm ức, vừa không muốn phải nhìn sắc mặt chị dâu. Anh bảo tôi nên làm sao?",
      "Nam: Theo tôi, cô đừng kén quá, cái tốt hơn thì không với tới, cái vừa tầm lại không chịu. Tạm ổn là được rồi.",
      "Hỏi: Người đàn ông muốn nói gì?",
    ],
    vocabs: ["看脸色", "高不成低不就"],
    vocabsPinyin: ["kàn liǎnsè", "gāo bù chéng dī bú jiù"],
    vocabsMeaning: [
      "Dè chừng sắc mặt người khác",
      "Không đạt cái cao, lại không chịu cái thấp",
    ],
    explanation: [
      {
        structure:
          "既不……，又不…… · Nêu hai điều cùng không muốn hoặc cùng không xảy ra.",
        example: "我既不想麻烦朋友，又不想耽误工作。",
        examplePinyin:
          "Wǒ jì bù xiǎng máfan péngyou, yòu bù xiǎng dānwu gōngzuò.",
        exampleMeaning:
          "Tôi vừa không muốn làm phiền bạn bè, vừa không muốn làm chậm công việc.",
      },
    ],
  },
  {
    id: "Q17",
    test: 7,
    level: 5,
    audio: "audio/hsk/tinhgiangtinhluyenhsk5/de7/1.17.MP3",
    prompt: "1.17",
    choicePinyin: [
      "“wǒ” zhīdào nǐ zhǔn huì chídào de",
      "“wǒ” xiāngxìn nǐ kěndìng huì lái de",
      "nǐ gāngcái dàodǐ shuō shénme le",
      "nǐ wèishénme bù zūnshǒu nuòyán",
    ],
    choices: [
      "“我”知道你准会迟到的",
      "“我”相信你肯定会来的",
      "你刚才到底说什么了",
      "你为什么不遵守诺言",
    ],
    choiceMeaning: [
      "Tôi biết chắc anh sẽ đến muộn",
      "Tôi tin chắc anh sẽ đến",
      "Rốt cuộc anh vừa nói gì",
      "Sao anh không giữ lời",
    ],
    answer: "“我”相信你肯定会来的",
    transcript: [
      "女:瞧,我说什么来着,这不是来了吗?",
      "男:真对不起,我来晚了,这车堵得!",
      "问:女的是什么意思?",
    ],
    pinyin: [
      "Nǚ: Qiáo, wǒ shuō shénme láizhe, zhè bú shì lái le ma?",
      "Nán: Zhēn duìbuqǐ, wǒ lái wǎn le, zhè chē dǔ de!",
      "Wèn: Nǚ de shì shénme yìsi?",
    ],
    vietnameseMeaning: [
      "Nữ: Thấy chưa, tôi đã nói gì nào, anh ấy đến rồi đấy thôi!",
      "Nam: Xin lỗi, tôi đến muộn. Đường tắc kinh khủng!",
      "Hỏi: Người phụ nữ muốn nói gì?",
    ],
    vocabs: ["来着", "堵车"],
    vocabsPinyin: ["láizhe", "dǔchē"],
    vocabsMeaning: ["Trợ từ gợi lại điều vừa nói hoặc đã xảy ra", "Tắc đường"],
    explanation: [
      {
        structure:
          "这不是……了吗？ · Chỉ vào việc vừa xảy ra để xác nhận điều mình đã nói.",
        example: "我说他会回电话的，这不是打回来了吗？",
        examplePinyin:
          "Wǒ shuō tā huì huí diànhuà de, zhè bú shì dǎ huílái le ma?",
        exampleMeaning:
          "Tôi đã nói anh ấy sẽ gọi lại mà, giờ gọi lại rồi đấy thôi!",
      },
    ],
  },
  {
    id: "Q18",
    test: 7,
    level: 5,
    audio: "audio/hsk/tinhgiangtinhluyenhsk5/de7/1.18.MP3",
    prompt: "1.18",
    choicePinyin: [
      "shēngbìng de rén liǎnsè dōu bú tài hǎokàn",
      "jiāwùshì gāi yóu fūqī gòngtóng chéngdān",
      "biérén bù hǎo píngjià nǐmen de jiāshì",
      "bù yīnggāi qù fǎyuàn jiějué jiāwùshì",
    ],
    choices: [
      "生病的人脸色都不太好看",
      "家务事该由夫妻共同承担",
      "别人不好评价你们的家事",
      "不应该去法院解决家务事",
    ],
    choiceMeaning: [
      "Người bệnh thường có sắc mặt không tốt",
      "Việc nhà nên do hai vợ chồng cùng gánh vác",
      "Người ngoài khó nhận xét chuyện nhà của hai người",
      "Không nên ra tòa để giải quyết chuyện gia đình",
    ],
    answer: "别人不好评价你们的家事",
    transcript: [
      "女:老刘,你给评评理。他整天不着家,一回来就没个好脸,我这是招他惹他了?",
      "男:清官难断家务事呀,你让我怎么说?",
      "问:男的是什么意思?",
    ],
    pinyin: [
      "Nǚ: Lǎo Liú, nǐ gěi píngping lǐ. Tā zhěngtiān bù zháo jiā, yì huílái jiù méi ge hǎo liǎn, wǒ zhè shì zhāo tā rě tā le?",
      "Nán: Qīngguān nán duàn jiāwùshì ya, nǐ ràng wǒ zěnme shuō?",
      "Wèn: Nán de shì shénme yìsi?",
    ],
    vietnameseMeaning: [
      "Nữ: Anh Lưu, anh phân xử giúp tôi. Anh ấy suốt ngày chẳng về nhà, vừa về là mặt nặng mày nhẹ. Tôi đã làm gì chọc giận anh ấy chứ?",
      "Nam: Quan thanh liêm còn khó phân xử chuyện nhà, cô bảo tôi nói sao đây?",
      "Hỏi: Người đàn ông muốn nói gì?",
    ],
    vocabs: ["评理", "不着家"],
    vocabsPinyin: ["pínglǐ", "bù zháo jiā"],
    vocabsMeaning: ["Phân xử đúng sai", "Suốt ngày vắng nhà"],
    explanation: [
      {
        structure:
          "清官难断家务事 · Tục ngữ nói rằng chuyện gia đình phức tạp, người ngoài khó phân xử đúng sai.",
        example: "他们的家事我不便插嘴，清官难断家务事嘛。",
        examplePinyin:
          "Tāmen de jiāshì wǒ bú biàn chāzuǐ, qīngguān nán duàn jiāwùshì ma.",
        exampleMeaning:
          "Tôi khó xen lời vào chuyện nhà họ, vì người ngoài khó phân xử chuyện gia đình.",
      },
    ],
  },
  {
    id: "Q19",
    test: 7,
    level: 5,
    audio: "audio/hsk/tinhgiangtinhluyenhsk5/de7/1.19.MP3",
    prompt: "1.19",
    choicePinyin: [
      "chū hǎi dǎ yú shì hěn wēixiǎn de",
      "zhǐ yǔnxǔ sān tiān shàng yí cì wǎng",
      "bù jiānchí shénme yě zuò bu hǎo",
      "bùnéng ràng háizi tiāntiān shàngwǎng",
    ],
    choices: [
      "出海打鱼是很危险的",
      "只允许三天上一次网",
      "不坚持什么也做不好",
      "不能让孩子天天上网",
    ],
    choiceMeaning: [
      "Ra biển đánh cá rất nguy hiểm",
      "Chỉ cho phép lên mạng ba ngày một lần",
      "Không kiên trì thì chẳng làm tốt được việc gì",
      "Không thể để con lên mạng mỗi ngày",
    ],
    answer: "不坚持什么也做不好",
    transcript: [
      "女:孩子想学乐器,我们给他请个老师吧。",
      "男:三天打鱼,两天晒网,学得成什么?",
      "问:男的是什么意思?",
    ],
    pinyin: [
      "Nǚ: Háizi xiǎng xué yuèqì, wǒmen gěi tā qǐng ge lǎoshī ba.",
      "Nán: Sān tiān dǎ yú, liǎng tiān shài wǎng, xué de chéng shénme?",
      "Wèn: Nán de shì shénme yìsi?",
    ],
    vietnameseMeaning: [
      "Nữ: Con muốn học nhạc cụ, mình mời thầy dạy cho con nhé.",
      "Nam: Học bữa đực bữa cái như thế thì học được gì?",
      "Hỏi: Người đàn ông muốn nói gì?",
    ],
    vocabs: ["乐器", "坚持"],
    vocabsPinyin: ["yuèqì", "jiānchí"],
    vocabsMeaning: ["Nhạc cụ", "Kiên trì"],
    explanation: [
      {
        structure:
          "三天打鱼，两天晒网 · Chỉ việc làm ngắt quãng, thiếu kiên trì.",
        example: "学语言要天天练，不能三天打鱼，两天晒网。",
        examplePinyin:
          "Xué yǔyán yào tiāntiān liàn, bùnéng sān tiān dǎ yú, liǎng tiān shài wǎng.",
        exampleMeaning:
          "Học ngoại ngữ phải luyện hằng ngày, không thể học bữa đực bữa cái.",
      },
    ],
  },
  {
    id: "Q20",
    test: 7,
    level: 5,
    audio: "audio/hsk/tinhgiangtinhluyenhsk5/de7/1.20.MP3",
    prompt: "1.20",
    choicePinyin: [
      "fēijī shang",
      "gōngjiāochē",
      "huǒchē shang",
      "lúnchuán shang",
    ],
    choices: ["飞机上", "公交车", "火车上", "轮船上"],
    choiceMeaning: ["Trên máy bay", "Xe buýt", "Trên tàu hỏa", "Trên tàu thủy"],
    answer: "飞机上",
    transcript: [
      "男:请问,17A 在哪里?",
      "女:就是靠窗户的那个。",
      "男:可以帮我把行李放上去吗?",
      "女:好的,没问题。",
      "问:他们最可能是在哪里说话?",
    ],
    pinyin: [
      "Nán: Qǐngwèn, shíqī A zài nǎlǐ?",
      "Nǚ: Jiùshì kào chuānghu de nàge.",
      "Nán: Kěyǐ bāng wǒ bǎ xíngli fàng shàngqu ma?",
      "Nǚ: Hǎo de, méi wèntí.",
      "Wèn: Tāmen zuì kěnéng shì zài nǎlǐ shuōhuà?",
    ],
    vietnameseMeaning: [
      "Nam: Xin hỏi ghế 17A ở đâu?",
      "Nữ: Là ghế sát cửa sổ kia.",
      "Nam: Cô giúp tôi đặt hành lý lên trên được không?",
      "Nữ: Vâng, được ạ.",
      "Hỏi: Có khả năng nhất họ đang nói chuyện ở đâu?",
    ],
    vocabs: ["靠窗户", "行李"],
    vocabsPinyin: ["kào chuānghu", "xíngli"],
    vocabsMeaning: ["Sát cửa sổ", "Hành lý"],
    explanation: [
      {
        structure:
          "可以帮我把…… + động từ + bổ ngữ chỉ hướng + 吗？ · Nhờ ai đó di chuyển một vật đến vị trí mong muốn.",
        example: "可以帮我把箱子搬进去吗？",
        examplePinyin: "Kěyǐ bāng wǒ bǎ xiāngzi bān jìnqu ma?",
        exampleMeaning:
          "Bạn có thể giúp tôi bê chiếc thùng vào trong được không?",
      },
    ],
  },
];
