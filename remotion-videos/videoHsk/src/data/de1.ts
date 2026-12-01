import type { HskQuestion } from "../types/hsk.types";

// Audio assets exist; the exam media/config and registry entry are still pending.

export const hskQuestions: readonly HskQuestion[] = [
  {
    id: "Q01",
    test: 1,
    level: 5,
    audio: "audio/hsk/tinhgiangtinhluyenhsk5/de1/1.01.MP3",
    prompt: "1.1",
    choices: ["戒不了", "马上戒", "无所谓", "不想戒"],
    choicePinyin: ["jiè bu liǎo", "mǎshàng jiè", "wúsuǒwèi", "bù xiǎng jiè"],
    choiceMeaning: [
      "Không cai được",
      "Cai ngay lập tức",
      "Sao cũng được, không quan tâm",
      "Không muốn cai",
    ],
    answer: "戒不了",
    transcript: [
      "女：爸，您瞧您，这咳嗽都是您抽烟抽的，就戒了吧！",
      "男：我也知道呀，可哪戒得了呀？",
      "问：男的是什么意思？",
    ],
    pinyin: [
      "Nǚ: Bà, nín qiáo nín, zhè késou dōu shì nín chōuyān chōu de, jiù jiè le ba!",
      "Nán: Wǒ yě zhīdào ya, kě nǎ jiè de liǎo ya?",
      "Wèn: Nán de shì shénme yìsi?",
    ],
    vietnameseMeaning: [
      "Nữ: Bố xem bố kìa, ho thế này đều là do hút thuốc đấy, bố bỏ thuốc đi!",
      "Nam: Bố cũng biết chứ, nhưng làm sao mà bỏ được?",
      "Hỏi: Người đàn ông có ý gì?",
    ],
    vocabs: ["咳嗽", "抽烟", "戒"],
    vocabsPinyin: ["késou", "chōuyān", "jiè"],
    vocabsMeaning: ["Ho", "Hút thuốc", "Cai, bỏ một thói quen"],
    explanation: [
      {
        structure:
          "Động từ + 得了 / 不了: Có thể / không thể làm được; 了 đọc là liǎo.",
        example: "这么多工作，我一个人做不了。",
        examplePinyin: "Zhème duō gōngzuò, wǒ yí ge rén zuò bu liǎo.",
        exampleMeaning: "Nhiều việc thế này, một mình tôi không làm nổi.",
      },
    ],
  },
  {
    id: "Q02",
    test: 1,
    level: 5,
    audio: "audio/hsk/tinhgiangtinhluyenhsk5/de1/1.02.MP3",
    prompt: "1.2",
    choices: ["虚心", "兴奋", "厌烦", "恭敬"],
    choicePinyin: ["xūxīn", "xīngfèn", "yànfán", "gōngjìng"],
    choiceMeaning: [
      "Khiêm tốn, cầu thị",
      "Phấn khích",
      "Chán ngán, bực bội",
      "Kính cẩn",
    ],
    answer: "厌烦",
    transcript: [
      "女：还玩儿呀？你想不想上大学了？你看人家大全……",
      "男：又来了，耳朵都快生茧子了。",
      "问：男的是什么态度？",
    ],
    pinyin: [
      "Nǚ: Hái wánr ya? Nǐ xiǎng bu xiǎng shàng dàxué le? Nǐ kàn rénjia Dàquán…",
      "Nán: Yòu lái le, ěrduo dōu kuài shēng jiǎnzi le.",
      "Wèn: Nán de shì shénme tàidu?",
    ],
    vietnameseMeaning: [
      "Nữ: Vẫn còn chơi à? Con có muốn vào đại học nữa không? Con nhìn Đại Toàn nhà người ta kìa…",
      "Nam: Lại nữa rồi, con nghe đến chai cả tai rồi.",
      "Hỏi: Người đàn ông có thái độ như thế nào?",
    ],
    vocabs: ["上大学", "生茧子", "厌烦"],
    vocabsPinyin: ["shàng dàxué", "shēng jiǎnzi", "yànfán"],
    vocabsMeaning: [
      "Học đại học",
      "Bị chai; ở đây nói quá việc nghe lặp đi lặp lại",
      "Chán ngán, bực bội",
    ],
    explanation: [
      {
        structure:
          "都快…了: Đã sắp… rồi; có thể dùng để nói quá, nhấn mạnh mức độ.",
        example: "这句话我都快听腻了。",
        examplePinyin: "Zhè jù huà wǒ dōu kuài tīng nì le.",
        exampleMeaning: "Câu này tôi nghe đến sắp phát chán rồi.",
      },
    ],
  },
  {
    id: "Q03",
    test: 1,
    level: 5,
    audio: "audio/hsk/tinhgiangtinhluyenhsk5/de1/1.03.MP3",
    prompt: "1.3",
    choices: ["害怕", "埋怨", "佩服", "嘲笑"],
    choicePinyin: ["hàipà", "mányuàn", "pèifu", "cháoxiào"],
    choiceMeaning: ["Sợ hãi", "Oán trách", "Khâm phục", "Chế giễu"],
    answer: "嘲笑",
    transcript: [
      "男：就你那水平，还想跟我争？真是不知天高地厚！",
      "女：你别门缝儿里看人好不好？",
      "问：男的是什么语气？",
    ],
    pinyin: [
      "Nán: Jiù nǐ nà shuǐpíng, hái xiǎng gēn wǒ zhēng? Zhēn shì bù zhī tiān gāo dì hòu!",
      "Nǚ: Nǐ bié ménfèngr lǐ kàn rén hǎo bu hǎo?",
      "Wèn: Nán de shì shénme yǔqì?",
    ],
    vietnameseMeaning: [
      "Nam: Trình độ như cô mà cũng muốn tranh với tôi à? Đúng là không biết trời cao đất dày!",
      "Nữ: Anh đừng có coi thường người khác như thế được không?",
      "Hỏi: Người đàn ông nói với giọng điệu như thế nào?",
    ],
    vocabs: ["争", "不知天高地厚", "门缝儿里看人"],
    vocabsPinyin: ["zhēng", "bù zhī tiān gāo dì hòu", "ménfèngr lǐ kàn rén"],
    vocabsMeaning: [
      "Tranh giành, cạnh tranh",
      "Không biết trời cao đất dày, không tự lượng sức",
      "Nhìn người qua khe cửa; coi thường người khác",
    ],
    explanation: [
      {
        structure:
          "就 + người/trình độ + 还想…: Với… mà còn muốn…; thường mang sắc thái coi nhẹ.",
        example: "就你这点儿经验，还想独自完成这么大的项目？",
        examplePinyin:
          "Jiù nǐ zhè diǎnr jīngyàn, hái xiǎng dúzì wánchéng zhème dà de xiàngmù?",
        exampleMeaning:
          "Với chút kinh nghiệm của anh mà còn muốn tự làm xong dự án lớn như vậy sao?",
      },
    ],
  },
  {
    id: "Q04",
    test: 1,
    level: 5,
    audio: "audio/hsk/tinhgiangtinhluyenhsk5/de1/1.04.MP3",
    prompt: "1.4",
    choices: ["故意挑毛病", "容不得鹏鹏", "不愿意打扫", "很溺爱鹏鹏"],
    choicePinyin: [
      "gùyì tiāo máobìng",
      "róng bu de Péngpeng",
      "bú yuànyì dǎsǎo",
      "hěn nì'ài Péngpeng",
    ],
    choiceMeaning: [
      "Cố tình bắt bẻ",
      "Không chịu nổi Bằng Bằng",
      "Không muốn dọn dẹp",
      "Rất nuông chiều Bằng Bằng",
    ],
    answer: "故意挑毛病",
    transcript: [
      "女：鹏鹏，你要是不把玩具收拾好，看我怎么收拾你！",
      "男：想找碴儿冲我来呀，干吗跟孩子撒气？",
      "问：男的觉得女的怎么了？",
    ],
    pinyin: [
      "Nǚ: Péngpeng, nǐ yàoshi bù bǎ wánjù shōushi hǎo, kàn wǒ zěnme shōushi nǐ!",
      "Nán: Xiǎng zhǎo chár chòng wǒ lái ya, gànmá gēn háizi sāqì?",
      "Wèn: Nán de juéde nǚ de zěnme le?",
    ],
    vietnameseMeaning: [
      "Nữ: Bằng Bằng, nếu con không dọn đồ chơi cho gọn thì cứ liệu hồn với mẹ!",
      "Nam: Muốn kiếm chuyện thì nhắm vào tôi đây này, sao lại trút giận lên con?",
      "Hỏi: Người đàn ông cho rằng người phụ nữ đang làm gì?",
    ],
    vocabs: ["收拾", "找碴儿", "撒气"],
    vocabsPinyin: ["shōushi", "zhǎo chár", "sāqì"],
    vocabsMeaning: [
      "Dọn dẹp; cũng có nghĩa là trị, trừng phạt",
      "Kiếm chuyện, cố ý bắt bẻ",
      "Trút giận",
    ],
    explanation: [
      {
        structure:
          "把 + tân ngữ + động từ + 好: Làm xong hoặc làm tốt việc gì.",
        example: "请把房间收拾好。",
        examplePinyin: "Qǐng bǎ fángjiān shōushi hǎo.",
        exampleMeaning: "Hãy dọn căn phòng cho gọn gàng.",
      },
    ],
  },
  {
    id: "Q05",
    test: 1,
    level: 5,
    audio: "audio/hsk/tinhgiangtinhluyenhsk5/de1/1.05.MP3",
    prompt: "1.5",
    choices: ["已经原谅他", "感到很抱歉", "绝对不原谅", "很难接受他"],
    choicePinyin: [
      "yǐjīng yuánliàng tā",
      "gǎndào hěn bàoqiàn",
      "juéduì bù yuánliàng",
      "hěn nán jiēshòu tā",
    ],
    choiceMeaning: [
      "Đã tha thứ cho anh ấy",
      "Cảm thấy rất có lỗi",
      "Tuyệt đối không tha thứ",
      "Rất khó chấp nhận anh ấy",
    ],
    answer: "很难接受他",
    transcript: [
      "男：人都有犯错的时候，他既然回来了，就好好儿过日子吧。",
      "女：道理虽然如此，但一想起他以前做的那些事，心里总有点儿过不去。",
      "问：女的是什么意思？",
    ],
    pinyin: [
      "Nán: Rén dōu yǒu fàncuò de shíhou, tā jìrán huílai le, jiù hǎohāor guò rìzi ba.",
      "Nǚ: Dàoli suīrán rúcǐ, dàn yì xiǎngqǐ tā yǐqián zuò de nàxiē shì, xīn lǐ zǒng yǒu diǎnr guò bu qù.",
      "Wèn: Nǚ de shì shénme yìsi?",
    ],
    vietnameseMeaning: [
      "Nam: Ai cũng có lúc mắc lỗi, anh ấy đã về rồi thì hãy sống với nhau cho tốt đi.",
      "Nữ: Biết là vậy, nhưng cứ nghĩ đến những việc anh ấy từng làm thì trong lòng tôi vẫn khó vượt qua.",
      "Hỏi: Người phụ nữ có ý gì?",
    ],
    vocabs: ["犯错", "过日子", "过不去"],
    vocabsPinyin: ["fàncuò", "guò rìzi", "guò bu qù"],
    vocabsMeaning: [
      "Mắc lỗi",
      "Sống, sinh hoạt; sống đời vợ chồng",
      "Không vượt qua được; còn vướng mắc trong lòng",
    ],
    explanation: [
      {
        structure:
          "既然…，就…: Đã… thì…; lấy sự việc đã có làm cơ sở cho kết luận.",
        example: "既然决定了，就认真去做吧。",
        examplePinyin: "Jìrán juédìng le, jiù rènzhēn qù zuò ba.",
        exampleMeaning: "Đã quyết định rồi thì hãy làm cho nghiêm túc.",
      },
    ],
  },
  {
    id: "Q06",
    test: 1,
    level: 5,
    audio: "audio/hsk/tinhgiangtinhluyenhsk5/de1/1.06.MP3",
    prompt: "1.6",
    choices: ["打架", "警告", "安慰", "劝架"],
    choicePinyin: ["dǎjià", "jǐnggào", "ānwèi", "quànjià"],
    choiceMeaning: [
      "Đánh nhau",
      "Cảnh cáo",
      "An ủi",
      "Can ngăn đánh nhau, can gián",
    ],
    answer: "劝架",
    transcript: [
      "男：你骂谁呀？你再说一遍！",
      "女：瞧你们两，挺大的人了，有话不能好好儿说呀？动什么粗！",
      "问：女的在干什么？",
    ],
    pinyin: [
      "Nán: Nǐ mà shéi ya? Nǐ zài shuō yí biàn!",
      "Nǚ: Qiáo nǐmen liǎng, tǐng dà de rén le, yǒu huà bù néng hǎohāor shuō ya? Dòng shénme cū!",
      "Wèn: Nǚ de zài gàn shénme?",
    ],
    vietnameseMeaning: [
      "Nam: Anh chửi ai đấy? Nói lại lần nữa xem!",
      "Nữ: Nhìn hai anh kìa, lớn cả rồi, có gì không thể nói chuyện đàng hoàng sao? Sao phải dùng vũ lực!",
      "Hỏi: Người phụ nữ đang làm gì?",
    ],
    vocabs: ["骂", "动粗", "劝架"],
    vocabsPinyin: ["mà", "dòng cū", "quànjià"],
    vocabsMeaning: [
      "Mắng, chửi",
      "Dùng vũ lực, hành xử thô bạo",
      "Can ngăn người khác đánh nhau hoặc cãi nhau",
    ],
    explanation: [
      {
        structure:
          "Động từ + 什么 + tân ngữ: Hỏi tu từ để phản đối hành động, ‘… làm gì!’.",
        example: "吵什么架，有话好好儿说！",
        examplePinyin: "Chǎo shénme jià, yǒu huà hǎohāor shuō!",
        exampleMeaning: "Cãi nhau làm gì, có gì thì nói chuyện cho đàng hoàng!",
      },
    ],
  },
  {
    id: "Q07",
    test: 1,
    level: 5,
    audio: "audio/hsk/tinhgiangtinhluyenhsk5/de1/1.07.MP3",
    prompt: "1.7",
    choices: [
      "独自旅行更自由",
      "志同道合很重要",
      "不愿意跟人交流",
      "喜欢孤独的旅行",
    ],
    choicePinyin: [
      "dúzì lǚxíng gèng zìyóu",
      "zhìtóng-dàohé hěn zhòngyào",
      "bú yuànyì gēn rén jiāoliú",
      "xǐhuan gūdú de lǚxíng",
    ],
    choiceMeaning: [
      "Đi du lịch một mình tự do hơn",
      "Có cùng chí hướng, hợp nhau là rất quan trọng",
      "Không muốn giao tiếp với người khác",
      "Thích những chuyến du lịch cô độc",
    ],

    answer: "志同道合很重要",
    transcript: [
      "女：一个人出去旅行不觉得孤独吗？连一个说话的人都没有。",
      "男：没什么共同语言还不如一个人自由自在。",
      "问：男的是什么意思？",
    ],
    pinyin: [
      "Nǚ: Yí ge rén chūqu lǚxíng bù juéde gūdú ma? Lián yí ge shuōhuà de rén dōu méiyǒu.",
      "Nán: Méi shénme gòngtóng yǔyán hái bùrú yí ge rén zìyóu-zìzài.",
      "Wèn: Nán de shì shénme yìsi?",
    ],
    vietnameseMeaning: [
      "Nữ: Đi du lịch một mình không thấy cô đơn sao? Đến một người nói chuyện cùng cũng không có.",
      "Nam: Không có tiếng nói chung thì thà một mình tự do tự tại còn hơn.",
      "Hỏi: Người đàn ông có ý gì?",
    ],
    vocabs: ["共同语言", "自由自在", "志同道合"],
    vocabsPinyin: ["gòngtóng yǔyán", "zìyóu-zìzài", "zhìtóng-dàohé"],
    vocabsMeaning: [
      "Tiếng nói chung, điểm chung để trò chuyện",
      "Tự do tự tại",
      "Cùng chí hướng, tâm đầu ý hợp",
    ],
    explanation: [
      {
        structure:
          "与其…，还不如…: Thay vì… thì thà… còn hơn; khẩu ngữ có thể lược 与其.",
        example: "与其在家发愁，还不如出去走走。",
        examplePinyin: "Yǔqí zài jiā fāchóu, hái bùrú chūqu zǒuzou.",
        exampleMeaning:
          "Thay vì ở nhà lo buồn thì thà ra ngoài đi dạo còn hơn.",
      },
    ],
  },
  {
    id: "Q08",
    test: 1,
    level: 5,
    audio: "audio/hsk/tinhgiangtinhluyenhsk5/de1/1.08.MP3",
    prompt: "1.8",
    choices: [
      "男的常向女的要钱",
      "女的向男的借过钱",
      "男的来约女的骑马",
      "女的不愿给男的钱",
    ],
    choicePinyin: [
      "nán de cháng xiàng nǚ de yào qián",
      "nǚ de xiàng nán de jiè guo qián",
      "nán de lái yuē nǚ de qí mǎ",
      "nǚ de bú yuàn gěi nán de qián",
    ],
    choiceMeaning: [
      "Người đàn ông thường xin tiền người phụ nữ",
      "Người phụ nữ từng vay tiền người đàn ông",
      "Người đàn ông đến rủ người phụ nữ cưỡi ngựa",
      "Người phụ nữ không muốn cho người đàn ông tiền",
    ],
    answer: "男的常向女的要钱",
    transcript: [
      "男：二姐，你越来越年轻了，姐夫真是好福气呀！",
      "女：去，少拍马屁！说吧，这次又要多少？",
      "问：从对话中我们可以知道什么？",
    ],
    pinyin: [
      "Nán: Èr jiě, nǐ yuè lái yuè niánqīng le, jiěfu zhēn shì hǎo fúqi ya!",
      "Nǚ: Qù, shǎo pāi mǎpì! Shuō ba, zhè cì yòu yào duōshao?",
      "Wèn: Cóng duìhuà zhōng wǒmen kěyǐ zhīdào shénme?",
    ],
    vietnameseMeaning: [
      "Nam: Chị hai, chị ngày càng trẻ ra, anh rể thật có phúc!",
      "Nữ: Thôi đi, bớt nịnh! Nói đi, lần này lại xin bao nhiêu?",
      "Hỏi: Qua hội thoại, chúng ta có thể biết điều gì?",
    ],
    vocabs: ["姐夫", "福气", "拍马屁"],
    vocabsPinyin: ["jiěfu", "fúqi", "pāi mǎpì"],
    vocabsMeaning: ["Anh rể", "Phúc, may mắn", "Nịnh bợ"],
    explanation: [
      {
        structure: "越来越 + tính từ: Ngày càng…",
        example: "她的汉语说得越来越流利了。",
        examplePinyin: "Tā de Hànyǔ shuō de yuè lái yuè liúlì le.",
        exampleMeaning: "Cô ấy nói tiếng Trung ngày càng lưu loát.",
      },
    ],
  },
  {
    id: "Q09",
    test: 1,
    level: 5,
    audio: "audio/hsk/tinhgiangtinhluyenhsk5/de1/1.09.MP3",
    prompt: "1.9",
    choices: [
      "婚姻生活需要容忍",
      "想吃就吃,别节省",
      "可以让你哥教训他",
      "家庭生活应有计划",
    ],
    choicePinyin: [
      "hūnyīn shēnghuó xūyào róngrěn",
      "xiǎng chī jiù chī, bié jiéshěng",
      "kěyǐ ràng nǐ gē jiàoxun tā",
      "jiātíng shēnghuó yīng yǒu jìhuà",
    ],
    choiceMeaning: [
      "Cuộc sống hôn nhân cần sự nhường nhịn",
      "Muốn ăn thì ăn, đừng tiết kiệm",
      "Có thể để anh trai con dạy cho anh ấy một bài học",
      "Cuộc sống gia đình nên có kế hoạch",
    ],
    answer: "婚姻生活需要容忍",
    transcript: [
      "女：爸，以后他要是敢欺负我，我哥说有他好看的！",
      "男：这以后过日子可不能针尖儿对麦芒儿的，让一步没什么大不了。",
      "问：男的是什么意思？",
    ],
    pinyin: [
      "Nǚ: Bà, yǐhòu tā yàoshi gǎn qīfu wǒ, wǒ gē shuō yǒu tā hǎokàn de!",
      "Nán: Zhè yǐhòu guò rìzi kě bù néng zhēnjiānr duì màimángr de, ràng yí bù méi shénme dàbuliǎo.",
      "Wèn: Nán de shì shénme yìsi?",
    ],
    vietnameseMeaning: [
      "Nữ: Bố, sau này anh ấy mà dám bắt nạt con thì anh trai con bảo sẽ cho anh ấy biết tay!",
      "Nam: Sau này sống với nhau đừng có ăn miếng trả miếng, nhường một bước cũng chẳng có gì ghê gớm.",
      "Hỏi: Người đàn ông có ý gì?",
    ],
    vocabs: ["欺负", "针尖儿对麦芒儿", "让一步"],
    vocabsPinyin: ["qīfu", "zhēnjiānr duì màimángr", "ràng yí bù"],
    vocabsMeaning: [
      "Bắt nạt",
      "Đối chọi gay gắt, không ai chịu nhường ai",
      "Nhường một bước",
    ],
    explanation: [
      {
        structure:
          "没什么大不了: Không có gì ghê gớm, không đáng làm to chuyện.",
        example: "让他先说也没什么大不了。",
        examplePinyin: "Ràng tā xiān shuō yě méi shénme dàbuliǎo.",
        exampleMeaning: "Để anh ấy nói trước cũng chẳng có gì ghê gớm.",
      },
    ],
  },
  {
    id: "Q10",
    test: 1,
    level: 5,
    audio: "audio/hsk/tinhgiangtinhluyenhsk5/de1/1.10.MP3",
    prompt: "1.10",
    choices: [
      "莉莉工作非常忙",
      "莉莉把钱烧掉了",
      "莉莉去买东西了",
      "莉莉在商店工作",
    ],
    choicePinyin: [
      "Lìli gōngzuò fēicháng máng",
      "Lìli bǎ qián shāodiào le",
      "Lìli qù mǎi dōngxi le",
      "Lìli zài shāngdiàn gōngzuò",
    ],
    choiceMeaning: [
      "Lệ Lệ rất bận công việc",
      "Lệ Lệ đã đốt tiền đi",
      "Lệ Lệ đã đi mua sắm",
      "Lệ Lệ làm việc trong cửa hàng",
    ],
    answer: "莉莉去买东西了",
    transcript: [
      "男：星期天莉莉也上班呀？真够辛苦的！",
      "女：哪儿呀！不是发了年终奖吗？让几个钱烧的，这一大早就给商店送钱去了，忙着呢！",
      "问：从对话中我们可以知道什么？",
    ],
    pinyin: [
      "Nán: Xīngqītiān Lìli yě shàngbān ya? Zhēn gòu xīnkǔ de!",
      "Nǚ: Nǎr ya! Bú shì fā le niánzhōngjiǎng ma? Ràng jǐ ge qián shāo de, zhè yí dà zǎo jiù gěi shāngdiàn sòng qián qù le, máng zhe ne!",
      "Wèn: Cóng duìhuà zhōng wǒmen kěyǐ zhīdào shénme?",
    ],
    vietnameseMeaning: [
      "Nam: Chủ nhật mà Lệ Lệ cũng đi làm à? Vất vả thật!",
      "Nữ: Đâu có! Chẳng phải vừa được thưởng cuối năm sao? Có tí tiền là nóng ruột tiêu, sáng sớm đã đi nộp tiền cho cửa hàng rồi, bận mua sắm lắm!",
      "Hỏi: Qua hội thoại, chúng ta có thể biết điều gì?",
    ],
    vocabs: ["年终奖", "让钱烧的", "一大早"],
    vocabsPinyin: ["niánzhōngjiǎng", "ràng qián shāo de", "yí dà zǎo"],
    vocabsMeaning: [
      "Tiền thưởng cuối năm",
      "Có tiền là nóng ruột muốn tiêu, nói với ý châm biếm",
      "Từ sáng sớm tinh mơ",
    ],
    explanation: [
      {
        structure:
          "不是…吗？: Chẳng phải… sao?; nhắc lại điều người nói cho là đã biết.",
        example: "不是说好明天一起去吗？",
        examplePinyin: "Bú shì shuō hǎo míngtiān yìqǐ qù ma?",
        exampleMeaning: "Chẳng phải đã hẹn ngày mai cùng đi rồi sao?",
      },
    ],
  },
  {
    id: "Q11",
    test: 1,
    level: 5,
    audio: "audio/hsk/tinhgiangtinhluyenhsk5/de1/1.11.MP3",
    prompt: "1.11",
    choices: ["咬牙坚持", "别参加了", "量力而行", "决不放弃"],
    choicePinyin: [
      "yǎo yá jiānchí",
      "bié cānjiā le",
      "liànglì-érxíng",
      "jué bù fàngqì",
    ],
    choiceMeaning: [
      "Cắn răng kiên trì",
      "Đừng tham gia nữa",
      "Làm theo sức mình",
      "Quyết không từ bỏ",
    ],
    answer: "量力而行",
    transcript: [
      "男：放心吧，我就是爬也得爬完全程，不能给您丢脸。",
      "女：实在不行也别硬挺着，没什么丢脸不丢脸的。",
      "问：女的是什么意思？",
    ],
    pinyin: [
      "Nán: Fàngxīn ba, wǒ jiù shì pá yě děi pá wán quánchéng, bù néng gěi nín diūliǎn.",
      "Nǚ: Shízài bù xíng yě bié yìng tǐng zhe, méi shénme diūliǎn bù diūliǎn de.",
      "Wèn: Nǚ de shì shénme yìsi?",
    ],
    vietnameseMeaning: [
      "Nam: Cô cứ yên tâm, dù phải bò cháu cũng bò hết quãng đường, không thể làm cô mất mặt được.",
      "Nữ: Nếu thật sự không nổi thì đừng gắng gượng, chẳng có chuyện mất mặt hay không đâu.",
      "Hỏi: Người phụ nữ có ý gì?",
    ],
    vocabs: ["全程", "丢脸", "量力而行"],
    vocabsPinyin: ["quánchéng", "diūliǎn", "liànglì-érxíng"],
    vocabsMeaning: [
      "Toàn bộ quãng đường, toàn hành trình",
      "Mất mặt",
      "Lượng sức mà làm",
    ],
    explanation: [
      {
        structure: "就是…也得…: Cho dù… cũng phải…; 就是 mang nghĩa nhượng bộ.",
        example: "就是再难，也得坚持下去。",
        examplePinyin: "Jiù shì zài nán, yě děi jiānchí xiàqu.",
        exampleMeaning: "Dù khó khăn đến đâu cũng phải kiên trì tiếp tục.",
      },
    ],
  },
  {
    id: "Q12",
    test: 1,
    level: 5,
    audio: "audio/hsk/tinhgiangtinhluyenhsk5/de1/1.12.MP3",
    prompt: "1.12",
    choices: [
      "谁都可以来管这事",
      "男的不该管这件事",
      "男的应该承担责任",
      "男的可以一走了之",
    ],
    choicePinyin: [
      "shéi dōu kěyǐ lái guǎn zhè shì",
      "nán de bù gāi guǎn zhè jiàn shì",
      "nán de yīnggāi chéngdān zérèn",
      "nán de kěyǐ yìzǒu-liǎozhī",
    ],
    choiceMeaning: [
      "Ai cũng có thể đến lo việc này",
      "Người đàn ông không nên lo việc này",
      "Người đàn ông nên chịu trách nhiệm",
      "Người đàn ông có thể bỏ đi cho xong",
    ],
    answer: "男的应该承担责任",
    transcript: [
      "男：这烂摊子，谁爱管谁管，我可不管了！",
      "女：你怎么能就这么一走了之呢？",
      "问：女的是什么意思？",
    ],
    pinyin: [
      "Nán: Zhè làntānzi, shéi ài guǎn shéi guǎn, wǒ kě bù guǎn le!",
      "Nǚ: Nǐ zěnme néng jiù zhème yìzǒu-liǎozhī ne?",
      "Wèn: Nǚ de shì shénme yìsi?",
    ],
    vietnameseMeaning: [
      "Nam: Cái mớ rắc rối này ai muốn lo thì lo, tôi không lo nữa!",
      "Nữ: Sao anh có thể cứ thế bỏ đi cho xong được?",
      "Hỏi: Người phụ nữ có ý gì?",
    ],
    vocabs: ["烂摊子", "一走了之", "承担责任"],
    vocabsPinyin: ["làntānzi", "yìzǒu-liǎozhī", "chéngdān zérèn"],
    vocabsMeaning: [
      "Mớ công việc hoặc tình trạng rối ren khó giải quyết",
      "Bỏ đi để phủi trách nhiệm",
      "Chịu trách nhiệm",
    ],
    explanation: [
      {
        structure:
          "怎么能…呢？: Sao có thể… được?; hỏi tu từ để phản đối hoặc trách móc.",
        example: "你怎么能把责任都推给别人呢？",
        examplePinyin: "Nǐ zěnme néng bǎ zérèn dōu tuī gěi biéren ne?",
        exampleMeaning:
          "Sao bạn có thể đẩy hết trách nhiệm cho người khác được?",
      },
    ],
  },
  {
    id: "Q13",
    test: 1,
    level: 5,
    audio: "audio/hsk/tinhgiangtinhluyenhsk5/de1/1.13.MP3",
    prompt: "1.13",
    choices: [
      "男的建议小文帮妈妈",
      "小文并不情愿做家务",
      "小文在跟妈妈开玩笑",
      "小文为受表扬做家务",
    ],
    choicePinyin: [
      "nán de jiànyì Xiǎowén bāng māma",
      "Xiǎowén bìng bù qíngyuàn zuò jiāwù",
      "Xiǎowén zài gēn māma kāi wánxiào",
      "Xiǎowén wèi shòu biǎoyáng zuò jiāwù",
    ],
    choiceMeaning: [
      "Người đàn ông đề nghị Tiểu Văn giúp mẹ",
      "Tiểu Văn không hề tự nguyện làm việc nhà",
      "Tiểu Văn đang đùa với mẹ",
      "Tiểu Văn làm việc nhà để được khen",
    ],
    answer: "小文并不情愿做家务",
    transcript: [
      "男：小文还能帮妈妈干家务呢！真不错。",
      "女：你看她那歪着鼻子扭着嘴的样儿，是真的愿意吗？",
      "问：从对话中我们可以知道什么？",
    ],
    pinyin: [
      "Nán: Xiǎowén hái néng bāng māma gàn jiāwù ne! Zhēn búcuò.",
      "Nǚ: Nǐ kàn tā nà wāi zhe bízi niǔ zhe zuǐ de yàngr, shì zhēn de yuànyì ma?",
      "Wèn: Cóng duìhuà zhōng wǒmen kěyǐ zhīdào shénme?",
    ],
    vietnameseMeaning: [
      "Nam: Tiểu Văn còn biết giúp mẹ làm việc nhà nữa! Tốt thật.",
      "Nữ: Anh nhìn vẻ mặt nhăn nhó, méo xệch của nó kìa, nó thật sự muốn làm sao?",
      "Hỏi: Qua hội thoại, chúng ta có thể biết điều gì?",
    ],
    vocabs: ["家务", "情愿", "歪着鼻子扭着嘴"],
    vocabsPinyin: ["jiāwù", "qíngyuàn", "wāi zhe bízi niǔ zhe zuǐ"],
    vocabsMeaning: [
      "Việc nhà",
      "Sẵn lòng, tự nguyện",
      "Mặt mày nhăn nhó, tỏ vẻ không vui",
    ],
    explanation: [
      {
        structure:
          "并不 + động từ/tính từ: Không hề…; phủ định một nhận định hoặc suy đoán.",
        example: "她虽然答应了，但并不情愿。",
        examplePinyin: "Tā suīrán dāying le, dàn bìng bù qíngyuàn.",
        exampleMeaning: "Tuy cô ấy đã đồng ý nhưng không hề tự nguyện.",
      },
    ],
  },
  {
    id: "Q14",
    test: 1,
    level: 5,
    audio: "audio/hsk/tinhgiangtinhluyenhsk5/de1/1.14.MP3",
    prompt: "1.14",
    choices: ["欠了别人的钱", "工作压力太大", "维系人际关系", "工作节奏太快"],
    choicePinyin: [
      "qiàn le biéren de qián",
      "gōngzuò yālì tài dà",
      "wéixì rénjì guānxi",
      "gōngzuò jiézòu tài kuài",
    ],
    choiceMeaning: [
      "Nợ tiền người khác",
      "Áp lực công việc quá lớn",
      "Duy trì các mối quan hệ xã hội",
      "Nhịp độ công việc quá nhanh",
    ],
    answer: "维系人际关系",
    transcript: [
      "女：每个月都要随份子，弄得日子紧巴巴的。",
      "男：是呀，这人情债什么时候是个头呀？真够累的！",
      "问：他们为什么觉得累？",
    ],
    pinyin: [
      "Nǚ: Měi ge yuè dōu yào suí fènzi, nòng de rìzi jǐnbābā de.",
      "Nán: Shì ya, zhè rénqíngzhài shénme shíhou shì ge tóu ya? Zhēn gòu lèi de!",
      "Wèn: Tāmen wèishénme juéde lèi?",
    ],
    vietnameseMeaning: [
      "Nữ: Tháng nào cũng phải góp tiền mừng, khiến cuộc sống cứ eo hẹp mãi.",
      "Nam: Đúng vậy, món nợ tình nghĩa này bao giờ mới hết đây? Mệt thật!",
      "Hỏi: Vì sao họ cảm thấy mệt mỏi?",
    ],
    vocabs: ["随份子", "紧巴巴", "人情债"],
    vocabsPinyin: ["suí fènzi", "jǐnbābā", "rénqíngzhài"],
    vocabsMeaning: [
      "Góp tiền mừng, tiền lễ trong các dịp hiếu hỉ",
      "Túng thiếu, eo hẹp",
      "Món nợ tình nghĩa, nghĩa vụ đáp lễ",
    ],
    explanation: [
      {
        structure:
          "弄得 + kết quả/trạng thái: Khiến cho…; thường nói kết quả không mong muốn.",
        example: "他总是迟到，弄得大家都不高兴。",
        examplePinyin: "Tā zǒng shì chídào, nòng de dàjiā dōu bù gāoxìng.",
        exampleMeaning: "Anh ấy cứ đến muộn, khiến mọi người đều không vui.",
      },
    ],
  },
  {
    id: "Q15",
    test: 1,
    level: 5,
    audio: "audio/hsk/tinhgiangtinhluyenhsk5/de1/1.15.MP3",
    prompt: "1.15",
    choices: ["她腰疼站不了", "你别站着说话", "说大话很容易", "腰疼就不要动"],
    choicePinyin: [
      "tā yāo téng zhàn bu liǎo",
      "nǐ bié zhàn zhe shuōhuà",
      "shuō dàhuà hěn róngyì",
      "yāo téng jiù bú yào dòng",
    ],
    choiceMeaning: [
      "Cô ấy đau lưng nên không đứng được",
      "Anh đừng đứng mà nói chuyện",
      "Nói suông, nói mạnh miệng thì rất dễ",
      "Đau lưng thì đừng cử động",
    ],
    answer: "说大话很容易",
    transcript: [
      "男：还没好呀，不就是炒几个菜吗？",
      "女：站着说话不腰疼！要不，你来试试？",
      "问：女的是什么意思？",
    ],
    pinyin: [
      "Nán: Hái méi hǎo ya, bù jiù shì chǎo jǐ ge cài ma?",
      "Nǚ: Zhàn zhe shuōhuà bù yāo téng! Yàobù, nǐ lái shìshi?",
      "Wèn: Nǚ de shì shénme yìsi?",
    ],
    vietnameseMeaning: [
      "Nam: Vẫn chưa xong à, chẳng phải chỉ xào vài món thôi sao?",
      "Nữ: Đứng ngoài nói thì dễ lắm! Hay là anh thử làm đi?",
      "Hỏi: Người phụ nữ có ý gì?",
    ],
    vocabs: ["炒菜", "站着说话不腰疼", "要不"],
    vocabsPinyin: ["chǎo cài", "zhàn zhe shuōhuà bù yāo téng", "yàobù"],
    vocabsMeaning: [
      "Xào món ăn, nấu món ăn",
      "Không trực tiếp làm nên nói thì dễ, không hiểu cái khó của người khác",
      "Hay là…; dùng để đề nghị",
    ],
    explanation: [
      {
        structure: "要不，…？: Hay là…?; đưa ra một đề xuất khác.",
        example: "要不，我们先休息一会儿？",
        examplePinyin: "Yàobù, wǒmen xiān xiūxi yíhuìr?",
        exampleMeaning: "Hay là chúng ta nghỉ một lát trước nhé?",
      },
    ],
  },
  {
    id: "Q16",
    test: 1,
    level: 5,
    audio: "audio/hsk/tinhgiangtinhluyenhsk5/de1/1.16.MP3",
    prompt: "1.16",
    choices: ["病得很严重", "跟人打架了", "很累不想动", "受伤还没好"],
    choicePinyin: [
      "bìng de hěn yánzhòng",
      "gēn rén dǎjià le",
      "hěn lèi bù xiǎng dòng",
      "shòushāng hái méi hǎo",
    ],
    choiceMeaning: [
      "Bị bệnh rất nặng",
      "Đã đánh nhau với người khác",
      "Rất mệt, không muốn cử động",
      "Bị thương vẫn chưa khỏi",
    ],
    answer: "很累不想动",
    transcript: [
      "女：你怎么不去接彤彤呀？",
      "男：我浑身跟散了架似的，歇歇再去不行呀？",
      "问：男的怎么了？",
    ],
    pinyin: [
      "Nǚ: Nǐ zěnme bú qù jiē Tóngtong ya?",
      "Nán: Wǒ húnshēn gēn sǎn le jià shìde, xiēxie zài qù bù xíng ya?",
      "Wèn: Nán de zěnme le?",
    ],
    vietnameseMeaning: [
      "Nữ: Sao anh không đi đón Đồng Đồng?",
      "Nam: Cả người anh như rã rời ra, nghỉ một chút rồi đi không được sao?",
      "Hỏi: Người đàn ông bị làm sao?",
    ],
    vocabs: ["浑身", "散架", "歇"],
    vocabsPinyin: ["húnshēn", "sǎnjià", "xiē"],
    vocabsMeaning: [
      "Toàn thân, cả người",
      "Rã rời; rời ra từng mảnh",
      "Nghỉ ngơi",
    ],
    explanation: [
      {
        structure: "跟…似的: Giống như…; dùng để so sánh hoặc nói quá.",
        example: "他累得跟散了架似的。",
        examplePinyin: "Tā lèi de gēn sǎn le jià shìde.",
        exampleMeaning: "Anh ấy mệt đến rã rời cả người.",
      },
    ],
  },
  {
    id: "Q17",
    test: 1,
    level: 5,
    audio: "audio/hsk/tinhgiangtinhluyenhsk5/de1/1.17.MP3",
    prompt: "1.17",
    choices: [
      "酒肉朋友是靠不住的",
      "朋友间难免会有应酬",
      "尽量不要去麻烦朋友",
      "有事时朋友出手相助",
    ],
    choicePinyin: [
      "jiǔròu péngyou shì kào bu zhù de",
      "péngyou jiān nánmiǎn huì yǒu yìngchou",
      "jǐnliàng bú yào qù máfan péngyou",
      "yǒu shì shí péngyou chūshǒu xiāngzhù",
    ],
    choiceMeaning: [
      "Bạn bè rượu thịt thì không đáng tin cậy",
      "Giữa bạn bè khó tránh khỏi những cuộc giao tế",
      "Cố gắng đừng làm phiền bạn bè",
      "Khi có chuyện, bạn bè ra tay giúp đỡ",
    ],
    answer: "酒肉朋友是靠不住的",
    transcript: [
      "男：我朋友多，每晚应酬是难免的。",
      "女：就你那些吃吃喝喝的朋友，我们有事的时候看见谁了？",
      "问：女的是什么意思？",
    ],
    pinyin: [
      "Nán: Wǒ péngyou duō, měi wǎn yìngchou shì nánmiǎn de.",
      "Nǚ: Jiù nǐ nàxiē chīchī-hēhē de péngyou, wǒmen yǒu shì de shíhou kànjiàn shéi le?",
      "Wèn: Nǚ de shì shénme yìsi?",
    ],
    vietnameseMeaning: [
      "Nam: Anh có nhiều bạn, tối nào cũng giao tế là chuyện khó tránh.",
      "Nữ: Đám bạn chỉ biết ăn uống của anh ấy à, lúc nhà mình có chuyện thì thấy ai đâu?",
      "Hỏi: Người phụ nữ có ý gì?",
    ],
    vocabs: ["应酬", "难免", "酒肉朋友"],
    vocabsPinyin: ["yìngchou", "nánmiǎn", "jiǔròu péngyou"],
    vocabsMeaning: [
      "Giao tế, tiếp đãi trong các mối quan hệ",
      "Khó tránh khỏi",
      "Bạn bè chỉ tụ tập ăn uống, không giúp nhau lúc khó khăn",
    ],
    explanation: [
      {
        structure:
          "Động từ + 不住: Không thể giữ/duy trì; 靠不住 nghĩa là không đáng tin cậy.",
        example: "关键时候，他还是靠得住的。",
        examplePinyin: "Guānjiàn shíhou, tā háishi kào de zhù de.",
        exampleMeaning:
          "Vào lúc quan trọng, anh ấy vẫn là người có thể tin cậy.",
      },
    ],
  },
  {
    id: "Q18",
    test: 1,
    level: 5,
    audio: "audio/hsk/tinhgiangtinhluyenhsk5/de1/1.18.MP3",
    prompt: "1.18",
    choices: [
      "认为男的自己做得也不好",
      "觉得瓜子皮并不污染环境",
      "认为男的是跟自己开玩笑",
      "只有男的有资格批评别人",
    ],
    choicePinyin: [
      "rènwéi nán de zìjǐ zuò de yě bù hǎo",
      "juéde guāzǐpí bìng bù wūrǎn huánjìng",
      "rènwéi nán de shì gēn zìjǐ kāi wánxiào",
      "zhǐ yǒu nán de yǒu zīgé pīpíng biéren",
    ],
    choiceMeaning: [
      "Cho rằng bản thân người đàn ông cũng làm chưa tốt",
      "Cho rằng vỏ hạt dưa không gây ô nhiễm môi trường",
      "Cho rằng người đàn ông đang đùa với mình",
      "Chỉ người đàn ông mới có tư cách phê bình người khác",
    ],
    answer: "认为男的自己做得也不好",
    transcript: [
      "男：你怎么往地上扔呀？那不是垃圾桶吗？",
      "女：你不是也往地上吐瓜子皮吗？你就不要五十步笑百步了。",
      "问：女的是什么意思？",
    ],
    pinyin: [
      "Nán: Nǐ zěnme wǎng dì shàng rēng ya? Nà bú shì lājītǒng ma?",
      "Nǚ: Nǐ bú shì yě wǎng dì shàng tǔ guāzǐpí ma? Nǐ jiù bú yào wǔshí bù xiào bǎi bù le.",
      "Wèn: Nǚ de shì shénme yìsi?",
    ],
    vietnameseMeaning: [
      "Nam: Sao cô lại vứt xuống đất? Kia chẳng phải thùng rác sao?",
      "Nữ: Chẳng phải anh cũng nhổ vỏ hạt dưa xuống đất à? Anh đừng có năm mươi bước cười một trăm bước nữa.",
      "Hỏi: Người phụ nữ có ý gì?",
    ],
    vocabs: ["垃圾桶", "瓜子皮", "五十步笑百步"],
    vocabsPinyin: ["lājītǒng", "guāzǐpí", "wǔshí bù xiào bǎi bù"],
    vocabsMeaning: [
      "Thùng rác",
      "Vỏ hạt dưa",
      "Bản thân cũng có lỗi tương tự nhưng lại chê người khác",
    ],
    explanation: [
      {
        structure:
          "不是也…吗？: Chẳng phải cũng… sao?; nhắc đối phương về hành vi tương tự.",
        example: "你不是也犯过同样的错误吗？",
        examplePinyin: "Nǐ bú shì yě fàn guo tóngyàng de cuòwù ma?",
        exampleMeaning: "Chẳng phải bạn cũng từng mắc lỗi tương tự sao?",
      },
    ],
  },
  {
    id: "Q19",
    test: 1,
    level: 5,
    audio: "audio/hsk/tinhgiangtinhluyenhsk5/de1/1.19.MP3",
    prompt: "1.19",
    choices: [
      "李阿姨在场,没有机会交谈",
      "小伙子性格内向,不善表达",
      "李阿姨根本不给说话的机会",
      "小伙子一直坐着玩儿闷葫芦",
    ],
    choicePinyin: [
      "Lǐ āyí zàichǎng, méiyǒu jīhuì jiāotán",
      "xiǎohuǒzi xìnggé nèixiàng, bú shàn biǎodá",
      "Lǐ āyí gēnběn bù gěi shuōhuà de jīhuì",
      "xiǎohuǒzi yìzhí zuò zhe wánr mènhúlu",
    ],
    choiceMeaning: [
      "Dì Lý có mặt nên không có cơ hội trò chuyện",
      "Chàng trai hướng nội, không giỏi bày tỏ",
      "Dì Lý hoàn toàn không cho cơ hội nói chuyện",
      "Chàng trai cứ ngồi chơi với quả bầu kín",
    ],
    answer: "小伙子性格内向,不善表达",
    transcript: [
      "男：跟你李阿姨介绍的小伙子见面了吗？谈得怎么样？",
      "女：还说呢！跟个闷葫芦似的，我们就那么一直干坐着，就听李阿姨打圆场了。",
      "问：从对话中我们可以知道什么？",
    ],
    pinyin: [
      "Nán: Gēn nǐ Lǐ āyí jièshào de xiǎohuǒzi jiànmiàn le ma? Tán de zěnmeyàng?",
      "Nǚ: Hái shuō ne! Gēn ge mènhúlu shìde, wǒmen jiù nàme yìzhí gān zuò zhe, jiù tīng Lǐ āyí dǎ yuánchǎng le.",
      "Wèn: Cóng duìhuà zhōng wǒmen kěyǐ zhīdào shénme?",
    ],
    vietnameseMeaning: [
      "Nam: Con đã gặp chàng trai dì Lý giới thiệu chưa? Nói chuyện thế nào?",
      "Nữ: Bố còn nhắc nữa! Anh ta im như thóc, hai người cứ ngồi không thế, chỉ nghe dì Lý nói đỡ cho khỏi ngượng.",
      "Hỏi: Qua hội thoại, chúng ta có thể biết điều gì?",
    ],
    vocabs: ["小伙子", "闷葫芦", "打圆场"],
    vocabsPinyin: ["xiǎohuǒzi", "mènhúlu", "dǎ yuánchǎng"],
    vocabsMeaning: [
      "Chàng trai, thanh niên",
      "Người ít nói, không bộc lộ suy nghĩ",
      "Nói đỡ, hòa giải hoặc làm dịu tình huống khó xử",
    ],
    explanation: [
      {
        structure:
          "干 + động từ: Chỉ làm một việc một cách vô ích/đơn điệu; 干坐着 là ngồi không.",
        example: "别干等着，先做点儿别的事吧。",
        examplePinyin: "Bié gān děng zhe, xiān zuò diǎnr bié de shì ba.",
        exampleMeaning:
          "Đừng chỉ ngồi chờ không, trước hết làm việc gì khác đi.",
      },
    ],
  },
  {
    id: "Q20",
    test: 1,
    level: 5,
    audio: "audio/hsk/tinhgiangtinhluyenhsk5/de1/1.20.MP3",
    prompt: "1.20",
    choices: ["通过媒体宣传", "实行收费制度", "增强环保意识", "禁止垃圾排放"],
    choicePinyin: [
      "tōngguò méitǐ xuānchuán",
      "shíxíng shōufèi zhìdù",
      "zēngqiáng huánbǎo yìshi",
      "jìnzhǐ lājī páifàng",
    ],
    choiceMeaning: [
      "Thông qua tuyên truyền trên truyền thông",
      "Thực hiện chế độ thu phí",
      "Nâng cao ý thức bảo vệ môi trường",
      "Cấm thải rác",
    ],
    answer: "实行收费制度",
    transcript: [
      "女：你说到底怎么做才能彻底减少生活垃圾呢？",
      "男：我觉得除了媒体宣传，提高人们的环保意识，在小区内建立固定垃圾排放点，禁止人们随便倾倒以外，要想从根本上解决就得收费，根据用户的垃圾排放量进行阶梯式收费。",
      "问：男的觉得怎么做才能减少生活垃圾？",
    ],
    pinyin: [
      "Nǚ: Nǐ shuō dàodǐ zěnme zuò cái néng chèdǐ jiǎnshǎo shēnghuó lājī ne?",
      "Nán: Wǒ juéde chúle méitǐ xuānchuán, tígāo rénmen de huánbǎo yìshi, zài xiǎoqū nèi jiànlì gùdìng lājī páifàng diǎn, jìnzhǐ rénmen suíbiàn qīngdào yǐwài, yào xiǎng cóng gēnběn shàng jiějué jiù děi shōufèi, gēnjù yònghù de lājī páifàngliàng jìnxíng jiētīshì shōufèi.",
      "Wèn: Nán de juéde zěnme zuò cái néng jiǎnshǎo shēnghuó lājī?",
    ],
    vietnameseMeaning: [
      "Nữ: Anh nghĩ rốt cuộc phải làm thế nào mới giảm triệt để được rác thải sinh hoạt?",
      "Nam: Tôi nghĩ ngoài tuyên truyền, nâng cao ý thức bảo vệ môi trường, lập điểm đổ rác cố định trong khu dân cư và cấm đổ bừa bãi, muốn giải quyết tận gốc thì phải thu phí, tính theo bậc dựa trên lượng rác mỗi hộ thải ra.",
      "Hỏi: Người đàn ông cho rằng phải làm thế nào để giảm rác thải sinh hoạt?",
    ],
    vocabs: ["环保意识", "倾倒", "阶梯式收费"],
    vocabsPinyin: ["huánbǎo yìshi", "qīngdào", "jiētīshì shōufèi"],
    vocabsMeaning: [
      "Ý thức bảo vệ môi trường",
      "Đổ, trút ra (rác hoặc chất lỏng)",
      "Thu phí theo bậc, mức sử dụng càng cao phí càng tăng",
    ],
    explanation: [
      {
        structure:
          "除了…以外，还…: Ngoài… ra còn…; phần bổ sung cũng có thể dùng một mệnh đề khác.",
        example: "除了宣传以外，还要采取实际措施。",
        examplePinyin: "Chúle xuānchuán yǐwài, hái yào cǎiqǔ shíjì cuòshī.",
        exampleMeaning:
          "Ngoài tuyên truyền còn phải thực hiện các biện pháp thực tế.",
      },
    ],
  },
];
