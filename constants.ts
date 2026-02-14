
import { Question } from './types';

export const QUESTIONS: Question[] = [
  {
    id: 1,
    text: "周末去探店，两家餐厅你会选哪家？",
    options: [
      { id: 'a', text: "装修极简高级，随手一拍就是大片的网红店", score: 10 },
      { id: 'b', text: "门脸破旧但味道绝赞、甚至要排长队的老字号", score: 0 },
      { id: 'c', text: "两者折中，环境干净舒服就行", score: 5 }
    ]
  },
  {
    id: 2,
    text: "购买护肤品时，你的第一动力通常是？",
    options: [
      { id: 'a', text: "看成分表和功效测评，效果最重要", score: 0 },
      { id: 'b', text: "瓶身设计长在审美点上，想放在化妆台上看", score: 10 },
      { id: 'c', text: "看喜欢的博主推荐，或者包装不算丑就行", score: 5 }
    ]
  },
  {
    id: 3,
    text: "相亲或交友时，你看到对方照片后的第一反应是？",
    options: [
      { id: 'a', text: "只要五官清秀/帅气，性格可以慢慢磨合", score: 10 },
      { id: 'b', text: "更在乎自我介绍里的兴趣爱好和三观", score: 0 },
      { id: 'c', text: "合眼缘就行，不需要多惊艳", score: 5 }
    ]
  },
  {
    id: 4,
    text: "如果你的爱豆（偶像）塌房了，但颜值依然在线，你会？",
    options: [
      { id: 'a', text: "三观跟着五官走，只要好看还是能原谅", score: 10 },
      { id: 'b', text: "坚决脱粉，人品不行长得再好也没用", score: 0 },
      { id: 'c', text: "默默变路人，偶尔刷到好看的照片会看两眼", score: 5 }
    ]
  },
  {
    id: 5,
    text: "买水果时，你倾向于挑选什么样的？",
    options: [
      { id: 'a', text: "表皮光滑、颜色鲜艳、个头整齐的精品果", score: 10 },
      { id: 'b', text: "长得丑点没关系，只要甜就行", score: 0 },
      { id: 'c', text: "随便拿，差不多就行", score: 5 }
    ]
  },
  {
    id: 6,
    text: "在街上看到一个穿搭很有品、长相极其出众的路人，你会？",
    options: [
      { id: 'a', text: "忍不住回头多看几眼，心情瞬间变好", score: 10 },
      { id: 'b', text: "扫一眼，感叹一下，然后继续想自己的事", score: 5 },
      { id: 'c', text: "完全没注意，我对路人长相不敏感", score: 0 }
    ]
  },
  {
    id: 7,
    text: "选择手机壳时，你的标准是？",
    options: [
      { id: 'a', text: "防摔防刮，手感舒适最重要", score: 0 },
      { id: 'b', text: "一定要好看，甚至可以为了颜值牺牲手感", score: 10 },
      { id: 'c', text: "颜值和保护性各占一半", score: 5 }
    ]
  },
  {
    id: 8,
    text: "如果要你和一个人共事，你更希望对方是？",
    options: [
      { id: 'a', text: "赏心悦目的人，对着好看的脸工作更有动力", score: 10 },
      { id: 'b', text: "能力超群但长相普通的人，效率第一", score: 0 },
      { id: 'c', text: "性格温和、干净整洁的人即可", score: 5 }
    ]
  },
  {
    id: 9,
    text: "家里的软装布置，你最舍得花钱的部分是？",
    options: [
      { id: 'a', text: "各种提升格调、好看但不一定实用的摆件", score: 10 },
      { id: 'b', text: "舒适度拉满的沙发、床垫等功能性家具", score: 0 },
      { id: 'c', text: "收纳柜等让家里看起来整洁的物品", score: 5 }
    ]
  },
  {
    id: 10,
    text: "你认为“颜值”在现代社会中的重要程度是？",
    options: [
      { id: 'a', text: "敲门砖，甚至能决定人生的上限", score: 10 },
      { id: 'b', text: "加分项，但长远看还是靠实力和内涵", score: 5 },
      { id: 'c', text: "身外之物，没必要过度关注", score: 0 }
    ]
  }
];

export const RESULTS = [
  {
    min: 0,
    max: 30,
    label: "灵魂至上者",
    description: "你是一个极其理性的实用主义者，或者说是深度‘内在美’信奉者。外貌在你眼里不过是皮囊，你更看重事物的本质和人的灵魂。"
  },
  {
    min: 31,
    max: 65,
    label: "理性审美家",
    description: "你有正常的审美追求，但不会被美色冲昏头脑。你追求颜值与实力的平衡，懂得欣赏美，但也明白生活不仅仅是看脸。"
  },
  {
    min: 66,
    max: 100,
    label: "资深颜狗",
    description: "你是标准的‘颜值即正义’拥护者！你的世界里，美感是第一驱动力。为了好看，你可以牺牲一点便利甚至忍受一点不合理。"
  }
];
