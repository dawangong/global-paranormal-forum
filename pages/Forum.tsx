import React, { useState, useEffect } from 'react';
import { ForumPost, Comment } from '../types';
import { MessageCircle, ThumbsUp, ThumbsDown, Hash, User, Shield, Eye, Target, BookOpen, ArrowLeft, Send, X, Plus } from 'lucide-react';
import { useApp } from '../contexts/AppContext';
import { t } from '../utils/translations';

// Initial Seed Data
const MOCK_POSTS_SEED: Record<string, ForumPost[]> = {
  zh: [
    {
      id: '1',
      author: '虚空行者_99',
      title: '昨晚有人看到红月眨眼了吗？',
      content: '大约凌晨3点，我正在观察夜空。月亮真的像关灯一样熄灭了一秒钟。坐标：第四区。我以为是我眼花，但是我的盖格计数器同时也响了一下。',
      timestamp: '2024-05-12 03:05',
      tags: ['目击', '宇宙视界'],
      likes: 42,
      dislikes: 1,
      views: 1203,
      replies: 15,
      category: 'sighting',
      isHot: true,
      comments: [
        { id: 'c1', author: 'Watcher01', content: '我也看到了！在第七区也能观测到。', timestamp: '2024-05-12 03:10', likes: 5 },
        { id: 'c2', author: 'Skeptic', content: '可能是云层遮挡？', timestamp: '2024-05-12 03:15', likes: 0 }
      ]
    },
    {
      id: '2',
      author: '特工K',
      title: '[指南] 如何分辨拟态生物和你的家人',
      content: '观察眨眼频率。如果他们先闭下眼睑，立刻跑。不要回头，不要回答。最近拟态生物的伪装越来越完美了，注意检查指纹纹路是否是螺旋形，如果是同心圆，也是伪装。',
      timestamp: '2024-05-11 18:20',
      tags: ['生存', '指南'],
      likes: 128,
      dislikes: 0,
      views: 5002,
      replies: 45,
      category: 'survival',
      isHot: true,
      comments: []
    },
    {
      id: '3',
      author: '回收者_Alpha',
      title: '高价收购“沉默的八音盒”',
      content: '需要一个完好无损的1980年代生产的“沉默八音盒”。要求：打开盖子时不会发出声音，但周围的人会感到极度悲伤。报酬：3支A级记忆消除剂。',
      timestamp: '2024-05-10 14:00',
      tags: ['交易', '悬赏'],
      likes: 15,
      dislikes: 2,
      views: 890,
      replies: 4,
      category: 'bounty',
      comments: []
    },
    {
      id: '4',
      author: 'Dr.Void',
      title: '关于第9区“时间循环”现象的理论分析',
      content: '经过三周的观测，我发现第9区的猫在每周二下午2点都会重复同一个跳跃动作。这不仅仅是既视感，我怀疑整个区域的时间线正在发生回卷。',
      timestamp: '2024-05-09 09:30',
      tags: ['理论', '时空'],
      likes: 67,
      dislikes: 5,
      views: 2100,
      replies: 23,
      category: 'discussion',
      comments: []
    },
    {
      id: '5',
      author: '新人007',
      title: '求助：走廊里的灯一直在闪摩斯密码',
      content: '我是新来的，住在D区宿舍。走廊的灯每晚12点准时开始闪烁。我记录下来翻译了一下，好像是“救命，我在墙里”。我要不要上报？',
      timestamp: '2024-05-08 23:45',
      tags: ['求助', '灵异'],
      likes: 33,
      dislikes: 0,
      views: 1500,
      replies: 12,
      category: 'survival',
      comments: []
    }
  ],
  en: [
    {
      id: '1',
      author: 'VoidWalker_99',
      title: 'Did anyone else see the red moon blink last night?',
      content: 'I was watching the sky around 3 AM. The moon literally turned off for a second. Coordinates: Sector 4. My Geiger counter clicked once at the exact same time.',
      timestamp: '2024-05-12 03:05',
      tags: ['Observation', 'Cosmic'],
      likes: 42,
      dislikes: 1,
      views: 1203,
      replies: 15,
      category: 'sighting',
      isHot: true,
      comments: [
        { id: 'c1', author: 'Watcher01', content: 'Saw it too! Visible from Sector 7.', timestamp: '2024-05-12 03:10', likes: 5 }
      ]
    },
    {
      id: '2',
      author: 'Agent_K',
      title: '[GUIDE] How to distinguish a mimic from a family member',
      content: 'Check the blinking patterns. If they blink with their lower eyelids first, RUN. Do not look back. Check fingerprints: spirals are human, concentric circles are mimics.',
      timestamp: '2024-05-11 18:20',
      tags: ['Survival', 'Guide'],
      likes: 128,
      dislikes: 0,
      views: 5002,
      replies: 45,
      category: 'survival',
      isHot: true,
      comments: []
    },
    {
      id: '3',
      author: 'Scavenger_Alpha',
      title: 'Buying "Silent Music Box" - High Price',
      content: 'Looking for a mint condition "Silent Music Box" from the 1980s. Requirement: Makes no sound when opened, but causes extreme sadness to those nearby. Reward: 3 Class-A Amnestics.',
      timestamp: '2024-05-10 14:00',
      tags: ['Trade', 'Bounty'],
      likes: 15,
      dislikes: 2,
      views: 890,
      replies: 4,
      category: 'bounty',
      comments: []
    },
    {
      id: '4',
      author: 'Dr.Void',
      title: 'Theory regarding Sector 9 "Time Loop"',
      content: 'After three weeks of observation, I noticed cats in Sector 9 repeat the exact same jump every Tuesday at 2 PM. This is not deja vu. I suspect a timeline rollback.',
      timestamp: '2024-05-09 09:30',
      tags: ['Theory', 'Spacetime'],
      likes: 67,
      dislikes: 5,
      views: 2100,
      replies: 23,
      category: 'discussion',
      comments: []
    },
    {
      id: '5',
      author: 'Rookie_007',
      title: 'Help: Hallway lights flashing Morse Code',
      content: 'I\'m new in Dorm D. Lights flash every night at midnight. I translated it: "HELP I AM IN THE WALL". Should I report this?',
      timestamp: '2024-05-08 23:45',
      tags: ['Help', 'Paranormal'],
      likes: 33,
      dislikes: 0,
      views: 1500,
      replies: 12,
      category: 'survival',
      comments: []
    }
  ]
};

