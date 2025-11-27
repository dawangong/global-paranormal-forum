import { Language } from '../types';

type Dictionary = Record<string, Record<Language, string>>;

export const translations: Dictionary = {
  // Navigation
  'nav.nexus': { zh: '观测站', en: 'Nexus' },
  'nav.archives': { zh: '诡异图鉴', en: 'Entity Codex' },
  'nav.events': { zh: '事件记录', en: 'Case Files' },
  'nav.forum': { zh: '诡异见闻', en: 'Paranormal Sightings' }, // Renamed from Paranormal Forum
  'nav.oracle': { zh: '全知者', en: 'Oracle' },
  'nav.audio.on': { zh: '静音', en: 'Mute' },
  'nav.audio.off': { zh: '播放', en: 'Play' },

  // Dashboard (Nexus)
  'dash.title': { zh: '全球诡异论坛', en: 'GLOBAL PARANORMAL FORUM' },
  'dash.subtitle': { zh: '警告：未经授权访问机密档案将被处以模因抹除刑罚。', en: 'WARNING: UNAUTHORIZED ACCESS TO CLASSIFIED ARCHIVES IS PUNISHABLE BY MEMETIC ERASURE.' },
  'dash.status': { zh: '系统状态：在线', en: 'SYSTEM STATUS: ONLINE' },
  'dash.stat.sanity': { zh: '理智指数', en: 'SANITY INDEX' },
  'dash.stat.rifts': { zh: '活跃裂隙', en: 'ACTIVE RIFTS' },
  'dash.stat.investigators': { zh: '在线调查员', en: 'INVESTIGATORS' },
  'dash.stat.containment': { zh: '收容效率', en: 'CONTAINMENT' },
  'dash.alerts.title': { zh: '时间记录 / 紧急警报', en: 'TIME RECORD / URGENT ALERTS' },
  'dash.quote': { zh: '“我们在黑暗中消亡，为了让你们生活在光明中。”', en: '"We die in the dark so you can live in the light."' },
  'dash.credit': { zh: '制作是wh.q.', en: 'Created by wh.q.' },
  
  // Dashboard Alerts (Localized)
  'dash.alert.1.text': { zh: '第7区收容失效。严禁注视阴影。', en: 'Breach detected in Sector-7. Avoid looking at shadows.' },
  'dash.alert.2.text': { zh: '拦截到“哭泣电台”信号。请勿收听。', en: '"The Weeping Radio" signal intercepted. Do not listen.' },
  'dash.alert.3.text': { zh: '每月现实稳定锚维护计划。', en: 'Monthly reality anchor maintenance scheduled.' },
  'dash.alert.4.text': { zh: '第9区检测到4级认知危害污染。', en: 'Level 4 cognitive hazard contamination detected in Sector 9.' },
  'dash.alert.5.text': { zh: '未授权的位面重叠现象。', en: 'Unauthorized dimensional overlap phenomenon.' },

  // Dashboard Omen
  'dash.omen.title': { zh: '每日吉凶', en: 'DAILY OMEN' },
  
  // Archives
  'arch.title': { zh: '实体图鉴_数据库', en: 'ENTITY_CODEX_DB' },
  'arch.subtitle': { zh: '收录自过往事件的异常实体档案', en: 'Anomalous entities compiled from past events' },
  'arch.filter.all': { zh: '所有起源', en: 'All Origins' },
  'arch.btn.discovery': { zh: '探索新实体', en: 'Discovery' },
  'arch.btn.loading': { zh: '下载中...', en: 'DOWNLOADING...' },
  'arch.btn.loadmore': { zh: '加载更多记录', en: 'LOAD MORE RECORDS' },
  'arch.accessing': { zh: '正在访问加密数据...', en: 'ACCESSING SECURE DATA...' },

  // Events
  'events.title': { zh: '异常事件记录', en: 'PARANORMAL CASE FILES' },
  'events.subtitle': { zh: '“诡异的规则只能通过人用生命去探索，知道了规则就能存活。”', en: '"The rules of the paranormal are written in blood; knowing them is the only way to survive."' },
  'events.load_new': { zh: '获取最新事件报告', en: 'Fetch New Reports' },
  'events.status.ongoing': { zh: '进行中', en: 'ONGOING' },
  'events.status.contained': { zh: '已收容', en: 'CONTAINED' },
  'events.status.unknown': { zh: '状态未知', en: 'UNKNOWN' },
  'events.field.location': { zh: '地点', en: 'Location' },
  'events.field.time': { zh: '时间', en: 'Time' },
  'events.field.process': { zh: '事件详细过程', en: 'Detailed Process' },
  'events.interact.like': { zh: '标记为真实', en: 'Verify' },
  'events.interact.comment': { zh: '添加调查笔记', en: 'Add Note' },
  'events.interact.no_comments': { zh: '暂无调查笔记。', en: 'No notes available.' },

  // Entity Card
  'entity.danger': { zh: '危害度', en: 'Danger Lvl' },
  'entity.containment': { zh: '收容措施', en: 'Containment' },

  // Forum
  'forum.title': { zh: '诡异见闻', en: 'PARANORMAL SIGHTINGS' },
  'forum.new_thread': { zh: '发布新帖', en: 'New Thread' },
  'forum.back': { zh: '返回列表', en: 'Back to List' },
  'forum.cat.all': { zh: '全部', en: 'All' },
  'forum.cat.survival': { zh: '生存指南', en: 'Survival' },
  'forum.cat.sighting': { zh: '目击报告', en: 'Sightings' },
  'forum.cat.bounty': { zh: '悬赏任务', en: 'Bounties' },
  'forum.cat.theory': { zh: '理论研究', en: 'Theory' },
  'forum.hot': { zh: '热帖', en: 'HOT' },
  'forum.btn.post': { zh: '发布', en: 'Post' },
  'forum.btn.cancel': { zh: '取消', en: 'Cancel' },
  'forum.input.title': { zh: '标题', en: 'Title' },
  'forum.input.content': { zh: '内容 (请遵守保密协议)', en: 'Content (Observe Secrecy Protocol)' },
  'forum.action.like': { zh: '点赞', en: 'Like' },
  'forum.action.dislike': { zh: '踩', en: 'Trample' },
  'forum.action.reply': { zh: '回复', en: 'Reply' },
  'forum.comments': { zh: '评论区', en: 'Comments' },
  'forum.no_comments': { zh: '暂无评论。', en: 'No comments yet.' },
  'forum.write_comment': { zh: '输入评论...', en: 'Write a comment...' },

  // Oracle
  'oracle.title': { zh: '全知者接口_V2.1', en: 'ORACLE_INTERFACE_V2.1' },
  'oracle.intro': { 
    zh: '你好，调查员。我是全知者。正在访问全球诡异数据库... 你想查询什么？', 
    en: 'Greetings, Investigator. I am the Oracle. Accessing global paranormal database... What do you seek?' 
  },
  'oracle.placeholder': { zh: '向数据库提问...', en: 'Query the database...' },
  'oracle.loading': { zh: '正在链接虚空...', en: 'Linking to the Void...' },
};

export const t = (key: string, lang: Language): string => {
  return translations[key]?.[lang] || key;
};