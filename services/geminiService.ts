import { Entity, EntityGrade, OriginType, Language, ParanormalEvent } from "../types";

// ==========================================
// MOCK DATA GENERATOR (Local Simulation)
// ==========================================

const wait = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

// DATASETS
const mockEntities = {
  zh: {
    prefixes: ['阴影', '血色', '深渊', '虚空', '机械', '量子', '梦境', '腐化', '永恒', '破碎'],
    nouns: ['行者', '低语', '观察者', '人偶', '异变体', '回响', '收割者', '寄生虫', '几何体', '时钟'],
    descriptions: [
      '一个只在无月之夜出现的模糊人形，任何直视它的人都会在3天后消失。',
      '一台能够接收未来广播的老式收音机，播放的内容通常是听众的死亡时间。',
      '一种寄生在电子屏幕中的模因病毒，感染者会开始恐惧红色的物体。',
      '漂浮在半空中的巨大眼球，似乎在监视着整个街区的罪恶。',
      '一本没有文字的书，读者会不自觉地在脑海中听到疯狂的呓语。',
      '总是出现在废弃医院的护士，手里拿着永远滴不完血的注射器。'
    ],
    containment: [
      '必须将其保存在绝对黑暗的房间中。',
      '每日需要献祭300ml新鲜血液。',
      '严禁任何电子设备靠近收容单元5米以内。',
      '需24小时不间断播放古典音乐以安抚其情绪。',
      '目前无法收容，只能对其活动区域进行封锁。'
    ]
  },
  en: {
    prefixes: ['Shadow', 'Crimson', 'Abyssal', 'Void', 'Cyber', 'Quantum', 'Dream', 'Rotting', 'Eternal', 'Shattered'],
    nouns: ['Walker', 'Whisper', 'Watcher', 'Doll', 'Mutant', 'Echo', 'Reaper', 'Parasite', 'Geometry', 'Clock'],
    descriptions: [
      'A blurred humanoid figure that only appears on moonless nights.',
      'An vintage radio that broadcasts the listener\'s time of death.',
      'A meme virus living in screens, causing fear of red objects.',
      'A giant floating eye that judges the sins of the neighborhood.',
      'A book with no text that whispers madness into the reader\'s mind.',
      'A nurse in an abandoned hospital with a syringe that never empties.'
    ],
    containment: [
      'Must be kept in absolute darkness.',
      'Requires daily sacrifice of 300ml fresh blood.',
      'No electronic devices allowed within 5 meters.',
      'Continuous classical music required to soothe it.',
      'Currently uncontainable; area quarantine enforced.'
    ]
  }
};

const mockEvents = {
  zh: {
    titles: ['午夜列车失踪案', '镜中人影事件', '第3区重力异常', '废弃游乐园的笑声', '电子屏幕集体黑屏', '下水道的低语', '无限楼梯困境', '会呼吸的墙壁', '红雨降临'],
    locations: ['第四区地铁站', '北城区老公寓', '中央广场', '东部废墟', '全城网络', '地下排水系统', '第9中学', '收容区B', '旧城区'],
    processes: [
      '起初只是轻微的震动，随后整个空间开始扭曲。目击者称看到了不可名状的触手从裂缝中伸出。任何尝试靠近的人都被瞬间分解。',
      '受害者声称镜子里的自己动作慢了半拍。随后，他在众目睽睽之下被拉进了镜子里。警方在现场只找到了一面破碎的镜子。',
      '重力突然反转，所有未固定的物体都坠向天空。持续了15秒后恢复正常，造成多人受伤。据仪器显示，引力源来自地下深处。',
      '监控录像显示，在无人操作的情况下，旋转木马高速运转，上面坐满了模糊的影子。现场能听到孩子的笑声，但空无一人。',
      '墙壁开始渗出红色的液体，并伴随着沉重的呼吸声。触摸墙壁的人感到皮肤有灼烧感。',
      '整栋大楼的楼梯变成了无限循环。受困者向上走了20层依然在原地。'
    ]
  },
  en: {
    titles: ['Midnight Train Vanishing', 'Mirror Reflection Incident', 'Sector 3 Gravity Anomaly', 'Laughs in Abandoned Park', 'Global Screen Blackout', 'Sewer Whispers', 'Infinite Staircase', 'Breathing Walls', 'Red Rain'],
    locations: ['Sector 4 Subway', 'North Apts', 'Central Plaza', 'East Ruins', 'City Network', 'Drainage System', 'School No.9', 'Containment B', 'Old Town'],
    processes: [
      'Started with mild tremors, then space distorted. Witnesses saw tentacles emerging from rifts. Anyone approaching was disintegrated instantly.',
      'Victim claimed their reflection was lagging. Then, they were pulled into the mirror. Only shards remained.',
      'Gravity reversed suddenly. Objects fell into the sky. Lasted 15s, causing injuries. Source traces to deep underground.',
      'CCTV showed the carousel spinning at high speed with shadowy figures, despite no power. Laughter was heard but no one was there.',
      'Walls began oozing red liquid accompanied by heavy breathing sounds. Touching the walls caused burns.',
      'Staircases became an infinite loop. Victims climbed 20 floors only to remain in place.'
    ]
  }
};

