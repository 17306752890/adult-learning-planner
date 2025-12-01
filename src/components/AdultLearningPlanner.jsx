import React, { useState } from 'react';
import { Target, BookOpen, TrendingUp, DollarSign, PenTool, Layout, Lightbulb, Sparkles, Loader2, List, GraduationCap } from 'lucide-react';

const AdultLearningPlanner = () => {
  const [activeTab, setActiveTab] = useState('mindset');
  const [currentStage, setCurrentStage] = useState(1);
  
  // AI Loading States
  const [loadingAction, setLoadingAction] = useState(false);
  const [loadingFactors, setLoadingFactors] = useState(false);
  const [loadingBooks, setLoadingBooks] = useState(false);
  
  // Book List State
  const [bookTopic, setBookTopic] = useState('');
  const [bookList, setBookList] = useState('');

  // State for goals
  const [goals, setGoals] = useState({
    longTerm: '',
    midTerm: '',
    shortTerm: '',
    incomeTarget: ''
  });

  // State for Factor Analysis
  const [factors, setFactors] = useState({
    factor1: '思维方式',
    factor2: '热情',
    factor3: '能力',
    result: '工作成果'
  });

  const apiKey = ""; // API Key injection - 需要填入你的 Gemini API Key

  const handleGoalChange = (e) => {
    setGoals({ ...goals, [e.target.name]: e.target.value });
  };

  const handleFactorChange = (e) => {
    setFactors({ ...factors, [e.target.name]: e.target.value });
  };

  // --- Gemini API Helpers ---

  const callGemini = async (prompt) => {
    if (!apiKey) {
      alert("请先在代码中配置 Gemini API Key");
      return null;
    }
    try {
      const response = await fetch(
        `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash-preview-09-2025:generateContent?key=${apiKey}`,
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            contents: [{ parts: [{ text: prompt }] }],
          }),
        }
      );
      const data = await response.json();
      if (data.error) {
        throw new Error(data.error.message);
      }
      return data.candidates[0].content.parts[0].text;
    } catch (error) {
      console.error("Gemini API Error:", error);
      alert("AI 服务暂时不可用，请稍后再试。\n" + error.message);
      return null;
    }
  };

  // Feature 1: AI Goal Breakdown
  const generateActionPlan = async () => {
    if (!goals.longTerm && !goals.midTerm) {
      alert("请至少填写长期或中期目标，AI 才能为你提供建议。");
      return;
    }
    setLoadingAction(true);
    const prompt = `你是一位专业的职业规划教练。用户想要达成以下目标：
    长期目标（10年）：${goals.longTerm}
    中期目标（3年）：${goals.midTerm}
    
    请根据"成人学习变现"的原则，为用户生成一段具体的、可执行的"短期行动计划"（必须学习的知识和技能）。
    请直接列出关键点，保持简练，不超过150字。`;

    const suggestion = await callGemini(prompt);
    if (suggestion) {
      setGoals(prev => ({ ...prev, shortTerm: suggestion }));
    }
    setLoadingAction(false);
  };

  // Feature 2: AI Factor Formula
  const generateFactors = async () => {
    if (!factors.result) {
      alert('请先填写"结果"字段（例如：顶级销售、高效编程等）。');
      return;
    }
    setLoadingFactors(true);
    const prompt = `你是一位商业洞察专家。用户想要分析"${factors.result}"的本质。
    请根据因数分解法（Result = Factor A x Factor B x Factor C），提供3个最具决定性的要素。
    
    只返回3个词语，用英文逗号分隔，不要其他废话。例如：逻辑思维,行业经验,沟通能力`;

    const result = await callGemini(prompt);
    if (result) {
      // Cleanup and split
      const parts = result.replace(/[,，]/g, ',').split(',').map(s => s.trim());
      if (parts.length >= 3) {
        setFactors(prev => ({
          ...prev,
          factor1: parts[0],
          factor2: parts[1],
          factor3: parts[2]
        }));
      } else {
        // Fallback if AI is chatty
        setFactors(prev => ({ ...prev, factor1: result }));
      }
    }
    setLoadingFactors(false);
  };

  // Feature 3: AI Book List
  const generateBookList = async () => {
    if (!bookTopic) {
      alert("请输入你想学习的领域主题。");
      return;
    }
    setLoadingBooks(true);
    const prompt = `用户想要通过"批量购买"法快速掌握"${bookTopic}"领域的知识。
    请推荐 5-8 本该领域的经典或高评价书籍。
    请以简洁的列表形式返回，每本书一行，格式为：书名 - 简短推荐理由。`;

    const list = await callGemini(prompt);
    if (list) {
      setBookList(list);
    }
    setLoadingBooks(false);
  };

  const stages = [
    {
      id: 0,
      title: "阶段零：学习什么？",
      status: "选择领域",
      desc: "专注于非程序性事务，避免被AI取代。",
      action: "列出3个你感兴趣且具有商业价值的通识领域。"
    },
    {
      id: 1,
      title: "阶段一：概念的理解",
      status: "了解 (知识)",
      desc: "构建知识地基，掌握术语。",
      action: "购买20-30本相关书籍，进行搜索阅读和同步阅读。"
    },
    {
      id: 2,
      title: "阶段二：具体的理解",
      status: "实践 (经验)",
      desc: "积累小实践，偷师学艺。",
      action: "寻找实践机会，哪怕是模仿。大多数人止步于此，无法变现。"
    },
    {
      id: 3,
      title: "阶段三：体系的理解",
      status: "胜任 (能力)",
      desc: "图表化/体系化，掌握应用能力。",
      action: "使用PPT制作图表，将知识结构化（构成要素 × 关系）。"
    },
    {
      id: 4,
      title: "阶段四：本质的理解",
      status: "传授 (见识)",
      desc: "因数分解，成为专家。",
      action: "用一个公式总结该领域的本质（A × B = C）。"
    }
  ];

  const renderContent = () => {
    switch (activeTab) {
      case 'mindset':
        return (
          <div className="space-y-6 animate-fadeIn">
            <div className="bg-blue-50 p-6 rounded-lg border-l-4 border-blue-500">
              <h3 className="text-xl font-bold text-blue-800 mb-2 flex items-center">
                <Target className="mr-2" /> 核心原则：以变现为导向
              </h3>
              <p className="text-gray-700">成人学习的核心在于自主、自律，并以工作成果（收入提升）作为评价标准。</p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="bg-white p-4 shadow rounded-lg border border-gray-100">
                <h4 className="font-bold text-gray-800 mb-2">1. 结合职业规划</h4>
                <p className="text-sm text-gray-600">不为「不落伍」而学，要为「10年后的理想形象」而学。</p>
              </div>
              <div className="bg-white p-4 shadow rounded-lg border border-gray-100">
                <h4 className="font-bold text-gray-800 mb-2">2. 具备金钱意识</h4>
                <p className="text-sm text-gray-600">时刻通过计算ROI（投资回报率）来驱动学习。自费学习能提升认真度。</p>
              </div>
              <div className="bg-white p-4 shadow rounded-lg border border-gray-100">
                <h4 className="font-bold text-gray-800 mb-2">3. 刻意公开宣告</h4>
                <p className="text-sm text-gray-600">获取信息、获得督促、赢得机会。</p>
              </div>
              <div className="bg-white p-4 shadow rounded-lg border border-gray-100">
                <h4 className="font-bold text-gray-800 mb-2">4. 螺旋式学习</h4>
                <p className="text-sm text-gray-600">先把握全貌（1-2天），再深入细节。避免只见树木不见森林。</p>
              </div>
            </div>

            <div className="mt-6 bg-yellow-50 p-4 rounded-lg">
               <h4 className="font-bold text-yellow-800 mb-2">行动指令：</h4>
               <p className="text-gray-700">现在，向你的朋友圈或同事宣布你正在学习的主题，并设定一个截止日期。</p>
            </div>
          </div>
        );
      case 'goals':
        return (
          <div className="space-y-6">
             <div className="bg-green-50 p-6 rounded-lg border-l-4 border-green-500">
              <h3 className="text-xl font-bold text-green-800 mb-2 flex items-center">
                <TrendingUp className="mr-2" /> 倒推式目标设定
              </h3>
              <p className="text-gray-700">从无期限的理想形象出发，倒推出现在的行动。</p>
            </div>

            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">10年后的理想形象 (无期限目标)</label>
                <textarea 
                  name="longTerm"
                  value={goals.longTerm}
                  onChange={handleGoalChange}
                  className="w-full p-2 border rounded-md focus:ring-2 focus:ring-blue-500 focus:outline-none"
                  placeholder="例如：成为行业知名的咨询顾问，拥有自己的事务所..."
                  rows="2"
                />
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">3年中期目标</label>
                  <input 
                    type="text"
                    name="midTerm"
                    value={goals.midTerm}
                    onChange={handleGoalChange}
                    className="w-full p-2 border rounded-md focus:ring-2 focus:ring-blue-500 focus:outline-none"
                    placeholder="例如：负责公司核心项目，年薪达到..."
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">预期收入提升 (金钱意识)</label>
                  <div className="relative">
                    <span className="absolute left-3 top-2 text-gray-500">$</span>
                    <input 
                      type="text"
                      name="incomeTarget"
                      value={goals.incomeTarget}
                      onChange={handleGoalChange}
                      className="w-full pl-8 p-2 border rounded-md focus:ring-2 focus:ring-blue-500 focus:outline-none"
                      placeholder="例如：涨薪 30%"
                    />
                  </div>
                </div>
              </div>

              <div>
                <div className="flex justify-between items-center mb-1">
                  <label className="block text-sm font-medium text-gray-700">短期行动 (必须学习的知识/技能)</label>
                  <button
                    onClick={generateActionPlan}
                    disabled={loadingAction}
                    className="flex items-center text-xs bg-gradient-to-r from-purple-600 to-indigo-600 text-white px-3 py-1 rounded-full hover:shadow-md transition-all disabled:opacity-50"
                  >
                    {loadingAction ? <Loader2 className="animate-spin mr-1" size={12} /> : <Sparkles className="mr-1" size={12} />}
                    {loadingAction ? "AI 思考中..." : "AI 智能拆解目标"}
                  </button>
                </div>
                <textarea 
                  name="shortTerm"
                  value={goals.shortTerm}
                  onChange={handleGoalChange}
                  className="w-full p-2 border rounded-md focus:ring-2 focus:ring-blue-500 focus:outline-none bg-indigo-50/50"
                  placeholder="点击上方 AI 按钮，让 Gemini 帮你生成具体的行动计划..."
                  rows="4"
                />
              </div>
            </div>
          </div>
        );
      case 'roadmap':
        return (
          <div className="space-y-6">
            <div className="flex justify-between items-center mb-6">
              <h3 className="text-xl font-bold text-gray-800">学习变现四阶段</h3>
              <div className="text-sm bg-gray-100 px-3 py-1 rounded-full text-gray-600">
                当前阶段: {stages[currentStage].title}
              </div>
            </div>

            <div className="flex overflow-x-auto pb-4 mb-4">
              {stages.map((stage) => (
                <button
                  key={stage.id}
                  onClick={() => setCurrentStage(stage.id)}
                  className={`flex-shrink-0 mr-2 px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                    currentStage === stage.id 
                      ? 'bg-blue-600 text-white shadow-md' 
                      : 'bg-white text-gray-600 border hover:bg-gray-50'
                  }`}
                >
                  {stage.id === 0 ? 'S0: 选择' : `S${stage.id}: ${stage.status}`}
                </button>
              ))}
            </div>

            <div className="bg-white p-6 rounded-xl shadow-lg border border-blue-100">
              <div className="flex items-start mb-4">
                <div className="bg-blue-100 p-3 rounded-full mr-4 text-blue-600">
                  {currentStage === 0 && <Target size={24} />}
                  {currentStage === 1 && <BookOpen size={24} />}
                  {currentStage === 2 && <PenTool size={24} />}
                  {currentStage === 3 && <Layout size={24} />}
                  {currentStage === 4 && <Lightbulb size={24} />}
                </div>
                <div>
                  <h4 className="text-lg font-bold text-gray-900">{stages[currentStage].title}</h4>
                  <p className="text-blue-600 font-medium">{stages[currentStage].status}</p>
                </div>
              </div>

              <div className="mb-6 text-gray-700 leading-relaxed">
                {stages[currentStage].desc}
              </div>

              <div className="bg-gray-50 p-4 rounded-lg border-l-4 border-yellow-400">
                <h5 className="font-bold text-gray-800 mb-2 text-sm uppercase tracking-wide">关键行动指南</h5>
                <p className="text-gray-700">{stages[currentStage].action}</p>
              </div>

              {currentStage >= 3 && (
                <div className="mt-4 p-4 bg-red-50 text-red-700 text-sm rounded-lg">
                  <span className="font-bold">注意：</span> 只有达到阶段三和阶段四，才能真正创造商业价值并实现高收入变现。
                </div>
              )}
            </div>
          </div>
        );
      case 'tools':
        return (
          <div className="space-y-6">
            <h3 className="text-xl font-bold text-gray-800 mb-4">高效工具箱</h3>
            
            <div className="grid grid-cols-1 gap-6">
              {/* Tool 1: 快速输入 + AI Book Recommendation */}
              <div className="bg-white rounded-lg shadow border p-5">
                <div className="flex items-center justify-between mb-3 text-purple-600">
                  <div className="flex items-center">
                    <BookOpen className="mr-2" />
                    <h4 className="font-bold">1. 快速输入 (Input)</h4>
                  </div>
                  <span className="text-xs bg-purple-100 px-2 py-1 rounded-full text-purple-700 font-bold flex items-center">
                    <Sparkles size={12} className="mr-1" /> AI 增强
                  </span>
                </div>
                <div className="mb-4 text-sm text-gray-600">
                  <p className="mb-2"><strong>策略：</strong> 一次买20-30本书，鉴别共通与不同见解。不知读什么？让 AI 帮你挑书。</p>
                  
                  <div className="flex gap-2 mt-3">
                    <input 
                      type="text" 
                      placeholder="输入你想精通的领域 (如: 数据分析, 领导力)"
                      value={bookTopic}
                      onChange={(e) => setBookTopic(e.target.value)}
                      className="flex-1 p-2 border rounded-md text-sm"
                    />
                    <button 
                      onClick={generateBookList}
                      disabled={loadingBooks}
                      className="bg-purple-600 text-white px-4 py-2 rounded-md text-sm hover:bg-purple-700 disabled:opacity-50 whitespace-nowrap flex items-center"
                    >
                      {loadingBooks ? <Loader2 className="animate-spin" size={16} /> : "✨ 生成书单"}
                    </button>
                  </div>
                  
                  {bookList && (
                    <div className="mt-3 bg-purple-50 p-3 rounded-md border border-purple-100 animate-fadeIn">
                       <h5 className="font-bold text-purple-800 mb-2 flex items-center"><List size={14} className="mr-1"/> 推荐书单</h5>
                       <div className="text-sm whitespace-pre-wrap text-gray-700 leading-relaxed">
                         {bookList}
                       </div>
                    </div>
                  )}
                </div>
              </div>

              {/* Tool 2: 体系化 */}
              <div className="bg-white rounded-lg shadow border p-5">
                <div className="flex items-center mb-3 text-indigo-600">
                  <Layout className="mr-2" />
                  <h4 className="font-bold">2. 知识体系化 (Output)</h4>
                </div>
                <div className="text-sm text-gray-600 mb-3">
                  这是从「知道」到「胜任」的关键跨越。
                </div>
                <div className="bg-indigo-50 p-3 rounded text-sm text-indigo-800">
                  <strong>行动：</strong> 制作PPT图表。 <br/>
                  <strong>核心公式：</strong> 图表 = 构成要素 × 关系
                </div>
              </div>

              {/* Tool 3: 本质因数分解 + AI Factor Gen */}
              <div className="bg-white rounded-lg shadow border p-5">
                <div className="flex items-center justify-between mb-3 text-amber-600">
                  <div className="flex items-center">
                    <Lightbulb className="mr-2" />
                    <h4 className="font-bold">3. 本质因数分解 (Essence)</h4>
                  </div>
                  <button 
                    onClick={generateFactors}
                    disabled={loadingFactors}
                    className="text-xs bg-amber-100 text-amber-800 px-3 py-1 rounded-full hover:bg-amber-200 transition-colors flex items-center font-bold"
                  >
                     {loadingFactors ? <Loader2 className="animate-spin mr-1" size={12} /> : <Sparkles className="mr-1" size={12} />}
                     AI 帮你推导公式
                  </button>
                </div>
                <p className="text-sm text-gray-600 mb-4">
                  用一个乘法公式来表达你所学领域的本质。例如：<br/>
                  <span className="italic">工作成果 = 思维方式 × 热情 × 能力</span>
                </p>
                
                <div className="flex flex-col md:flex-row items-center gap-2 bg-gray-100 p-4 rounded-lg">
                  <input 
                    type="text" 
                    name="result"
                    value={factors.result}
                    onChange={handleFactorChange}
                    className="w-full md:w-1/4 p-2 border rounded text-center font-bold"
                    placeholder="例如: 顶级销售"
                  />
                  <span className="font-bold text-gray-500">=</span>
                  <input 
                    type="text" 
                    name="factor1"
                    value={factors.factor1}
                    onChange={handleFactorChange}
                    className="w-full md:w-1/4 p-2 border rounded text-center bg-white"
                    placeholder="要素A"
                  />
                  <span className="font-bold text-gray-500">×</span>
                  <input 
                    type="text" 
                    name="factor2"
                    value={factors.factor2}
                    onChange={handleFactorChange}
                    className="w-full md:w-1/4 p-2 border rounded text-center bg-white"
                    placeholder="要素B"
                  />
                  {/* Optional Factor 3 */}
                  <span className="font-bold text-gray-500 hidden md:inline">×</span>
                   <input 
                    type="text" 
                    name="factor3"
                    value={factors.factor3}
                    onChange={handleFactorChange}
                    className="w-full md:w-1/4 p-2 border rounded text-center hidden md:block bg-white"
                    placeholder="要素C"
                  />
                </div>
                <p className="text-xs text-gray-500 mt-2 text-center">
                  {loadingFactors ? 'AI 正在思考最完美的要素组合...' : '输入「结果」，点击右上角 AI 按钮自动生成'}
                </p>
              </div>
            </div>
          </div>
        );
      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 p-4 md:p-8 font-sans">
      <div className="max-w-3xl mx-auto bg-white rounded-2xl shadow-xl overflow-hidden">
        {/* Header */}
        <div className="bg-gradient-to-r from-blue-700 to-indigo-800 p-6 text-white relative overflow-hidden">
          <div className="absolute top-0 right-0 opacity-10 p-4">
             <Sparkles size={100} />
          </div>
          <h1 className="text-2xl md:text-3xl font-bold flex items-center relative z-10">
            <DollarSign className="mr-2 bg-yellow-400 text-blue-900 rounded-full p-1" size={32} />
            成人学习变现规划器
            <span className="ml-3 text-xs bg-white/20 px-2 py-1 rounded text-white border border-white/30 flex items-center">
              <Sparkles size={10} className="mr-1" /> Gemini AI Powered
            </span>
          </h1>
          <p className="mt-2 text-blue-100 opacity-90 relative z-10">
            从知识输入到商业价值输出的完整路径规划
          </p>
        </div>

        {/* Navigation */}
        <div className="flex border-b overflow-x-auto">
          <button
            onClick={() => setActiveTab('mindset')}
            className={`flex-1 min-w-[100px] py-4 text-center font-medium transition-colors ${
              activeTab === 'mindset' ? 'text-blue-700 border-b-2 border-blue-700 bg-blue-50' : 'text-gray-500 hover:text-gray-700'
            }`}
          >
            1. 基本思想
          </button>
          <button
            onClick={() => setActiveTab('goals')}
            className={`flex-1 min-w-[100px] py-4 text-center font-medium transition-colors ${
              activeTab === 'goals' ? 'text-blue-700 border-b-2 border-blue-700 bg-blue-50' : 'text-gray-500 hover:text-gray-700'
            }`}
          >
            2. 目标设定
          </button>
          <button
            onClick={() => setActiveTab('roadmap')}
            className={`flex-1 min-w-[100px] py-4 text-center font-medium transition-colors ${
              activeTab === 'roadmap' ? 'text-blue-700 border-b-2 border-blue-700 bg-blue-50' : 'text-gray-500 hover:text-gray-700'
            }`}
          >
            3. 阶段路径
          </button>
          <button
            onClick={() => setActiveTab('tools')}
            className={`flex-1 min-w-[100px] py-4 text-center font-medium transition-colors ${
              activeTab === 'tools' ? 'text-blue-700 border-b-2 border-blue-700 bg-blue-50' : 'text-gray-500 hover:text-gray-700'
            }`}
          >
            4. 变现工具
          </button>
        </div>

        {/* Content Area */}
        <div className="p-6 min-h-[400px]">
          {renderContent()}
        </div>

        {/* Footer */}
        <div className="bg-gray-100 p-4 text-center text-sm text-gray-500 border-t flex justify-center items-center">
          <GraduationCap size={16} className="mr-2" />
          记住：学习是手段而非目的。不为了学习而学习，要为了输出价值而学习。
        </div>
      </div>
    </div>
  );
};

export default AdultLearningPlanner;