const CATEGORIES = [
  { id: 'all', labelKey: 'forum.cat.all', icon: null },
  { id: 'survival', labelKey: 'forum.cat.survival', icon: Shield },
  { id: 'sighting', labelKey: 'forum.cat.sighting', icon: Eye },
  { id: 'bounty', labelKey: 'forum.cat.bounty', icon: Target },
  { id: 'discussion', labelKey: 'forum.cat.theory', icon: BookOpen },
];

export const Forum: React.FC = () => {
  const { language } = useApp();
  const [activeCategory, setActiveCategory] = useState('all');
  const [selectedPost, setSelectedPost] = useState<ForumPost | null>(null);
  const [isCreating, setIsCreating] = useState(false);
  
  // Local state for posts (simulating database)
  const [posts, setPosts] = useState<ForumPost[]>([]);

  // Initialize posts on load or language switch
  useEffect(() => {
    // In a real app, we'd fetch from API. Here we just reset to seed if empty or switch lang
    // For simplicity in this demo, we just load the seed data for the current language
    setPosts(MOCK_POSTS_SEED[language] || MOCK_POSTS_SEED['en']);
    setSelectedPost(null);
  }, [language]);

  // Handle Create Post
  const [newPostTitle, setNewPostTitle] = useState('');
  const [newPostContent, setNewPostContent] = useState('');

  const handleCreatePost = () => {
    if (!newPostTitle.trim() || !newPostContent.trim()) return;
    
    const newPost: ForumPost = {
      id: Math.random().toString(36).substr(2, 9),
      author: 'Unknown_Agent', // Default user
      title: newPostTitle,
      content: newPostContent,
      timestamp: new Date().toISOString().slice(0, 16).replace('T', ' '),
      tags: ['New'],
      likes: 0,
      dislikes: 0,
      views: 0,
      replies: 0,
      category: 'discussion', // Default
      comments: []
    };

    setPosts([newPost, ...posts]);
    setIsCreating(false);
    setNewPostTitle('');
    setNewPostContent('');
  };

  // Handle Like/Dislike
  const handleVote = (postId: string, type: 'like' | 'dislike') => {
    setPosts(posts.map(p => {
      if (p.id === postId) {
        return {
          ...p,
          likes: type === 'like' ? p.likes + 1 : p.likes,
          dislikes: type === 'dislike' ? p.dislikes + 1 : p.dislikes
        };
      }
      return p;
    }));
    if (selectedPost && selectedPost.id === postId) {
        setSelectedPost(prev => prev ? ({
            ...prev,
            likes: type === 'like' ? prev.likes + 1 : prev.likes,
            dislikes: type === 'dislike' ? prev.dislikes + 1 : prev.dislikes
        }) : null);
    }
  };

  // Handle Comment
  const [newComment, setNewComment] = useState('');
  const handleComment = (postId: string) => {
    if (!newComment.trim()) return;
    
    const comment: Comment = {
      id: Math.random().toString(36).substr(2, 9),
      author: 'Unknown_Agent',
      content: newComment,
      timestamp: new Date().toISOString().slice(0, 16).replace('T', ' '),
      likes: 0
    };

    const updateComments = (postList: ForumPost[]) => postList.map(p => {
        if (p.id === postId) {
            return { ...p, comments: [...p.comments, comment], replies: p.replies + 1 };
        }
        return p;
    });

    setPosts(updateComments(posts));
    if (selectedPost && selectedPost.id === postId) {
        setSelectedPost(prev => prev ? ({ ...prev, comments: [...prev.comments, comment], replies: prev.replies + 1 }) : null);
    }
    setNewComment('');
  };

  // Render Create Modal
  if (isCreating) {
    return (
      <div className="max-w-2xl mx-auto space-y-4">
        <h2 className="text-2xl font-bold font-mono text-gray-900 dark:text-white mb-6">{t('forum.new_thread', language)}</h2>
        <input 
          value={newPostTitle}
          onChange={e => setNewPostTitle(e.target.value)}
          placeholder={t('forum.input.title', language)}
          className="w-full bg-white dark:bg-slate-900 border border-gray-300 dark:border-slate-700 p-3 rounded text-gray-900 dark:text-white focus:border-neon-purple outline-none"
        />
        <textarea 
          value={newPostContent}
          onChange={e => setNewPostContent(e.target.value)}
          placeholder={t('forum.input.content', language)}
          rows={10}
          className="w-full bg-white dark:bg-slate-900 border border-gray-300 dark:border-slate-700 p-3 rounded text-gray-900 dark:text-white focus:border-neon-purple outline-none"
        />
        <div className="flex gap-4">
          <button onClick={handleCreatePost} className="bg-neon-purple text-white px-6 py-2 rounded hover:bg-neon-purple/80 transition-colors">
            {t('forum.btn.post', language)}
          </button>
          <button onClick={() => setIsCreating(false)} className="text-gray-500 hover:text-gray-900 dark:hover:text-white px-6 py-2 transition-colors">
            {t('forum.btn.cancel', language)}
          </button>
        </div>
      </div>
    );
  }

  // Render Detail View
  if (selectedPost) {
    return (
      <div className="space-y-6">
        <button onClick={() => setSelectedPost(null)} className="flex items-center gap-2 text-gray-500 hover:text-neon-purple transition-colors mb-4">
          <ArrowLeft size={16} /> {t('forum.back', language)}
        </button>
        
        <div className="bg-white dark:bg-slate-900 border border-gray-200 dark:border-slate-800 p-6 rounded-lg shadow-sm">
          <div className="flex justify-between items-start mb-4">
            <h1 className="text-2xl font-bold text-gray-900 dark:text-white">{selectedPost.title}</h1>
            {selectedPost.isHot && <span className="bg-red-100 dark:bg-red-900/50 text-red-600 dark:text-red-400 px-2 py-1 text-xs rounded border border-red-200 dark:border-red-900">{t('forum.hot', language)}</span>}
          </div>
          
          <div className="flex items-center gap-4 text-sm text-gray-500 dark:text-slate-500 mb-6 font-mono border-b border-gray-100 dark:border-slate-800 pb-4">
            <span className="flex items-center gap-1 text-neon-purple"><User size={14}/> {selectedPost.author}</span>
            <span>{selectedPost.timestamp}</span>
            <span className="flex items-center gap-1"><Eye size={14}/> {selectedPost.views}</span>
          </div>

          <div className="prose dark:prose-invert max-w-none text-gray-800 dark:text-gray-300 mb-8 whitespace-pre-line leading-relaxed">
            {selectedPost.content}
          </div>

          <div className="flex gap-4 border-t border-gray-100 dark:border-slate-800 pt-4">
            <button onClick={() => handleVote(selectedPost.id, 'like')} className="flex items-center gap-2 text-gray-500 hover:text-green-500 transition-colors">
              <ThumbsUp size={18} /> {t('forum.action.like', language)} ({selectedPost.likes})
            </button>
            <button onClick={() => handleVote(selectedPost.id, 'dislike')} className="flex items-center gap-2 text-gray-500 hover:text-red-500 transition-colors">
              <ThumbsDown size={18} /> {t('forum.action.dislike', language)} ({selectedPost.dislikes})
            </button>
          </div>
        </div>

        {/* Comments Section */}
        <div className="bg-gray-50 dark:bg-slate-900/50 border border-gray-200 dark:border-slate-800 p-6 rounded-lg">
          <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-4 flex items-center gap-2">
            <MessageCircle size={18}/> {t('forum.comments', language)} ({selectedPost.comments.length})
          </h3>
          
          <div className="flex gap-2 mb-8">
            <input 
              value={newComment}
              onChange={e => setNewComment(e.target.value)}
              placeholder={t('forum.write_comment', language)}
              onKeyDown={e => e.key === 'Enter' && handleComment(selectedPost.id)}
              className="flex-1 bg-white dark:bg-slate-800 border border-gray-300 dark:border-slate-700 rounded px-4 py-2 text-sm focus:border-neon-purple outline-none dark:text-white"
            />
            <button onClick={() => handleComment(selectedPost.id)} className="bg-neon-purple text-white p-2 rounded hover:bg-neon-purple/80">
              <Send size={18} />
            </button>
          </div>

          <div className="space-y-4">
            {selectedPost.comments.length === 0 ? (
              <p className="text-gray-500 text-sm italic">{t('forum.no_comments', language)}</p>
            ) : (
              selectedPost.comments.map(comment => (
                <div key={comment.id} className="border-b border-gray-200 dark:border-slate-800 pb-4 last:border-0">
                  <div className="flex justify-between mb-1">
                    <span className="font-bold text-sm text-gray-700 dark:text-gray-300">{comment.author}</span>
                    <span className="text-xs text-gray-400 font-mono">{comment.timestamp}</span>
                  </div>
                  <p className="text-gray-600 dark:text-slate-400 text-sm">{comment.content}</p>
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    );
  }

  // Render List View
  const filteredPosts = activeCategory === 'all' 
    ? posts 
    : posts.filter(p => p.category === activeCategory);

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
        <h2 className="text-3xl font-bold text-gray-900 dark:text-white font-mono border-l-4 border-neon-purple pl-4">
          {t('forum.title', language)}
        </h2>
        <button 
          onClick={() => setIsCreating(true)}
          className="bg-neon-red/10 text-neon-red border border-neon-red/50 px-4 py-2 rounded hover:bg-neon-red hover:text-white transition-all font-mono text-sm uppercase flex items-center gap-2"
        >
          <Plus size={16} /> {t('forum.new_thread', language)}
        </button>
      </div>

      {/* Categories */}
      <div className="flex overflow-x-auto gap-2 pb-2 mb-4 scrollbar-hide">
        {CATEGORIES.map(cat => (
          <button
            key={cat.id}
            onClick={() => setActiveCategory(cat.id)}
            className={`flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-colors ${
              activeCategory === cat.id
                ? 'bg-neon-purple text-white'
                : 'bg-gray-200 dark:bg-slate-800 text-gray-600 dark:text-gray-400 hover:bg-gray-300 dark:hover:bg-slate-700'
            }`}
          >
            {cat.icon && <cat.icon size={14} />}
            {t(cat.labelKey, language)}
          </button>
        ))}
      </div>

      <div className="space-y-4">
        {filteredPosts.map((post) => (
          <div 
            key={post.id} 
            onClick={() => setSelectedPost(post)}
            className="bg-white dark:bg-slate-900 border border-gray-200 dark:border-slate-800 p-5 rounded hover:border-neon-purple dark:hover:border-neon-green transition-all group shadow-sm cursor-pointer"
          >
            <div className="flex justify-between items-start">
              <h3 className="text-lg font-bold text-gray-800 dark:text-gray-200 group-hover:text-neon-purple dark:group-hover:text-neon-green mb-2">
                {post.title}
                {post.isHot && <span className="ml-2 text-xs bg-red-100 dark:bg-red-900/50 text-red-600 dark:text-red-400 px-1.5 py-0.5 rounded border border-red-200 dark:border-red-900">{t('forum.hot', language)}</span>}
              </h3>
              <span className="text-xs text-gray-400 dark:text-slate-500 font-mono whitespace-nowrap ml-4">{post.timestamp}</span>
            </div>
            
            <p className="text-gray-600 dark:text-slate-400 text-sm mb-4 line-clamp-2">{post.content}</p>
            
            <div className="flex flex-wrap items-center gap-4 text-xs text-gray-500 dark:text-slate-500 font-mono">
              <span className="flex items-center gap-1 text-neon-purple">
                <User size={12} /> {post.author}
              </span>
              <span className="flex items-center gap-1">
                <ThumbsUp size={12} /> {post.likes}
              </span>
              <span className="flex items-center gap-1">
                <ThumbsDown size={12} /> {post.dislikes}
              </span>
              <span className="flex items-center gap-1">
                <MessageCircle size={12} /> {post.replies}
              </span>
              <div className="flex gap-2 ml-auto">
                {post.tags.map(tag => (
                  <span key={tag} className="flex items-center bg-gray-100 dark:bg-slate-800 px-2 py-0.5 rounded text-gray-500 dark:text-slate-400">
                    <Hash size={10} className="mr-1"/> {tag}
                  </span>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};