const oracleResponses = {
  zh: [
    '资料库中存在该条目，但你的权限不足。',
    '不要探究深渊，深渊也在凝视你。',
    '该实体目前处于收容失效状态，请立即远离。',
    '根据大数据预测，你现在的处境非常危险。',
    '这是一个古老的诅咒，科技无法解释。',
    '虚空没有回音。',
    '你需要寻找名为“关键”的物品。',
    '理智值过低，无法显示详细信息。'
  ],
  en: [
    'Entry exists, but your clearance is insufficient.',
    'Do not gaze into the abyss.',
    'Entity is currently uncontained. Evacuate immediately.',
    'Big data predicts you are in grave danger.',
    'An ancient curse that technology cannot explain.',
    'The void returns no echo.',
    'You need to find the item named "The Key".',
    'Sanity too low to display details.'
  ]
};

const dashboardAlertsData = {
  zh: [
    { type: 'KETER', text: '第7区收容失效。严禁注视阴影。', time: '2m' },
    { type: 'EUCLID', text: '拦截到“哭泣电台”信号。请勿收听。', time: '14m' },
    { type: 'SAFE', text: '每月现实稳定锚维护计划。', time: '1h' },
    { type: 'HAZARD', text: '第9区检测到4级认知危害污染。', time: '3h' },
    { type: 'UNKNOWN', text: '未授权的位面重叠现象。', time: '5h' },
    { type: 'KETER', text: '深海探测器失去联系，最后画面为巨大的眼睛。', time: '8h' },
    { type: 'EUCLID', text: '城市供电网络出现不明生物电信号。', time: '12h' },
    { type: 'SAFE', text: '异常物品仓库盘点完成。', time: '1d' },
    { type: 'INFO', text: '新一批调查员招募已开始。', time: '2d' },
    { type: 'WARN', text: '不要相信那个自称“管理员”的邮件。', time: '2d' }
  ],
  en: [
    { type: 'KETER', text: 'Breach detected in Sector-7. Avoid looking at shadows.', time: '2m' },
    { type: 'EUCLID', text: '"The Weeping Radio" signal intercepted. Do not listen.', time: '14m' },
    { type: 'SAFE', text: 'Monthly reality anchor maintenance scheduled.', time: '1h' },
    { type: 'HAZARD', text: 'Level 4 cognitive hazard contamination detected in Sector 9.', time: '3h' },
    { type: 'UNKNOWN', text: 'Unauthorized dimensional overlap phenomenon.', time: '5h' },
    { type: 'KETER', text: 'Deep sea probe lost. Last frame showed a giant eye.', time: '8h' },
    { type: 'EUCLID', text: 'Bio-electric signals found in city power grid.', time: '12h' },
    { type: 'SAFE', text: 'Anomaly warehouse inventory complete.', time: '1d' },
    { type: 'INFO', text: 'New investigator recruitment started.', time: '2d' },
    { type: 'WARN', text: 'Do not trust emails from "The Admin".', time: '2d' }
  ]
}

