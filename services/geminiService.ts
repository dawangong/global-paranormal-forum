import { Entity, EntityGrade, OriginType, Language, ParanormalEvent } from "../types";

// ==========================================
// MOCK DATA GENERATOR (Local Simulation)
// ==========================================

const wait = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

// DATASETS
const mockEntities = {
  zh: {
    prefixes: ['阴影', '血色', '深渊', '虚空', '机械', '量子', '梦境', '腐化', '永恒', '破碎', '静默', '反转', '混沌', '苍白', '禁忌', '旧日', '灵能', '畸变', '末日', '原初', '湮灭', '幻胧', '绝望', '无序', '暴食'],
    nouns: ['行者', '低语', '观察者', '人偶', '异变体', '回响', '收割者', '寄生虫', '几何体', '时钟', '幽灵', '魔像', '幻影', '守望者', '构造体', '裂隙', '吞噬者', '主宰', '梦魇', '遗物', '收音机', '假面', '玩偶', '古籍', '雕像'],
    descriptions: [
      '一个只在无月之夜出现的模糊人形，任何直视它的人都会在3天后消失。',
      '一台能够接收未来广播的老式收音机，播放的内容通常是听众的死亡时间。',
      '一种寄生在电子屏幕中的模因病毒，感染者会开始恐惧红色的物体。',
      '漂浮在半空中的巨大眼球，似乎在监视着整个街区的罪恶。',
      '一本没有文字的书，读者会不自觉地在脑海中听到疯狂的呓语。',
      '总是出现在废弃医院的护士，手里拿着永远滴不完血的注射器。',
      '一只永远在倒着走的黑猫，经过的地方时间会倒流5秒。',
      '每当有人说谎就会流血的石像，目前已造成3人失血过多。',
      '一张没有五官的人皮面具，戴上它的人会忘记自己的名字。',
      '一把无法被摧毁的生锈钥匙，能打开任何物理锁，但开门后门后永远是悬崖。',
      '深夜出现在镜子里的另一个自己，会试图用手势和你交换位置。',
      '一团会模仿婴儿哭声的黑雾，吸引路人靠近后将其吞噬。',
      '一台自动售货机，投入硬币后会掉落写有你秘密的纸条。',
      '总是下着黑雨的局部区域，淋雨的人会逐渐变成植物。',
      '一个会不断增殖的玩具熊，试图填满所在的房间。',
      '一列永远到不了终点的地铁，乘客都是上个世纪的亡魂。',
      '会模仿人类说话的鹦鹉，但它说的都是你从未告诉别人的心里话。',
      '一块会自己移动的墓碑，名字每天都会改变。',
      '会在深夜自动拨打报警电话的古董座机，接通后只有尖叫声。',
      '一副画着不同风景的油画，盯着看久了会被吸入画中世界。',
      '总是出现在床底下的红色高跟鞋，穿上它的人会不停地跳舞直到力竭。',
      '充满甲醛味的老旧标本室，里面的标本在没人看的时候会换位置。'
    ],
    containment: [
      '必须将其保存在绝对黑暗的房间中。',
      '每日需要献祭300ml新鲜血液。',
      '严禁任何电子设备靠近收容单元5米以内。',
      '需24小时不间断播放古典音乐以安抚其情绪。',
      '目前无法收容，只能对其活动区域进行封锁。',
      '需确保护理人员为全盲状态。',
      '收容室内温度必须保持在零下10度。',
      '每周需由D级人员朗读圣经3小时。',
      '禁止任何形式的语言交流。',
      '必须放置在充满盐水的特制水箱中。',
      '需由两名武装人员全天候看守。',
      '必须将其放置在法拉第笼中。',
      '禁止直视其眼睛超过5秒。',
      '每日需提供生肉喂食。',
      '收容室内必须保持真空状态。',
      '需定期注入镇静剂。',
      '周围墙壁必须用纯铅铸造。'
    ]
  },
  en: {
    prefixes: ['Shadow', 'Crimson', 'Abyssal', 'Void', 'Cyber', 'Quantum', 'Dream', 'Rotting', 'Eternal', 'Shattered', 'Silent', 'Inverted', 'Chaos', 'Pale', 'Forbidden', 'Elder', 'Psionic', 'Warped', 'Doom', 'Primal', 'Oblivion', 'Phantom', 'Despair', 'Disordered', 'Gluttonous'],
    nouns: ['Walker', 'Whisper', 'Watcher', 'Doll', 'Mutant', 'Echo', 'Reaper', 'Parasite', 'Geometry', 'Clock', 'Ghost', 'Golem', 'Phantom', 'Sentinel', 'Construct', 'Rift', 'Devourer', 'Overlord', 'Nightmare', 'Relic', 'Radio', 'Mask', 'Toy', 'Tome', 'Statue'],
    descriptions: [
      'A blurred humanoid figure that only appears on moonless nights. Viewers vanish in 3 days.',
      'An vintage radio that broadcasts the listener\'s time of death.',
      'A meme virus living in screens, causing fear of red objects.',
      'A giant floating eye that judges the sins of the neighborhood.',
      'A book with no text that whispers madness into the reader\'s mind.',
      'A nurse in an abandoned hospital with a syringe that never empties.',
      'A black cat that always walks backwards; time reverses 5s where it steps.',
      'A statue that bleeds when lies are spoken nearby. 3 casualties so far.',
      'A faceless skin mask. Wearers forget their own names instantly.',
      'An indestructible rusty key. Opens any lock, but leads to a cliff edge.',
      'A reflection in the mirror at midnight that tries to switch places with you.',
      'Black mist mimicking a baby\'s cry to lure and devour prey.',
      'A vending machine that dispenses notes containing your deepest secrets.',
      'A local area where it always rains black rain; those touched turn into plants.',
      'A teddy bear that multiplies endlessly, trying to fill the room.',
      'A subway train that never reaches the end, filled with souls from the last century.',
      'A parrot that mimics human speech, but only says your deepest secrets.',
      'A tombstone that moves on its own, with the name changing daily.',
      'An antique phone that dials 911 at midnight; only screams are heard.',
      'A painting that sucks observers into its world if stared at for too long.',
      'Red high heels found under beds. Wearers dance until exhaustion and death.',
      'An old specimen room smelling of formaldehyde; specimens move when unwatched.'
    ],
    containment: [
      'Must be kept in absolute darkness.',
      'Requires daily sacrifice of 300ml fresh blood.',
      'No electronic devices allowed within 5 meters.',
      'Continuous classical music required to soothe it.',
      'Currently uncontainable; area quarantine enforced.',
      'Personnel must be legally blind.',
      'Chamber temperature must be kept at -10°C.',
      'Requires weekly reading of scriptures by Class-D.',
      'No verbal communication permitted.',
      'Must be submerged in a tank of brine.',
      'Must be guarded by two armed personnel 24/7.',
      'Must be placed inside a Faraday cage.',
      'Do not look directly into its eyes for more than 5 seconds.',
      'Requires daily feeding of raw meat.',
      'Chamber must be kept in a vacuum.',
      'Regular sedative injections required.',
      'Walls must be lined with pure lead.'
    ]
  }
};

