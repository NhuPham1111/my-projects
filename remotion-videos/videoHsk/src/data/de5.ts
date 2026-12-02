import type { HskQuestion } from "../types/hsk.types";

export const hskQuestions: readonly HskQuestion[] = [
  {
    id: "Q01",
    test: 5,
    level: 5,
    audio: "audio/hsk/tinhgiangtinhluyenhsk5/de5/1.01.MP3",
    prompt: "1.1",
    choicePinyin: [
      "wǎnyán xièjué",
      "xīnrán jiēshòu",
      "yóuyù bù jué",
      "duànrán jùjué",
    ],
    choices: ["婉言谢绝", "欣然接受", "犹豫不决", "断然拒绝"],
    choiceMeaning: [
      "Khéo léo từ chối",
      "Vui vẻ chấp nhận",
      "Do dự chưa quyết",
      "Dứt khoát từ chối",
    ],
    answer: "婉言谢绝",
    transcript: [
      "男:愿意今天与我共进晚餐吗?",
      "女:谢谢你的邀请,不过今晚我有其他事情。",
      "问:对于男的的邀请,女的是什么态度?",
    ],
    pinyin: [
      "Nán: Yuànyì jīntiān yǔ wǒ gòngjìn wǎncān ma?",
      "Nǚ: Xièxie nǐ de yāoqǐng, búguò jīnwǎn wǒ yǒu qítā shìqing.",
      "Wèn: Duìyú nán de de yāoqǐng, nǚ de shì shénme tàidù?",
    ],
    vietnameseMeaning: [
      "Nam: Hôm nay cô có muốn dùng bữa tối cùng tôi không?",
      "Nữ: Cảm ơn anh đã mời, nhưng tối nay tôi có việc khác.",
      "Hỏi: Người phụ nữ có thái độ gì trước lời mời của người đàn ông?",
    ],
    vocabs: ["共进晚餐", "婉言谢绝"],
    vocabsPinyin: ["gòngjìn wǎncān", "wǎnyán xièjué"],
    vocabsMeaning: ["Cùng dùng bữa tối", "Từ chối bằng lời lẽ nhã nhặn"],
    explanation: [
      {
        structure:
          "谢谢……，不过…… · Cảm ơn trước rồi nêu lý do để từ chối lịch sự.",
        example: "谢谢你的好意，不过今天我已经有安排了。",
        examplePinyin:
          "Xièxie nǐ de hǎoyì, búguò jīntiān wǒ yǐjīng yǒu ānpái le.",
        exampleMeaning:
          "Cảm ơn ý tốt của bạn, nhưng hôm nay tôi đã có kế hoạch rồi.",
      },
    ],
  },
  {
    id: "Q02",
    test: 5,
    level: 5,
    audio: "audio/hsk/tinhgiangtinhluyenhsk5/de5/1.02.MP3",
    prompt: "1.2",
    choicePinyin: ["chéngrèn", "yóuyù", "fǒurèn", "mòrèn"],
    choices: ["承认", "犹豫", "否认", "默认"],
    choiceMeaning: ["Thừa nhận", "Do dự", "Phủ nhận", "Ngầm thừa nhận"],
    answer: "否认",
    transcript: [
      "女:听说你跟咱公司的丹丹在谈恋爱?",
      "男:别听风就是雨,哪有的事儿?",
      "问:男的是什么态度?",
    ],
    pinyin: [
      "Nǚ: Tīngshuō nǐ gēn zán gōngsī de Dāndān zài tán liàn’ài?",
      "Nán: Bié tīng fēng jiù shì yǔ, nǎ yǒu de shìr?",
      "Wèn: Nán de shì shénme tàidù?",
    ],
    vietnameseMeaning: [
      "Nữ: Nghe nói anh đang hẹn hò với Đan Đan ở công ty mình à?",
      "Nam: Đừng nghe đồn rồi tin ngay, làm gì có chuyện đó?",
      "Hỏi: Người đàn ông có thái độ gì?",
    ],
    vocabs: ["谈恋爱", "听风就是雨"],
    vocabsPinyin: ["tán liàn’ài", "tīng fēng jiù shì yǔ"],
    vocabsMeaning: ["Hẹn hò", "Nghe phong thanh là tin ngay"],
    explanation: [
      {
        structure: "听风就是雨 · Tin ngay lời đồn khi chưa kiểm chứng.",
        example: "别听风就是雨，先问问当事人。",
        examplePinyin: "Bié tīng fēng jiù shì yǔ, xiān wènwen dāngshìrén.",
        exampleMeaning:
          "Đừng nghe đồn là tin ngay, hãy hỏi người trong cuộc trước.",
      },
    ],
  },
  {
    id: "Q03",
    test: 5,
    level: 5,
    audio: "audio/hsk/tinhgiangtinhluyenhsk5/de5/1.03.MP3",
    prompt: "1.3",
    choicePinyin: ["shēngqì le", "shēngbìng le", "chū shìgù", "kāi wánxiào"],
    choices: ["生气了", "生病了", "出事故", "开玩笑"],
    choiceMeaning: ["Nổi giận", "Bị ốm", "Gặp tai nạn", "Nói đùa"],
    answer: "生气了",
    transcript: [
      "男:李钢这是怎么了?刚才不是还好好儿的吗?",
      "女:我就是跟他开了个玩笑,没想到他真急眼了。",
      "问:李钢怎么了?",
    ],
    pinyin: [
      "Nán: Lǐ Gāng zhè shì zěnme le? Gāngcái bú shì hái hǎohāor de ma?",
      "Nǚ: Wǒ jiùshì gēn tā kāi le ge wánxiào, méi xiǎngdào tā zhēn jíyǎn le.",
      "Wèn: Lǐ Gāng zěnme le?",
    ],
    vietnameseMeaning: [
      "Nam: Lý Cương sao thế? Vừa nãy chẳng phải vẫn bình thường à?",
      "Nữ: Tôi chỉ nói đùa với anh ấy, không ngờ anh ấy nổi nóng thật.",
      "Hỏi: Lý Cương bị sao?",
    ],
    vocabs: ["开玩笑", "急眼"],
    vocabsPinyin: ["kāi wánxiào", "jíyǎn"],
    vocabsMeaning: ["Nói đùa", "Nổi nóng"],
    explanation: [
      {
        structure:
          "就是……，没想到…… · Việc ban đầu có vẻ đơn giản nhưng kết quả lại bất ngờ.",
        example: "我就是提了个建议，没想到大家都同意了。",
        examplePinyin:
          "Wǒ jiùshì tí le ge jiànyì, méi xiǎngdào dàjiā dōu tóngyì le.",
        exampleMeaning:
          "Tôi chỉ nêu một đề xuất, không ngờ mọi người đều đồng ý.",
      },
    ],
  },
  {
    id: "Q04",
    test: 5,
    level: 5,
    audio: "audio/hsk/tinhgiangtinhluyenhsk5/de5/1.04.MP3",
    prompt: "1.4",
    choicePinyin: [
      "huánbǎo rénshì",
      "wéizhāng sījī",
      "jiàxiào lǎoshī",
      "xiāofáng duìyuán",
    ],
    choices: ["环保人士", "违章司机", "驾校老师", "消防队员"],
    choiceMeaning: [
      "Người hoạt động vì môi trường",
      "Tài xế vi phạm luật",
      "Giáo viên dạy lái xe",
      "Lính cứu hỏa",
    ],
    answer: "违章司机",
    transcript: [
      "女:老张师傅,今天怎么骑车了?够环保的!",
      "男:唉,本子给扣了。我这正上火呢,你还说风凉话!",
      "问:老张可能是什么人?",
    ],
    pinyin: [
      "Nǚ: Lǎo Zhāng shīfu, jīntiān zěnme qí chē le? Gòu huánbǎo de!",
      "Nán: Āi, běnzi gěi kòu le. Wǒ zhè zhèng shànghuǒ ne, nǐ hái shuō fēngliánghuà!",
      "Wèn: Lǎo Zhāng kěnéng shì shénme rén?",
    ],
    vietnameseMeaning: [
      "Nữ: Chú Trương, sao hôm nay lại đi xe đạp thế? Thân thiện với môi trường ghê!",
      "Nam: Haiz, bằng lái bị giữ rồi. Tôi đang bực mà cô còn nói mỉa!",
      "Hỏi: Chú Trương có thể là ai?",
    ],
    vocabs: ["扣", "说风凉话"],
    vocabsPinyin: ["kòu", "shuō fēngliánghuà"],
    vocabsMeaning: ["Tạm giữ", "Nói mỉa khi người khác gặp khó khăn"],
    explanation: [
      {
        structure:
          "Danh từ + 给 + động từ + 了 · Cách nói bị động trong khẩu ngữ, như 本子给扣了.",
        example: "他的车给拖走了。",
        examplePinyin: "Tā de chē gěi tuō zǒu le.",
        exampleMeaning: "Xe của anh ấy bị kéo đi rồi.",
      },
    ],
  },
  {
    id: "Q05",
    test: 5,
    level: 5,
    audio: "audio/hsk/tinhgiangtinhluyenhsk5/de5/1.05.MP3",
    prompt: "1.5",
    choicePinyin: ["xìnrèn", "xīnshǎng", "huáiyí", "mányuàn"],
    choices: ["信任", "欣赏", "怀疑", "埋怨"],
    choiceMeaning: ["Tin tưởng", "Đánh giá cao", "Nghi ngờ", "Oán trách"],
    answer: "怀疑",
    transcript: [
      "男:您就把心放到肚子里吧,我是谁呀!",
      "女:每次我都想把心放到肚子里,可每次都是提着这个心。",
      "问:女的对男的是什么态度?",
    ],
    pinyin: [
      "Nán: Nín jiù bǎ xīn fàng dào dùzi lǐ ba, wǒ shì shéi ya!",
      "Nǚ: Měi cì wǒ dōu xiǎng bǎ xīn fàng dào dùzi lǐ, kě měi cì dōu shì tízhe zhège xīn.",
      "Wèn: Nǚ de duì nán de shì shénme tàidù?",
    ],
    vietnameseMeaning: [
      "Nam: Bác cứ yên tâm đi, cháu là ai chứ!",
      "Nữ: Lần nào tôi cũng muốn yên tâm, nhưng lần nào cũng thấp thỏm lo.",
      "Hỏi: Người phụ nữ có thái độ gì với người đàn ông?",
    ],
    vocabs: ["把心放到肚子里", "提着心"],
    vocabsPinyin: ["bǎ xīn fàng dào dùzi lǐ", "tízhe xīn"],
    vocabsMeaning: ["Hoàn toàn yên tâm", "Thấp thỏm lo lắng"],
    explanation: [
      {
        structure:
          "把心放到肚子里 · Cách nói hình tượng để bảo ai đó cứ yên tâm.",
        example: "手续都办好了，你就把心放到肚子里吧。",
        examplePinyin:
          "Shǒuxù dōu bàn hǎo le, nǐ jiù bǎ xīn fàng dào dùzi lǐ ba.",
        exampleMeaning: "Thủ tục đã xong hết rồi, bạn cứ yên tâm đi.",
      },
    ],
  },
  {
    id: "Q06",
    test: 5,
    level: 5,
    audio: "audio/hsk/tinhgiangtinhluyenhsk5/de5/1.06.MP3",
    prompt: "1.6",
    choicePinyin: [
      "liàng lì ér xíng",
      "quánlì xiāngzhù",
      "bié guǎn xiánshì",
      "zuìhǎo huíbì",
    ],
    choices: ["量力而行", "全力相助", "别管闲事", "最好回避"],
    choiceMeaning: [
      "Làm trong khả năng",
      "Dốc sức giúp đỡ",
      "Đừng xen vào chuyện người khác",
      "Tốt nhất nên tránh",
    ],
    answer: "量力而行",
    transcript: [
      "男:邻居王阿姨想让我帮她打那场房产官司。",
      "女:你呢,能帮就帮,不能帮就跟人家说清楚。",
      "问:女的让男的怎么做?",
    ],
    pinyin: [
      "Nán: Línjū Wáng āyí xiǎng ràng wǒ bāng tā dǎ nà chǎng fángchǎn guānsi.",
      "Nǚ: Nǐ ne, néng bāng jiù bāng, bùnéng bāng jiù gēn rénjia shuō qīngchu.",
      "Wèn: Nǚ de ràng nán de zěnme zuò?",
    ],
    vietnameseMeaning: [
      "Nam: Dì Vương hàng xóm muốn tôi giúp dì trong vụ kiện nhà đất đó.",
      "Nữ: Anh giúp được thì giúp, nếu không thì nói rõ với người ta.",
      "Hỏi: Người phụ nữ khuyên người đàn ông làm gì?",
    ],
    vocabs: ["打官司", "量力而行"],
    vocabsPinyin: ["dǎ guānsi", "liàng lì ér xíng"],
    vocabsMeaning: ["Kiện tụng", "Làm tùy theo khả năng"],
    explanation: [
      {
        structure:
          "能……就……，不能……就…… · Đưa ra hai cách xử lý tùy theo khả năng.",
        example: "能当天完成就当天完成，不能完成就提前说明。",
        examplePinyin:
          "Néng dāngtiān wánchéng jiù dāngtiān wánchéng, bùnéng wánchéng jiù tíqián shuōmíng.",
        exampleMeaning:
          "Nếu làm xong trong ngày được thì làm, nếu không thì báo trước.",
      },
    ],
  },
  {
    id: "Q07",
    test: 5,
    level: 5,
    audio: "audio/hsk/tinhgiangtinhluyenhsk5/de5/1.07.MP3",
    prompt: "1.7",
    choicePinyin: [
      "nán de hěn tiāoshí",
      "cài bù hé kǒuwèi",
      "cài yǐ biànwèi le",
      "nán de shēngbìng le",
    ],
    choices: ["男的很挑食", "菜不合口味", "菜已变味了", "男的生病了"],
    choiceMeaning: [
      "Người đàn ông rất kén ăn",
      "Món rau không hợp khẩu vị",
      "Món rau đã biến mùi",
      "Người đàn ông bị ốm",
    ],
    answer: "男的很挑食",
    transcript: [
      "女:怎么光吃肉?也得吃点儿菜呀!",
      "男:菜不好吃,有股怪味!",
      "问:从对话中我们可以知道什么?",
    ],
    pinyin: [
      "Nǚ: Zěnme guāng chī ròu? Yě děi chī diǎnr cài ya!",
      "Nán: Cài bù hǎochī, yǒu gǔ guàiwèi!",
      "Wèn: Cóng duìhuà zhōng wǒmen kěyǐ zhīdào shénme?",
    ],
    vietnameseMeaning: [
      "Nữ: Sao chỉ ăn thịt thế? Cũng phải ăn chút rau chứ!",
      "Nam: Rau không ngon, có mùi lạ!",
      "Hỏi: Qua đoạn hội thoại, ta biết được điều gì?",
    ],
    vocabs: ["光", "挑食"],
    vocabsPinyin: ["guāng", "tiāoshí"],
    vocabsMeaning: ["Chỉ, mỗi", "Kén ăn"],
    explanation: [
      {
        structure:
          "光……也不行，还得…… · Nhấn mạnh rằng chỉ làm một việc thì chưa đủ.",
        example: "光背单词也不行，还得多练口语。",
        examplePinyin: "Guāng bèi dāncí yě bù xíng, hái děi duō liàn kǒuyǔ.",
        exampleMeaning:
          "Chỉ học thuộc từ vựng thôi chưa đủ, còn phải luyện nói nhiều.",
      },
    ],
  },
  {
    id: "Q08",
    test: 5,
    level: 5,
    audio: "audio/hsk/tinhgiangtinhluyenhsk5/de5/1.08.MP3",
    prompt: "1.8",
    choicePinyin: [
      "māma cuīcù érzi xuéxí",
      "māma xúnwèn kǎoshì qíngkuàng",
      "fùmǔ fēicháng nì’ài érzi",
      "bàba céngjīng wēixié érzi",
    ],
    choices: [
      "妈妈催促儿子学习",
      "妈妈询问考试情况",
      "父母非常溺爱儿子",
      "爸爸曾经威胁儿子",
    ],
    choiceMeaning: [
      "Mẹ giục con trai học",
      "Mẹ hỏi về tình hình thi cử",
      "Cha mẹ rất nuông chiều con trai",
      "Bố từng đe dọa con trai",
    ],
    answer: "爸爸曾经威胁儿子",
    transcript: [
      "男:妈,我明天又要考了。我爸说,考不好有我好看的!",
      "女:儿子,甭听你爸瞎嚷嚷。有妈在,他敢动你一根指头试试!",
      "问:从对话中我们可以知道什么?",
    ],
    pinyin: [
      "Nán: Mā, wǒ míngtiān yòu yào kǎo le. Wǒ bà shuō, kǎo bù hǎo yǒu wǒ hǎokàn de!",
      "Nǚ: Érzi, béng tīng nǐ bà xiā rāngrang. Yǒu mā zài, tā gǎn dòng nǐ yì gēn zhǐtou shìshi!",
      "Wèn: Cóng duìhuà zhōng wǒmen kěyǐ zhīdào shénme?",
    ],
    vietnameseMeaning: [
      "Nam: Mẹ ơi, mai con lại phải thi. Bố nói nếu thi không tốt thì con sẽ biết tay!",
      "Nữ: Con trai, đừng nghe bố con dọa linh tinh. Có mẹ đây, bố con dám động vào con thử xem!",
      "Hỏi: Qua đoạn hội thoại, ta biết được điều gì?",
    ],
    vocabs: ["甭", "有……好看的"],
    vocabsPinyin: ["béng", "yǒu…hǎokàn de"],
    vocabsMeaning: ["Không cần, đừng", "Sẽ biết tay, lời cảnh cáo"],
    explanation: [
      {
        structure:
          "再……，就有你好看的！ · Lời cảnh cáo mạnh, hàm ý sẽ có hậu quả.",
        example: "你再乱动我的东西，就有你好看的！",
        examplePinyin: "Nǐ zài luàn dòng wǒ de dōngxi, jiù yǒu nǐ hǎokàn de!",
        exampleMeaning:
          "Nếu còn động linh tinh vào đồ của tôi thì cứ liệu đấy!",
      },
    ],
  },
  {
    id: "Q09",
    test: 5,
    level: 5,
    audio: "audio/hsk/tinhgiangtinhluyenhsk5/de5/1.09.MP3",
    prompt: "1.9",
    choicePinyin: [
      "bù xiǎng bèi rén qīngshì",
      "bú yuàn shòu rén guǎnjiào",
      "bù xiǎng bèi rén zhùshì",
      "bú yuàn yǔ rén tóngzhù",
    ],
    choices: ["不想被人轻视", "不愿受人管教", "不想被人注视", "不愿与人同住"],
    choiceMeaning: [
      "Không muốn bị coi thường",
      "Không muốn bị quản thúc",
      "Không muốn bị dòm ngó",
      "Không muốn ở chung với người khác",
    ],
    answer: "不想被人轻视",
    transcript: [
      "男:怎么好好儿地就搬出来了呢?",
      "女:人家整天用白眼看你,你受得了呀?",
      "问:从对话中可以知道,女的为什么搬出来?",
    ],
    pinyin: [
      "Nán: Zěnme hǎohāor de jiù bān chūlái le ne?",
      "Nǚ: Rénjia zhěngtiān yòng báiyǎn kàn nǐ, nǐ shòu de liǎo ya?",
      "Wèn: Cóng duìhuà zhōng kěyǐ zhīdào, nǚ de wèishénme bān chūlái?",
    ],
    vietnameseMeaning: [
      "Nam: Đang ở yên lành, sao cô lại dọn ra thế?",
      "Nữ: Người ta suốt ngày nhìn mình bằng ánh mắt khinh thường, anh chịu nổi không?",
      "Hỏi: Vì sao người phụ nữ dọn ra ngoài?",
    ],
    vocabs: ["白眼", "受得了"],
    vocabsPinyin: ["báiyǎn", "shòu de liǎo"],
    vocabsMeaning: ["Ánh mắt khinh thường", "Chịu đựng nổi"],
    explanation: [
      {
        structure:
          "受得了／受不了 · Bổ ngữ khả năng nói về việc chịu đựng nổi hay không.",
        example: "这里太吵了，我实在受不了。",
        examplePinyin: "Zhèlǐ tài chǎo le, wǒ shízài shòu bu liǎo.",
        exampleMeaning: "Ở đây ồn quá, tôi thật sự không chịu nổi.",
      },
    ],
  },
  {
    id: "Q10",
    test: 5,
    level: 5,
    audio: "audio/hsk/tinhgiangtinhluyenhsk5/de5/1.10.MP3",
    prompt: "1.10",
    choicePinyin: [
      "tiāntiān máng de méi kòngr xǐ liǎn",
      "kuài qù xǐdiào liǎn shang de huīchén",
      "bú yuàn zài zuò diūliǎn de shì",
      "xǐ wán liǎn jiù qù zhǎo zhànyǒu",
    ],
    choices: [
      "天天忙得没空儿洗脸",
      "快去洗掉脸上的灰尘",
      "不愿再做丢脸的事",
      "洗完脸就去找战友",
    ],
    choiceMeaning: [
      "Ngày nào cũng bận đến mức không rảnh rửa mặt",
      "Mau rửa sạch bụi trên mặt",
      "Không muốn lại làm chuyện mất mặt",
      "Rửa mặt xong thì đi tìm đồng đội",
    ],
    answer: "不愿再做丢脸的事",
    transcript: [
      "女:要不,为了孩子再去求求老战友?",
      "男:上次碰了一鼻子灰,还让我去?谁脸皮那么厚呀?",
      "问:男的是什么意思?",
    ],
    pinyin: [
      "Nǚ: Yàobù, wèile háizi zài qù qiúqiu lǎo zhànyǒu?",
      "Nán: Shàng cì pèng le yì bízi huī, hái ràng wǒ qù? Shéi liǎnpí nàme hòu ya?",
      "Wèn: Nán de shì shénme yìsi?",
    ],
    vietnameseMeaning: [
      "Nữ: Hay vì con, anh đi nhờ người đồng đội cũ lần nữa xem?",
      "Nam: Lần trước đã bị từ chối bẽ mặt, còn bảo tôi đi à? Ai mà mặt dày thế chứ?",
      "Hỏi: Người đàn ông muốn nói gì?",
    ],
    vocabs: ["碰一鼻子灰", "脸皮厚"],
    vocabsPinyin: ["pèng yì bízi huī", "liǎnpí hòu"],
    vocabsMeaning: ["Bị từ chối đến bẽ mặt", "Mặt dày, không biết ngượng"],
    explanation: [
      {
        structure:
          "碰一鼻子灰 · Bị từ chối hoặc bị đối xử lạnh nhạt khi đến nhờ ai đó.",
        example: "我去找他帮忙，结果碰了一鼻子灰。",
        examplePinyin: "Wǒ qù zhǎo tā bāngmáng, jiéguǒ pèng le yì bízi huī.",
        exampleMeaning:
          "Tôi đến nhờ anh ấy giúp, kết quả là bị từ chối bẽ mặt.",
      },
    ],
  },
  {
    id: "Q11",
    test: 5,
    level: 5,
    audio: "audio/hsk/tinhgiangtinhluyenhsk5/de5/1.11.MP3",
    prompt: "1.11",
    choicePinyin: [
      "nǚ de gēn nán de guò bu qù",
      "nǚ de gēn nán de chǎojià le",
      "nán de ruǎnruò cái shòu qīfu",
      "nán de zuìjìn zhǎng gōngzī le",
    ],
    choices: [
      "女的跟男的过不去",
      "女的跟男的吵架了",
      "男的软弱才受欺负",
      "男的最近涨工资了",
    ],
    choiceMeaning: [
      "Người phụ nữ gây khó dễ cho người đàn ông",
      "Hai người đã cãi nhau",
      "Người đàn ông bị bắt nạt vì mềm yếu",
      "Người đàn ông gần đây được tăng lương",
    ],
    answer: "男的软弱才受欺负",
    transcript: [
      "男:这次涨工资还是没有我!",
      "女:凭什么呀!我看你们厂长就是看人下菜碟,专找软柿子捏!",
      "问:从对话中我们可以知道什么?",
    ],
    pinyin: [
      "Nán: Zhè cì zhǎng gōngzī háishi méiyǒu wǒ!",
      "Nǚ: Píng shénme ya! Wǒ kàn nǐmen chǎngzhǎng jiùshì kàn rén xià càidié, zhuān zhǎo ruǎn shìzi niē!",
      "Wèn: Cóng duìhuà zhōng wǒmen kěyǐ zhīdào shénme?",
    ],
    vietnameseMeaning: [
      "Nam: Đợt tăng lương này vẫn không có tên tôi!",
      "Nữ: Dựa vào đâu chứ! Tôi thấy giám đốc nhà máy của anh đối xử tùy người, chuyên bắt nạt người dễ bắt nạt!",
      "Hỏi: Qua đoạn hội thoại, ta biết được điều gì?",
    ],
    vocabs: ["看人下菜碟", "捏软柿子"],
    vocabsPinyin: ["kàn rén xià càidié", "niē ruǎn shìzi"],
    vocabsMeaning: ["Đối xử tùy người", "Bắt nạt người dễ bắt nạt"],
    explanation: [
      {
        structure:
          "专找软柿子捏 · Chuyên nhắm vào người dễ bị áp đảo để bắt nạt.",
        example: "他总是专找软柿子捏，从来不敢惹强势的人。",
        examplePinyin:
          "Tā zǒngshì zhuān zhǎo ruǎn shìzi niē, cónglái bù gǎn rě qiángshì de rén.",
        exampleMeaning:
          "Anh ta chỉ bắt nạt người yếu thế, chưa bao giờ dám gây sự với người cứng rắn.",
      },
    ],
  },
  {
    id: "Q12",
    test: 5,
    level: 5,
    audio: "audio/hsk/tinhgiangtinhluyenhsk5/de5/1.12.MP3",
    prompt: "1.12",
    choicePinyin: [
      "yǎnguāng dútè, huì jiǎngjià",
      "rènwéi guì de jiù yídìng hǎo",
      "quēfá jīngyàn, cháng shòupiàn",
      "rènwéi guì de bù yídìng hǎo",
    ],
    choices: [
      "眼光独特,会讲价",
      "认为贵的就一定好",
      "缺乏经验,常受骗",
      "认为贵的不一定好",
    ],
    choiceMeaning: [
      "Có mắt nhìn riêng và biết mặc cả",
      "Cho rằng đồ đắt chắc chắn tốt",
      "Thiếu kinh nghiệm, thường bị lừa",
      "Cho rằng đồ đắt chưa chắc tốt",
    ],
    answer: "认为贵的就一定好",
    transcript: [
      "男:你看这樱桃怎么样?进口的,100块一斤。",
      "女:你呀,花钱总是大手大脚的。",
      "问:男的有什么特点?",
    ],
    pinyin: [
      "Nán: Nǐ kàn zhè yīngtáo zěnmeyàng? Jìnkǒu de, yì bǎi kuài yì jīn.",
      "Nǚ: Nǐ ya, huā qián zǒngshì dà shǒu dà jiǎo de.",
      "Wèn: Nán de yǒu shénme tèdiǎn?",
    ],
    vietnameseMeaning: [
      "Nam: Em thấy quả anh đào này thế nào? Hàng nhập khẩu, 100 tệ một cân Trung Quốc.",
      "Nữ: Anh ấy à, lúc nào cũng tiêu tiền quá tay.",
      "Hỏi: Người đàn ông có đặc điểm gì?",
    ],
    vocabs: ["斤", "大手大脚"],
    vocabsPinyin: ["jīn", "dà shǒu dà jiǎo"],
    vocabsMeaning: ["Đơn vị cân Trung Quốc, bằng 500 g", "Tiêu xài hoang phí"],
    explanation: [
      {
        structure:
          "花钱大手大脚 · Nói về thói quen tiêu tiền rộng tay, thiếu tiết chế.",
        example: "他以前花钱大手大脚，现在开始记账了。",
        examplePinyin:
          "Tā yǐqián huā qián dà shǒu dà jiǎo, xiànzài kāishǐ jìzhàng le.",
        exampleMeaning:
          "Trước đây anh ấy tiêu tiền quá tay, giờ đã bắt đầu ghi chép chi tiêu.",
      },
    ],
  },
  {
    id: "Q13",
    test: 5,
    level: 5,
    audio: "audio/hsk/tinhgiangtinhluyenhsk5/de5/1.13.MP3",
    prompt: "1.13",
    choicePinyin: [
      "bú yào wěiqu zìjǐ",
      "jìn mén yīnggāi dītóu",
      "yīnggāi xuéhuì rěnnài",
      "xiǎng cízhí jiù cí ba",
    ],
    choices: ["不要委屈自己", "进门应该低头", "应该学会忍耐", "想辞职就辞吧"],
    choiceMeaning: [
      "Đừng để mình chịu ấm ức",
      "Nên cúi đầu khi vào cửa",
      "Nên học cách nhẫn nhịn",
      "Muốn nghỉ việc thì cứ nghỉ",
    ],
    answer: "应该学会忍耐",
    transcript: [
      "男:妈,我受不了了,我想回家来住!",
      "女:唉,在人屋檐下,怎能不低头呀!妈不是不让你回来,而是来回四个小时,觉得你太辛苦了!",
      "问:女的是什么意思?",
    ],
    pinyin: [
      "Nán: Mā, wǒ shòu bu liǎo le, wǒ xiǎng huí jiā lái zhù!",
      "Nǚ: Āi, zài rén wūyán xià, zěn néng bù dītóu ya! Mā bú shì bú ràng nǐ huílái, érshì láihuí sì ge xiǎoshí, juéde nǐ tài xīnkǔ le!",
      "Wèn: Nǚ de shì shénme yìsi?",
    ],
    vietnameseMeaning: [
      "Nam: Mẹ ơi, con chịu hết nổi rồi, con muốn về nhà ở!",
      "Nữ: Haiz, ở nhờ người ta thì sao tránh khỏi phải nhường nhịn! Mẹ đâu có cấm con về, chỉ là đi đi về về mất bốn tiếng, mẹ thấy con sẽ vất vả quá.",
      "Hỏi: Người phụ nữ muốn nói gì?",
    ],
    vocabs: ["屋檐", "忍耐"],
    vocabsPinyin: ["wūyán", "rěnnài"],
    vocabsMeaning: ["Mái hiên", "Nhẫn nhịn, chịu đựng"],
    explanation: [
      {
        structure:
          "不是……，而是…… · Bác bỏ cách hiểu thứ nhất rồi nêu lý do hoặc sự thật.",
        example: "我不是不愿意帮忙，而是今天实在抽不开身。",
        examplePinyin:
          "Wǒ bú shì bú yuànyì bāngmáng, érshì jīntiān shízài chōu bù kāi shēn.",
        exampleMeaning:
          "Tôi đâu phải không muốn giúp, chỉ là hôm nay thật sự không thu xếp được.",
      },
    ],
  },
  {
    id: "Q14",
    test: 5,
    level: 5,
    audio: "audio/hsk/tinhgiangtinhluyenhsk5/de5/1.14.MP3",
    prompt: "1.14",
    choicePinyin: [
      "shāngjiā zhēnzhèng rànglì yú xiāofèizhě",
      "shāngjiā dǎzhé zhǐshì cùxiāo shǒuduàn",
      "yángmáo zhìpǐn bú shì zhēn de yángmáo",
      "gòumǎi yángmáo zhìpǐn fēicháng shíhuì",
    ],
    choices: [
      "商家真正让利于消费者",
      "商家打折只是促销手段",
      "羊毛制品不是真的羊毛",
      "购买羊毛制品非常实惠",
    ],
    choiceMeaning: [
      "Cửa hàng thật sự nhường lợi cho người tiêu dùng",
      "Giảm giá chỉ là chiêu khuyến mãi",
      "Sản phẩm len không làm từ lông cừu thật",
      "Mua sản phẩm len rất có lợi",
    ],
    answer: "商家打折只是促销手段",
    transcript: [
      "女:现在商店都在打折,我们周末去购物吧!",
      "男:我看是先提价,后打折,羊毛还不是出在羊身上?",
      "问:男的是什么意思?",
    ],
    pinyin: [
      "Nǚ: Xiànzài shāngdiàn dōu zài dǎzhé, wǒmen zhōumò qù gòuwù ba!",
      "Nán: Wǒ kàn shì xiān tíjià, hòu dǎzhé, yángmáo hái bú shì chū zài yáng shēnshang?",
      "Wèn: Nán de shì shénme yìsi?",
    ],
    vietnameseMeaning: [
      "Nữ: Các cửa hàng đang giảm giá, cuối tuần mình đi mua sắm nhé!",
      "Nam: Theo anh là họ tăng giá trước rồi mới giảm. Cuối cùng chẳng phải khách hàng vẫn là người trả sao?",
      "Hỏi: Người đàn ông muốn nói gì?",
    ],
    vocabs: ["提价", "羊毛出在羊身上"],
    vocabsPinyin: ["tíjià", "yángmáo chū zài yáng shēnshang"],
    vocabsMeaning: [
      "Tăng giá",
      "Chi phí cuối cùng do chính người hưởng ưu đãi gánh",
    ],
    explanation: [
      {
        structure:
          "羊毛出在羊身上 · Khoản tưởng như được tặng thực ra do người nhận tự trả qua cách khác.",
        example: "礼品看起来是送的，其实价格里早就算进去了，羊毛出在羊身上。",
        examplePinyin:
          "Lǐpǐn kàn qǐlái shì sòng de, qíshí jiàgé lǐ zǎo jiù suàn jìnqu le, yángmáo chū zài yáng shēnshang.",
        exampleMeaning:
          "Quà có vẻ được tặng, nhưng chi phí đã được tính vào giá từ trước. Khách hàng vẫn là người trả.",
      },
    ],
  },
  {
    id: "Q15",
    test: 5,
    level: 5,
    audio: "audio/hsk/tinhgiangtinhluyenhsk5/de5/1.15.MP3",
    prompt: "1.15",
    choicePinyin: [
      "zài nǎr mǎi de piányi xiézi",
      "xié piányi, zhìliàng wèibì chà",
      "jìnhuò bùtóng, jiàgé bùtóng",
      "jiàgé dī, zhìliàng hǎo bu liǎo",
    ],
    choices: [
      "在哪儿买的便宜鞋子",
      "鞋便宜,质量未必差",
      "进货不同,价格不同",
      "价格低,质量好不了",
    ],
    choiceMeaning: [
      "Mua giày rẻ ở đâu",
      "Giày rẻ chưa chắc chất lượng kém",
      "Nguồn hàng khác thì giá khác",
      "Giá thấp thì chất lượng khó mà tốt",
    ],
    answer: "价格低,质量好不了",
    transcript: [
      "女:瞧这鞋,没穿一个星期就坏了。",
      "男:谁让你图便宜了!",
      "问:男的是什么意思?",
    ],
    pinyin: [
      "Nǚ: Qiáo zhè xié, méi chuān yí ge xīngqī jiù huài le.",
      "Nán: Shéi ràng nǐ tú piányi le!",
      "Wèn: Nán de shì shénme yìsi?",
    ],
    vietnameseMeaning: [
      "Nữ: Xem đôi giày này đi, mang chưa được một tuần đã hỏng.",
      "Nam: Ai bảo em ham rẻ!",
      "Hỏi: Người đàn ông muốn nói gì?",
    ],
    vocabs: ["图便宜", "未必"],
    vocabsPinyin: ["tú piányi", "wèibì"],
    vocabsMeaning: ["Ham rẻ", "Chưa chắc"],
    explanation: [
      {
        structure:
          "谁让你……了！ · Cách nói trách nhẹ hoặc trách móc, hàm ý hậu quả do việc người kia làm.",
        example: "谁让你出门前不看天气预报了！",
        examplePinyin: "Shéi ràng nǐ chūmén qián bú kàn tiānqì yùbào le!",
        exampleMeaning: "Ai bảo bạn ra ngoài mà không xem dự báo thời tiết!",
      },
    ],
  },
  {
    id: "Q16",
    test: 5,
    level: 5,
    audio: "audio/hsk/tinhgiangtinhluyenhsk5/de5/1.16.MP3",
    prompt: "1.16",
    choicePinyin: [
      "gāng xuéhuì xiě Hànzì",
      "Hànzì xiě de búcuò",
      "shéi dōu bù xǐhuan tā",
      "Hànzì xiě de bù hǎo",
    ],
    choices: ["刚学会写汉字", "汉字写得不错", "谁都不喜欢他", "汉字写得不好"],
    choiceMeaning: [
      "Vừa học được cách viết chữ Hán",
      "Viết chữ Hán khá đẹp",
      "Không ai thích đứa trẻ",
      "Viết chữ Hán không đẹp",
    ],
    answer: "汉字写得不错",
    transcript: [
      "女:你还别说,这孩子汉字写得还满是那么回事呢!",
      "男:谁说不是呢!",
      "问:从对话中我们可以知道孩子什么情况?",
    ],
    pinyin: [
      "Nǚ: Nǐ hái bié shuō, zhè háizi Hànzì xiě de hái mǎn shì nàme huí shì ne!",
      "Nán: Shéi shuō bú shì ne!",
      "Wèn: Cóng duìhuà zhōng wǒmen kěyǐ zhīdào háizi shénme qíngkuàng?",
    ],
    vietnameseMeaning: [
      "Nữ: Phải công nhận là đứa trẻ này viết chữ Hán ra dáng lắm đấy!",
      "Nam: Đúng thế còn gì!",
      "Hỏi: Qua đoạn hội thoại, ta biết gì về đứa trẻ?",
    ],
    vocabs: ["那么回事", "谁说不是呢"],
    vocabsPinyin: ["nàme huí shì", "shéi shuō bú shì ne"],
    vocabsMeaning: [
      "Ra dáng, có vẻ đúng bài bản trong ngữ cảnh này",
      "Đúng thế còn gì",
    ],
    explanation: [
      {
        structure:
          "谁说不是呢！ · Câu hỏi tu từ dùng để đồng tình với nhận xét vừa nghe.",
        example: "这家店的面真好吃。——谁说不是呢！",
        examplePinyin:
          "Zhè jiā diàn de miàn zhēn hǎochī. — Shéi shuō bú shì ne!",
        exampleMeaning: "Mì quán này ngon thật. — Đúng thế còn gì!",
      },
    ],
  },
  {
    id: "Q17",
    test: 5,
    level: 5,
    audio: "audio/hsk/tinhgiangtinhluyenhsk5/de5/1.17.MP3",
    prompt: "1.17",
    choicePinyin: [
      "shèjiāo hěn guǎng",
      "kěyǐ xìnrèn",
      "guānxi hěn duō",
      "nénglì hěn qiáng",
    ],
    choices: ["社交很广", "可以信任", "关系很多", "能力很强"],
    choiceMeaning: [
      "Giao thiệp rộng",
      "Có thể tin tưởng",
      "Có nhiều mối quan hệ",
      "Có năng lực rất tốt",
    ],
    answer: "可以信任",
    transcript: [
      "女:这么重要的事情交给文博行吗?",
      "男:放心吧,这孩子我打小看着他长大,靠得住。",
      "问:男的认为文博怎么样?",
    ],
    pinyin: [
      "Nǚ: Zhème zhòngyào de shìqing jiāo gěi Wénbó xíng ma?",
      "Nán: Fàngxīn ba, zhè háizi wǒ dǎ xiǎo kànzhe tā zhǎngdà, kào de zhù.",
      "Wèn: Nán de rènwéi Wénbó zěnmeyàng?",
    ],
    vietnameseMeaning: [
      "Nữ: Giao việc quan trọng thế này cho Văn Bác có ổn không?",
      "Nam: Cứ yên tâm. Tôi đã nhìn cậu ấy lớn lên từ nhỏ, cậu ấy đáng tin.",
      "Hỏi: Người đàn ông nhận xét gì về Văn Bác?",
    ],
    vocabs: ["打小", "靠得住"],
    vocabsPinyin: ["dǎ xiǎo", "kào de zhù"],
    vocabsMeaning: ["Từ nhỏ", "Đáng tin cậy"],
    explanation: [
      {
        structure:
          "靠得住／靠不住 · Dùng để nói có thể tin cậy hoặc trông cậy vào ai hay điều gì.",
        example: "交给她吧，她办事一向靠得住。",
        examplePinyin: "Jiāo gěi tā ba, tā bàn shì yíxiàng kào de zhù.",
        exampleMeaning:
          "Giao cho cô ấy đi, trước giờ cô ấy làm việc rất đáng tin.",
      },
    ],
  },
  {
    id: "Q18",
    test: 5,
    level: 5,
    audio: "audio/hsk/tinhgiangtinhluyenhsk5/de5/1.18.MP3",
    prompt: "1.18",
    choicePinyin: [
      "nǚ de tǎoyàn nán de de xíguàn",
      "nán de duì háizi fā píqi le",
      "nán de fēicháng nì’ài háizi",
      "nán de hé nǚ de chǎojià le",
    ],
    choices: [
      "女的讨厌男的的习惯",
      "男的对孩子发脾气了",
      "男的非常溺爱孩子",
      "男的和女的吵架了",
    ],
    choiceMeaning: [
      "Người phụ nữ ghét thói quen của người đàn ông",
      "Người đàn ông nổi nóng với đứa trẻ",
      "Người đàn ông rất nuông chiều đứa trẻ",
      "Hai người đã cãi nhau",
    ],
    answer: "男的对孩子发脾气了",
    transcript: [
      "女:你瞧你,吹胡子瞪眼的,有话不能好好儿说呀!",
      "男:你瞧他像什么样子!都是你给惯得!",
      "问:从对话中我们可以知道什么?",
    ],
    pinyin: [
      "Nǚ: Nǐ qiáo nǐ, chuī húzi dèng yǎn de, yǒu huà bùnéng hǎohāor shuō ya!",
      "Nán: Nǐ qiáo tā xiàng shénme yàngzi! Dōu shì nǐ gěi guàn de!",
      "Wèn: Cóng duìhuà zhōng wǒmen kěyǐ zhīdào shénme?",
    ],
    vietnameseMeaning: [
      "Nữ: Anh xem anh kìa, trợn mắt nổi nóng thế, có gì không thể nói tử tế à!",
      "Nam: Em xem nó ra cái thể thống gì! Đều tại em nuông chiều nó!",
      "Hỏi: Qua đoạn hội thoại, ta biết được điều gì?",
    ],
    vocabs: ["吹胡子瞪眼", "惯"],
    vocabsPinyin: ["chuī húzi dèng yǎn", "guàn"],
    vocabsMeaning: ["Nổi nóng, trợn mắt hằm hằm", "Nuông chiều"],
    explanation: [
      {
        structure:
          "有话不能好好儿说吗？ · Câu hỏi tu từ nhắc người kia bình tĩnh nói chuyện.",
        example: "别着急，有话不能好好儿说吗？",
        examplePinyin: "Bié zháojí, yǒu huà bùnéng hǎohāor shuō ma?",
        exampleMeaning: "Đừng nóng, có gì thì nói chuyện tử tế được không?",
      },
    ],
  },
  {
    id: "Q19",
    test: 5,
    level: 5,
    audio: "audio/hsk/tinhgiangtinhluyenhsk5/de5/1.19.MP3",
    prompt: "1.19",
    choicePinyin: [
      "rén zuòshì bùnéng tài guòfèn",
      "lěngjìng cái néng jiějué wèntí",
      "yǒu wèntí yīng gōutōng jiějué",
      "rén yù shì yīng bǎochí fēngdù",
    ],
    choices: [
      "人做事不能太过分",
      "冷静才能解决问题",
      "有问题应沟通解决",
      "人遇事应保持风度",
    ],
    choiceMeaning: [
      "Làm việc gì cũng không nên quá đáng",
      "Phải bình tĩnh mới giải quyết được vấn đề",
      "Có vấn đề thì nên trao đổi để giải quyết",
      "Gặp chuyện nên giữ phong thái",
    ],
    answer: "人做事不能太过分",
    transcript: [
      "女:爸,永正要跟我离婚,您得替我做主!",
      "男:你怪谁?凡事都得有个度,你也该检讨一下自己了。",
      "问:男的是什么意思?",
    ],
    pinyin: [
      "Nǚ: Bà, Yǒngzhèng yào gēn wǒ líhūn, nín děi tì wǒ zuòzhǔ!",
      "Nán: Nǐ guài shéi? Fánshì dōu děi yǒu ge dù, nǐ yě gāi jiǎntǎo yíxià zìjǐ le.",
      "Wèn: Nán de shì shénme yìsi?",
    ],
    vietnameseMeaning: [
      "Nữ: Bố ơi, Vĩnh Chính muốn ly hôn với con, bố phải đứng ra bênh con!",
      "Nam: Con trách ai được? Việc gì cũng phải có chừng mực, con cũng nên tự xem lại mình đi.",
      "Hỏi: Người đàn ông muốn nói gì?",
    ],
    vocabs: ["做主", "有个度"],
    vocabsPinyin: ["zuòzhǔ", "yǒu ge dù"],
    vocabsMeaning: ["Đứng ra quyết định hoặc bảo vệ quyền lợi", "Có chừng mực"],
    explanation: [
      {
        structure:
          "凡事都得有个度 · Việc gì cũng cần có giới hạn, tránh làm quá mức.",
        example: "开玩笑也得有个度，别让别人难堪。",
        examplePinyin: "Kāi wánxiào yě děi yǒu ge dù, bié ràng biérén nánkān.",
        exampleMeaning:
          "Đùa cũng phải có chừng mực, đừng làm người khác khó xử.",
      },
    ],
  },
  {
    id: "Q20",
    test: 5,
    level: 5,
    audio: "audio/hsk/tinhgiangtinhluyenhsk5/de5/1.20.MP3",
    prompt: "1.20",
    choicePinyin: [
      "yīnggāi qǔxiāo bù hélǐ guīdìng",
      "bú bì shìshì dōu nàme rènzhēn",
      "rènhé rén dōu gāi zūnshǒu guīdìng",
      "wǒmen yīnggāi xiàng shàngjí fǎnyìng",
    ],
    choices: [
      "应该取消不合理规定",
      "不必事事都那么认真",
      "任何人都该遵守规定",
      "我们应该向上级反映",
    ],
    choiceMeaning: [
      "Nên bỏ quy định bất hợp lý",
      "Không cần chuyện gì cũng câu nệ như vậy",
      "Ai cũng phải tuân thủ quy định",
      "Nên phản ánh với cấp trên",
    ],
    answer: "不必事事都那么认真",
    transcript: [
      "女:这老赵也是,自己规定不许在单位上网,他自己却带头违反!",
      "男:唉,那么较真干吗?睁一眼闭一眼得了。",
      "问:男的是什么意思?",
    ],
    pinyin: [
      "Nǚ: Zhè Lǎo Zhào yě shì, zìjǐ guīdìng bù xǔ zài dānwèi shàngwǎng, tā zìjǐ què dàitóu wéifǎn!",
      "Nán: Āi, nàme jiàozhēn gànmá? Zhēng yì yǎn bì yì yǎn dé le.",
      "Wèn: Nán de shì shénme yìsi?",
    ],
    vietnameseMeaning: [
      "Nữ: Ông Triệu cũng thật là, tự đặt quy định cấm lên mạng ở cơ quan mà chính ông ấy lại đi đầu vi phạm!",
      "Nam: Thôi, câu nệ thế làm gì? Cứ nhắm mắt cho qua đi.",
      "Hỏi: Người đàn ông muốn nói gì?",
    ],
    vocabs: ["较真", "睁一眼闭一眼"],
    vocabsPinyin: ["jiàozhēn", "zhēng yì yǎn bì yì yǎn"],
    vocabsMeaning: [
      "Chấp nhặt, quá nghiêm với tiểu tiết",
      "Biết nhưng làm ngơ",
    ],
    explanation: [
      {
        structure:
          "睁一眼闭一眼 · Thấy việc xảy ra nhưng chủ động làm ngơ cho qua.",
        example: "对这种小事，他通常睁一眼闭一眼。",
        examplePinyin:
          "Duì zhè zhǒng xiǎoshì, tā tōngcháng zhēng yì yǎn bì yì yǎn.",
        exampleMeaning:
          "Với chuyện nhỏ kiểu này, anh ấy thường làm ngơ cho qua.",
      },
    ],
  },
];