const omens = {
  zh: [
    '今日不宜凝视镜子超过3秒。西方出现微弱的灵能波动。',
    '切勿在午夜时分接听陌生电话。走廊的脚步声不是人类发出的。',
    '如果看到红色的气球，请立即掉头。今日的幸运物是生锈的钥匙。',
    '不要相信你的倒影。保持清醒，san值正在缓慢下降。',
    '远离流浪猫，它们可能是监视者。喝咖啡时注意观察液面波纹。',
    '天空可能会变成紫色，不要惊慌，假装没看见。'
  ],
  en: [
    'Do not stare into mirrors for more than 3 seconds today. Weak psionic fluctuations in the West.',
    'Do not answer unknown calls at midnight. The footsteps in the hall are not human.',
    'If you see a red balloon, turn back immediately. Lucky item: Rusty Key.',
    'Do not trust your reflection. Stay awake, sanity is dropping slowly.',
    'Avoid stray cats, they might be watchers. Watch the ripples in your coffee.',
    'The sky might turn purple. Do not panic. Pretend you didn\'t see it.'
  ]
}

// ==========================================
// PUBLIC EXPORTS
// ==========================================

export const generateRandomEntity = async (type?: OriginType, lang: Language = 'zh'): Promise<Entity> => {
  await wait(1000 + Math.random() * 1000); // Simulate 1-2s latency

  const data = mockEntities[lang];
  const name = `${data.prefixes[Math.floor(Math.random() * data.prefixes.length)]}${data.nouns[Math.floor(Math.random() * data.nouns.length)]}`;
  
  const grades = Object.values(EntityGrade);
  const origins = Object.values(OriginType);

  return {
    id: Math.random().toString(36).substr(2, 9),
    name: `${name} (GPF-${Math.floor(Math.random() * 999)})`,
    grade: grades[Math.floor(Math.random() * grades.length)],
    origin: type || origins[Math.floor(Math.random() * origins.length)],
    description: data.descriptions[Math.floor(Math.random() * data.descriptions.length)],
    containmentProcedures: data.containment[Math.floor(Math.random() * data.containment.length)],
    imageUrl: `https://picsum.photos/seed/${Math.random()}/400/300`,
    dangerLevel: Math.floor(Math.random() * 100)
  };
};

export const generateParanormalEvent = async (lang: Language = 'zh'): Promise<ParanormalEvent> => {
  await wait(300 + Math.random() * 500); // Simulate short latency

  const data = mockEvents[lang];
  const title = data.titles[Math.floor(Math.random() * data.titles.length)];
  const location = data.locations[Math.floor(Math.random() * data.locations.length)];
  const process = data.processes[Math.floor(Math.random() * data.processes.length)];
  
  const statuses: ('ONGOING' | 'CONTAINED' | 'UNKNOWN')[] = ['ONGOING', 'CONTAINED', 'UNKNOWN'];

  return {
    id: Math.random().toString(36).substr(2, 9),
    title: title,
    date: new Date(Date.now() - Math.floor(Math.random() * 1000000000)).toLocaleString(lang),
    location: location,
    dangerLevel: Math.floor(Math.random() * 100),
    description: lang === 'zh' ? '点击查看详细过程...' : 'Click to view details...',
    fullProcess: process,
    status: statuses[Math.floor(Math.random() * statuses.length)]
  };
};

export const consultOracle = async (query: string, lang: Language = 'zh'): Promise<string> => {
  await wait(1500); // Simulate thinking
  
  const responses = oracleResponses[lang];
  return responses[Math.floor(Math.random() * responses.length)];
};

export const getDashboardAlerts = (lang: Language = 'zh') => {
  return dashboardAlertsData[lang];
};

// Seeded random for daily consistency
const seededRandom = (seed: number) => {
    const x = Math.sin(seed) * 10000;
    return x - Math.floor(x);
};

export const getDailyOmen = (lang: Language = 'zh'): string => {
  const today = new Date().toDateString();
  // Simple hash of the date string to get a seed
  let seed = 0;
  for (let i = 0; i < today.length; i++) {
    seed += today.charCodeAt(i);
  }
  
  const responses = omens[lang];
  const index = Math.floor(seededRandom(seed) * responses.length);
  return responses[index];
};