const mockEvents = {
  zh: {
    titles: [
      '午夜列车失踪案', '镜中人影事件', '第3区重力异常', '废弃游乐园的笑声', '电子屏幕集体黑屏', 
      '下水道的低语', '无限楼梯困境', '会呼吸的墙壁', '红雨降临', '图书馆的无面人',
      '深夜便利店循环', '消失的第13层楼', '画像流泪现象', '群体梦游事件', '影子独立行走',
      '无尽走廊迷宫', '深夜广播怪谈', '玩偶复活之夜', '旧校舍的哭声', '幽灵公交车',
      '能够吞噬声音的房间', '没有脸的猫', '会移动的纹身', '镜子里的倒计时', '不存在的同学',
      '自动演奏的钢琴', '只有一种颜色的花海', '会说话的尸体', '时间停止的咖啡馆', '反重力雨'
    ],
    locations: [
      '第四区地铁站', '北城区老公寓', '中央广场', '东部废墟', '全城网络', 
      '地下排水系统', '第9中学', '收容区B', '旧城区', '市力图书馆',
      '7-11便利店', '金融中心大厦', '艺术博物馆', '西区住宅群', '阳光大道',
      '废弃精神病院', '第13号公路', '老旧电影院', '迷雾森林', '寂静岭',
      '蓝调爵士吧', '黑铁监狱', '第0号收容室', '月光海滩', '云端观测台'
    ],
    processes: [
      '起初只是轻微的震动，随后整个空间开始扭曲。目击者称看到了不可名状的触手从裂缝中伸出。任何尝试靠近的人都被瞬间分解。',
      '受害者声称镜子里的自己动作慢了半拍。随后，他在众目睽睽之下被拉进了镜子里。警方在现场只找到了一面破碎的镜子。',
      '重力突然反转，所有未固定的物体都坠向天空。持续了15秒后恢复正常，造成多人受伤。据仪器显示，引力源来自地下深处。',
      '监控录像显示，在无人操作的情况下，旋转木马高速运转，上面坐满了模糊的影子。现场能听到孩子的笑声，但空无一人。',
      '墙壁开始渗出红色的液体，并伴随着沉重的呼吸声。触摸墙壁的人感到皮肤有灼烧感。',
      '整栋大楼的楼梯变成了无限循环。受困者向上走了20层依然在原地。',
      '原本晴朗的天空突然下起了红色的粘稠液体，经过化验成分接近人类血液。',
      '所有在场人员都做了一个相同的梦，梦见自己站在悬崖边。醒来后发现脚底沾满泥土。',
      '监控拍到行人的影子突然脱离本体，独自跑向黑暗的小巷。本体随后陷入昏迷。',
      '午夜时分，收音机自动开启，播放着一段没人听得懂的杂音，听过的人都出现了幻觉。',
      '玩偶在深夜里自己移动了位置，并且脸上出现了诡异的笑容。',
      '所有人都忘记了某个同学的存在，只有主角还记得，但所有关于那个同学的痕迹都消失了。',
      '雨水不是向下落，而是向天空飞去，所有在此区域的物体都失重了。'
    ]
  },
  en: {
    titles: [
      'Midnight Train Vanishing', 'Mirror Reflection Incident', 'Sector 3 Gravity Anomaly', 'Laughs in Abandoned Park', 'Global Screen Blackout', 
      'Sewer Whispers', 'Infinite Staircase', 'Breathing Walls', 'Red Rain', 'Faceless Man in Library',
      'Convenience Store Loop', 'Missing 13th Floor', 'Crying Portrait', 'Mass Sleepwalking', 'Shadow Independence',
      'Endless Corridor Maze', 'Midnight Radio Horror', 'Night of Living Dolls', 'Crying in Old School', 'Ghost Bus',
      'Sound Devouring Room', 'Faceless Cat', 'Moving Tattoo', 'Mirror Countdown', 'Non-existent Classmate',
      'Self-playing Piano', 'Monochrome Flower Field', 'Talking Corpse', 'Time-Stop Cafe', 'Anti-gravity Rain'
    ],
    locations: [
      'Sector 4 Subway', 'North Apts', 'Central Plaza', 'East Ruins', 'City Network', 
      'Drainage System', 'School No.9', 'Containment B', 'Old Town', 'City Library',
      '7-11 Store', 'Financial Tower', 'Art Museum', 'West Housing', 'Sunlight Ave',
      'Abandoned Asylum', 'Route 13', 'Old Cinema', 'Misty Forest', 'Silent Hill',
      'Blue Jazz Bar', 'Black Iron Prison', 'Chamber Zero', 'Moonlight Beach', 'Cloud Observatory'
    ],
    processes: [
      'Started with mild tremors, then space distorted. Witnesses saw tentacles emerging from rifts. Anyone approaching was disintegrated instantly.',
      'Victim claimed their reflection was lagging. Then, they were pulled into the mirror. Only shards remained.',
      'Gravity reversed suddenly. Objects fell into the sky. Lasted 15s, causing injuries. Source traces to deep underground.',
      'CCTV showed the carousel spinning at high speed with shadowy figures, despite no power. Laughter was heard but no one was there.',
      'Walls began oozing red liquid accompanied by heavy breathing sounds. Touching the walls caused burns.',
      'Staircases became an infinite loop. Victims climbed 20 floors only to remain in place.',
      'Red viscous liquid rained from a clear sky. Analysis confirmed composition similar to human blood.',
      'All present shared a dream of standing on a cliff. Woke up with mud on their feet.',
      'Pedestrian shadows detached from their owners and ran into dark alleys. Owners fell into comas.',
      'At midnight, the radio turned on by itself, playing static noise. Those who heard it hallucinated.',
      'Dolls moved on their own at night, with creepy smiles appearing on their faces.',
      'Everyone forgot about a classmate, only the protagonist remembers, but all traces vanished.',
      'Rain started falling upwards towards the sky. Objects in the area lost gravity.'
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
    '理智值过低，无法显示详细信息。',
    '系统检测到你的san值正在快速下降。',
    '它就在你身后。不要回头。',
    '答案藏在第404页。',
    '我们无法拯救所有人。',
    '相信你的直觉，不要相信你的眼睛。',
    '它在等待一个邀请。',
    '不要回答那个问题。',
    '保持安静，它听得到。',
    '命运的齿轮已经开始转动。',
    '你看到的不是真相。'
  ],
  en: [
    'Entry exists, but your clearance is insufficient.',
    'Do not gaze into the abyss.',
    'Entity is currently uncontained. Evacuate immediately.',
    'Big data predicts you are in grave danger.',
    'An ancient curse that technology cannot explain.',
    'The void returns no echo.',
    'You need to find the item named "The Key".',
    'Sanity too low to display details.',
    'System detects your SAN value dropping rapidly.',
    'It is right behind you. Do not turn around.',
    'The answer is on page 404.',
    'We cannot save everyone.',
    'Trust your instincts, not your eyes.',
    'It is waiting for an invitation.',
    'Do not answer that question.',
    'Stay quiet, it can hear you.',
    'The gears of fate have begun to turn.',
    'What you see is not the truth.'
  ]
};

const dashboardAlertsData = {
  zh: [
    { type: 'KETER', text: '第7区收容失效。严禁注视阴影。', time: '2分钟前' },
    { type: 'EUCLID', text: '拦截到“哭泣电台”信号。请勿收听。', time: '14分钟前' },
    { type: 'SAFE', text: '每月现实稳定锚维护计划。', time: '1小时前' },
    { type: 'HAZARD', text: '第9区检测到4级认知危害污染。', time: '3小时前' },
    { type: 'UNKNOWN', text: '未授权的位面重叠现象。', time: '5小时前' },
    { type: 'KETER', text: '深海探测器失去联系，最后画面为巨大的眼睛。', time: '8小时前' },
    { type: 'EUCLID', text: '城市供电网络出现不明生物电信号。', time: '12小时前' },
    { type: 'SAFE', text: '异常物品仓库盘点完成。', time: '1天前' },
    { type: 'INFO', text: '新一批调查员招募已开始。', time: '2天前' },
    { type: 'WARN', text: '不要相信那个自称“管理员”的邮件。', time: '2天前' },
    { type: 'KETER', text: '代号“苍白行者”已突破第三防线。', time: '30分钟前' },
    { type: 'EUCLID', text: '所有镜子表面出现不明裂纹。', time: '4小时前' },
    { type: 'INFO', text: '已向全体干员发放A级记忆消除剂。', time: '6小时前' },
    { type: 'UNKNOWN', text: '气象卫星拍摄到云层中出现人脸。', time: '10小时前' },
    { type: 'HAZARD', text: '饮用水源发现微量灵质残留。', time: '1天前' },
    { type: 'KETER', text: '警告：检测到K级现实重构事件前兆。', time: '刚刚' },
    { type: 'WARN', text: '第13号收容室大门异常开启。', time: '5分钟前' },
    { type: 'SAFE', text: '员工食堂今日供应：未受污染的合成肉。', time: '11:30' },
    { type: 'UNKNOWN', text: '接收到来自地核深处的求救信号。', time: '昨天' },
    { type: 'EUCLID', text: '由于梦境泄露，今晚禁止入睡。', time: '6小时前' },
    { type: 'WARN', text: '所有电子钟表同时停在04:44。', time: '刚刚' },
    { type: 'KETER', text: '观测到月球表面出现巨大裂痕。', time: '1分钟前' },
    { type: 'INFO', text: '新的收容协议已更新，请查阅。', time: '2小时前' },
    { type: 'HAZARD', text: '空气中检测到未知病原体。', time: '半小时前' }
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
    { type: 'WARN', text: 'Do not trust emails from "The Admin".', time: '2d' },
    { type: 'KETER', text: 'Codename "Pale Walker" breached 3rd defense line.', time: '30m' },
    { type: 'EUCLID', text: 'Unexplained cracks appearing on all mirrors.', time: '4h' },
    { type: 'INFO', text: 'Class-A Amnestics distributed to all agents.', time: '6h' },
    { type: 'UNKNOWN', text: 'Weather satellite captured a face in the clouds.', time: '10h' },
    { type: 'HAZARD', text: 'Trace ectoplasm found in drinking water.', time: '1d' },
    { type: 'KETER', text: 'WARNING: K-Class Reality Restructuring precursor detected.', time: 'Just now' },
    { type: 'WARN', text: 'Containment Chamber 13 door opened anomalously.', time: '5m' },
    { type: 'SAFE', text: 'Cafeteria serving: Uncontaminated synthetic meat.', time: '11:30' },
    { type: 'UNKNOWN', text: 'Distress signal received from Earth\'s core.', time: 'Yesterday' },
    { type: 'EUCLID', text: 'Sleep prohibited tonight due to dream leakage.', time: '6h' },
    { type: 'WARN', text: 'All digital clocks stopped at 04:44.', time: 'Just now' },
    { type: 'KETER', text: 'Giant crack observed on lunar surface.', time: '1m' },
    { type: 'INFO', text: 'Containment protocols updated. Please review.', time: '2h' },
    { type: 'HAZARD', text: 'Unknown pathogen detected in air.', time: '30m' }
  ]
}

const omens = {
  zh: [
    '今日不宜凝视镜子超过3秒。西方出现微弱的灵能波动。',
    '切勿在午夜时分接听陌生电话。走廊的脚步声不是人类发出的。',
    '如果看到红色的气球，请立即掉头。今日的幸运物是生锈的钥匙。',
    '不要相信你的倒影。保持清醒，san值正在缓慢下降。',
    '远离流浪猫，它们可能是监视者。喝咖啡时注意观察液面波纹。',
    '天空可能会变成紫色，不要惊慌，假装没看见。',
    '电梯如果停在不存在的楼层，千万不要出去。',
    '如果听到有人叫你的全名，不要回头。',
    '今日宜穿黑色衣物，能降低被关注的概率。',
    '不要在这个时间点数楼梯的台阶数。',
    '今日忌讳食用红色食物。',
    '如果看到两个太阳，请闭上眼睛。',
    '小心那些没有影子的路人。',
    '不要回应敲门声，除非是一长三短。',
    '如果书本上的字开始移动，立即烧掉它。',
    '今日不宜靠近水边，水底有东西在看你。',
    '不要在黑暗中点燃蜡烛。'
  ],
  en: [
    'Do not stare into mirrors for more than 3 seconds today. Weak psionic fluctuations in the West.',
    'Do not answer unknown calls at midnight. The footsteps in the hall are not human.',
    'If you see a red balloon, turn back immediately. Lucky item: Rusty Key.',
    'Do not trust your reflection. Stay awake, sanity is dropping slowly.',
    'Avoid stray cats, they might be watchers. Watch the ripples in your coffee.',
    'The sky might turn purple. Do not panic. Pretend you didn\'t see it.',
    'If the elevator stops at a non-existent floor, do not exit.',
    'If you hear someone call your full name, do not turn around.',
    'Wear black today to lower the chance of being noticed.',
    'Do not count the stairs at this hour.',
    'Avoid red food today.',
    'If you see two suns, close your eyes.',
    'Beware of pedestrians with no shadows.',
    'Do not answer the door unless the knock is one long, three short.',
    'If text on a page starts moving, burn the book immediately.',
    'Avoid water bodies today; something is watching from the deep.',
    'Do not light candles in the dark.'
  ]
}

// ==========================================
// PUBLIC EXPORTS
// ==========================================

export const generateRandomEntity = async (type?: OriginType, lang: Language = 'zh'): Promise<Entity> => {
  await wait(800 + Math.random() * 800); // Simulate latency

  const data = mockEntities[lang];
  const name = `${data.prefixes[Math.floor(Math.random() * data.prefixes.length)]}${data.nouns[Math.floor(Math.random() * data.nouns.length)]}`;
  
  const grades = Object.values(EntityGrade);
  const origins = Object.values(OriginType);

  return {
    id: Math.random().toString(36).substr(2, 9),
    name: `${name} (GPF-${Math.floor(Math.random() * 9999)})`,
    grade: grades[Math.floor(Math.random() * grades.length)],
    origin: type || origins[Math.floor(Math.random() * origins.length)],
    description: data.descriptions[Math.floor(Math.random() * data.descriptions.length)],
    containmentProcedures: data.containment[Math.floor(Math.random() * data.containment.length)],
    imageUrl: `https://picsum.photos/seed/${Math.random()}/400/300`,
    dangerLevel: Math.floor(Math.random() * 100)
  };
};

export const generateParanormalEvent = async (lang: Language = 'zh'): Promise<ParanormalEvent> => {
  await wait(200 + Math.random() * 300); // Simulate short latency

  const data = mockEvents[lang];
  const title = data.titles[Math.floor(Math.random() * data.titles.length)];
  const location = data.locations[Math.floor(Math.random() * data.locations.length)];
  const process = data.processes[Math.floor(Math.random() * data.processes.length)];
  
  const statuses: ('ONGOING' | 'CONTAINED' | 'UNKNOWN')[] = ['ONGOING', 'CONTAINED', 'UNKNOWN'];

  return {
    id: Math.random().toString(36).substr(2, 9),
    title,
    date: new Date(Date.now() - Math.floor(Math.random() * 10000000000)).toLocaleDateString(lang),
    location,
    dangerLevel: Math.floor(Math.random() * 100),
    description: process.substring(0, 50) + '...',
    fullProcess: process,
    status: statuses[Math.floor(Math.random() * statuses.length)]
  };
};

export const getDashboardAlerts = (lang: Language = 'zh') => {
  const allAlerts = dashboardAlertsData[lang];
  // Return a random subset or all, scrambled slightly
  return [...allAlerts].sort(() => 0.5 - Math.random()).slice(0, 12);
};

export const getDailyOmen = (lang: Language = 'zh') => {
  const data = omens[lang];
  // Simple deterministic seeded random based on date
  const today = new Date().toDateString();
  let hash = 0;
  for (let i = 0; i < today.length; i++) {
    hash = ((hash << 5) - hash) + today.charCodeAt(i);
    hash |= 0;
  }
  const index = Math.abs(hash) % data.length;
  return data[index];
};

export const consultOracle = async (query: string, lang: Language = 'zh'): Promise<string> => {
  await wait(1000 + Math.random() * 1000);
  const responses = oracleResponses[lang];
  return responses[Math.floor(Math.random() * responses.length)];
};
