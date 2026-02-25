/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useRef } from 'react';
import { 
  DraftingCompass, 
  ChevronRight, 
  CheckCircle2, 
  Search, 
  PhoneCall, 
  MessageSquare, 
  FileText, 
  ChevronUp,
  Database,
  Zap,
  BarChart3,
  LayoutGrid,
  ShieldCheck,
  Building2,
  Users,
  Target,
  Play,
  AlertCircle
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export default function App() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState(0);
  const containerRef = useRef<HTMLDivElement>(null);

  const sections = [
    { id: 'hero', label: '首页' },
    { id: 'architecture', label: '功能架构' },
    { id: 'pain-points', label: '面临痛点' },
    { id: 'positioning', label: '核心定位' },
    { id: 'video', label: '视频介绍' }
  ];

  useEffect(() => {
    const container = containerRef.current;
    const handleScroll = () => {
      if (container) {
        setIsScrolled(container.scrollTop > 50);
      }
    };
    
    if (container) {
      container.addEventListener('scroll', handleScroll);
    }
    
    // Intersection Observer for active section tracking
    const observerOptions = {
      root: container,
      rootMargin: '0px',
      threshold: 0.5
    };

    const observerCallback = (entries: IntersectionObserverEntry[]) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const index = sections.findIndex(s => s.id === entry.target.id);
          if (index !== -1) setActiveSection(index);
        }
      });
    };

    const observer = new IntersectionObserver(observerCallback, observerOptions);
    sections.forEach(section => {
      const el = document.getElementById(section.id);
      if (el) observer.observe(el);
    });

    return () => {
      if (container) {
        container.removeEventListener('scroll', handleScroll);
      }
      observer.disconnect();
    };
  }, []);

  const scrollToSection = (index: number) => {
    const section = document.getElementById(sections[index].id);
    if (section) {
      section.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const scrollToTop = () => {
    if (containerRef.current) {
      containerRef.current.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen bg-white selection:bg-primary/10 selection:text-primary">
      {/* Side Progress Indicator */}
      <div className="fixed right-6 top-1/2 -translate-y-1/2 z-50 hidden md:flex flex-col items-center gap-6">
        {sections.map((section, idx) => (
          <button
            key={section.id}
            onClick={() => scrollToSection(idx)}
            className="group relative flex items-center justify-end"
          >
            <span className={`absolute right-8 px-2 py-1 rounded bg-slate-900 text-white text-[10px] font-bold whitespace-nowrap opacity-0 group-hover:opacity-100 transition-all duration-300 translate-x-2 group-hover:translate-x-0 pointer-events-none`}>
              {section.label}
            </span>
            <div className={`w-2.5 h-2.5 rounded-full transition-all duration-500 border-2 ${
              activeSection === idx 
                ? 'bg-primary border-primary scale-125 shadow-[0_0_10px_rgba(59,130,246,0.5)]' 
                : 'bg-transparent border-slate-300 hover:border-primary'
            }`} />
          </button>
        ))}
      </div>

      {/* Header */}
      <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        isScrolled || activeSection > 0 ? 'bg-white/80 backdrop-blur-md shadow-sm py-3' : 'bg-transparent py-6'
      }`}>
        <div className="content-container flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className={`w-10 h-10 rounded-lg flex items-center justify-center transition-all duration-500 ${
              isScrolled || activeSection > 0 ? 'bg-primary text-white' : 'bg-white/10 text-white backdrop-blur-sm'
            }`}>
              <DraftingCompass size={24} />
            </div>
            <div>
              <div className={`text-xl font-bold tracking-tight transition-colors duration-500 ${
                isScrolled || activeSection > 0 ? 'text-slate-900' : 'text-white'
              }`}>泰州智慧大院</div>
              <div className={`text-[10px] uppercase tracking-widest font-bold leading-none transition-colors duration-500 ${
                isScrolled || activeSection > 0 ? 'text-primary' : 'text-blue-300'
              }`}>Smart Compound</div>
            </div>
          </div>
          <nav className="hidden xl:flex items-center gap-8">
            {['首页', '功能架构', '功能体验', '系统体验', '技术支撑', '品牌案例'].map((item, idx) => (
              <a 
                key={item} 
                href="#" 
                onClick={(e) => {
                  e.preventDefault();
                  scrollToSection(idx);
                }}
                className={`transition-all duration-500 text-sm font-medium hover:text-primary ${
                  isScrolled || activeSection > 0 ? 'text-slate-700' : 'text-white/80 hover:text-white'
                }`}
              >
                {item}
              </a>
            ))}
          </nav>
        </div>
      </header>

      <main ref={containerRef} className="h-screen overflow-y-auto snap-y snap-mandatory scroll-smooth">
        {/* Hero Section */}
        <section id="hero" className="relative hero-gradient h-screen snap-start flex items-center overflow-hidden">
        <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-primary/20 blur-[120px] rounded-full translate-x-1/2 -translate-y-1/2"></div>
        <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-purple-600/10 blur-[100px] rounded-full -translate-x-1/2 translate-y-1/2"></div>
        
        <div className="content-container w-full grid lg:grid-cols-2 gap-16 relative z-10 py-20">
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="flex flex-col justify-center text-white"
          >
            <h1 className="text-5xl lg:text-[56px] font-bold leading-[1.15] mb-8">
              助力泰州智慧大院<br/>
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-indigo-300">数字化转型</span>
            </h1>
            <p className="text-lg text-slate-300 mb-10 max-w-xl leading-relaxed">
              打造全国领先的数字化管理标杆，通过“三全两高一大”目标，实现园区管理全流程、全要素、全周期的闭环管控。
            </p>
            <div className="flex flex-wrap gap-x-8 gap-y-4 mb-12">
              {['数字化运营', '提升内控水平', '提高服务效率'].map((feature) => (
                <div key={feature} className="flex items-center gap-2.5">
                  <CheckCircle2 size={18} className="text-blue-400" />
                  <span className="text-base text-slate-100 font-medium">{feature}</span>
                </div>
              ))}
            </div>
            <div className="flex flex-wrap gap-5">
              <button className="bg-white text-primary px-10 py-4 rounded-lg text-lg font-bold hover:bg-slate-100 transition-all flex items-center gap-2 shadow-xl active:scale-95">
                申请试用 <ChevronRight size={20} />
              </button>
              <button className="glass-panel text-white px-10 py-4 rounded-lg text-lg font-bold hover:bg-white/10 transition-all border border-white/20 active:scale-95">
                了解详情
              </button>
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 0.2 }}
            className="relative hidden lg:flex items-center justify-center h-[500px]"
          >
            <div className="relative w-full h-full">
              {/* Floating Panels */}
              <div className="absolute top-[5%] left-1/2 -translate-x-1/2 w-[320px] h-[80px] glass-panel rounded-full flex items-center justify-center border-blue-400/30 animate-float shadow-2xl" style={{ animationDelay: '0s' }}>
                <div className="text-center">
                  <div className="text-blue-400 font-bold text-base">智慧管理层</div>
                  <div className="text-xs text-slate-400">大屏指挥 · 决策支持</div>
                </div>
              </div>
              
              <div className="absolute top-[40%] left-1/2 -translate-x-1/2 w-[440px] h-[110px] glass-panel rounded-full flex items-center justify-center border-indigo-400/30 animate-float shadow-2xl" style={{ animationDelay: '1s' }}>
                <div className="text-center">
                  <div className="text-indigo-300 font-bold text-base">数字化业务层</div>
                  <div className="text-xs text-slate-400">智慧办公 · 物业 · 安防 · 能耗</div>
                </div>
              </div>
              
              <div className="absolute bottom-[5%] left-1/2 -translate-x-1/2 w-[520px] h-[130px] glass-panel rounded-full flex items-center justify-center border-slate-500/20 animate-float shadow-2xl" style={{ animationDelay: '2s' }}>
                <div className="text-center">
                  <div className="text-slate-400 font-bold text-base">新基建底层</div>
                  <div className="text-xs text-slate-500">5G · 物联网 · 数据中台 · 云计算</div>
                </div>
              </div>

              {/* Connecting Lines */}
              <svg className="absolute inset-0 w-full h-full pointer-events-none opacity-20" viewBox="0 0 500 450">
                <path d="M250,120 L250,180" fill="none" stroke="white" strokeDasharray="4 4" strokeWidth="1.5" />
                <path d="M250,300 L250,360" fill="none" stroke="white" strokeDasharray="4 4" strokeWidth="1.5" />
              </svg>
            </div>

            <div className="absolute top-0 right-0 glass-panel px-4 py-2 rounded-full text-xs text-slate-300 border border-blue-500/30 flex items-center gap-2.5">
              <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse shadow-[0_0_8px_rgba(34,197,94,0.6)]"></span>
              实时数据同步中
            </div>
          </motion.div>
        </div>
      </section>

      {/* Functional Architecture Section (功能架构) */}
      <section id="architecture" className="h-screen snap-start py-20 bg-slate-50 flex items-center overflow-hidden">
        <div className="content-container w-full">
          <div className="text-center mb-10">
            <motion.h2 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-3xl font-bold text-slate-900 mb-4"
            >
              泰州智慧大院 · 整体功能架构
            </motion.h2>
            <p className="text-slate-500 max-w-3xl mx-auto text-sm">
              泰州智慧大院提供覆盖组织管理、流程审批、资产管理、安防监控、能耗监测等全面管理应用，底层提供AI数智大脑+低代码平台，可随需构建智能化的办公、管理、服务场景。
            </p>
          </div>

          <div className="max-w-6xl mx-auto">
            {/* Main Header Bar */}
            <div className="bg-primary text-white py-3 px-6 rounded-t-xl text-center font-bold text-lg shadow-lg">
              泰州智慧大院 - 数字化管理平台
            </div>

            <div className="bg-white border border-slate-200 rounded-b-xl shadow-xl overflow-hidden p-6 space-y-4">
              {/* Layer 1: Portal */}
              <div className="flex gap-4">
                <div className="w-24 bg-emerald-500 text-white flex items-center justify-center text-center p-2 rounded-lg text-xs font-bold leading-tight">
                  前端-<br/>门户中心
                </div>
                <div className="flex-1 grid grid-cols-6 gap-3">
                  {['管理首页', '业务看板', '移动APP', '小程序', '大屏指挥', 'PC端一体化'].map(item => (
                    <div key={item} className="border border-emerald-100 bg-emerald-50/30 py-3 rounded flex items-center justify-center text-[11px] font-medium text-emerald-700">
                      {item}
                    </div>
                  ))}
                </div>
              </div>

              {/* Layer 2: Application */}
              <div className="flex gap-4">
                <div className="w-24 bg-blue-600 text-white flex items-center justify-center text-center p-2 rounded-lg text-xs font-bold leading-tight">
                  中台-<br/>应用中心
                </div>
                <div className="flex-1 grid grid-cols-4 gap-4">
                  {/* Sub-modules */}
                  <div className="col-span-1 space-y-3">
                    <div className="bg-blue-50/50 p-3 rounded-lg border border-blue-100">
                      <div className="text-[10px] font-bold text-blue-600 mb-2 border-b border-blue-100 pb-1">基础数据</div>
                      <div className="grid grid-cols-2 gap-1.5">
                        {['组织管理', '人员档案', '权限控制', '资产台账'].map(s => (
                          <div key={s} className="bg-white py-1.5 rounded border border-slate-100 text-[10px] text-center text-slate-600">{s}</div>
                        ))}
                      </div>
                    </div>
                    <div className="bg-blue-50/50 p-3 rounded-lg border border-blue-100">
                      <div className="text-[10px] font-bold text-blue-600 mb-2 border-b border-blue-100 pb-1">智慧办公</div>
                      <div className="grid grid-cols-2 gap-1.5">
                        {['公文流转', '会议管理', '日程共享', '知识库'].map(s => (
                          <div key={s} className="bg-white py-1.5 rounded border border-slate-100 text-[10px] text-center text-slate-600">{s}</div>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div className="col-span-2 space-y-3">
                    <div className="bg-blue-50/50 p-3 rounded-lg border border-blue-100 h-full">
                      <div className="text-[10px] font-bold text-blue-600 mb-2 border-b border-blue-100 pb-1">核心业务管理</div>
                      <div className="grid grid-cols-3 gap-2">
                        {[
                          '资产全生命周期', '物业报修处理', '安防巡检系统', 
                          '能耗实时监测', '访客预约系统', '车辆出入管理',
                          '环境品质监控', '设施设备维保', '合同管理系统',
                          '财务收支管控', '采购供应协同', '食堂消费管理'
                        ].map(s => (
                          <div key={s} className="bg-white py-2.5 rounded border border-slate-100 text-[10px] text-center text-slate-600 flex items-center justify-center px-1">
                            {s}
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div className="col-span-1 space-y-3">
                    <div className="bg-blue-50/50 p-3 rounded-lg border border-blue-100">
                      <div className="text-[10px] font-bold text-blue-600 mb-2 border-b border-blue-100 pb-1">决策分析</div>
                      <div className="grid grid-cols-2 gap-1.5">
                        {['运行周报', '能耗分析', '资产盘点', '满意度调查'].map(s => (
                          <div key={s} className="bg-white py-1.5 rounded border border-slate-100 text-[10px] text-center text-slate-600">{s}</div>
                        ))}
                      </div>
                    </div>
                    <div className="bg-blue-50/50 p-3 rounded-lg border border-blue-100">
                      <div className="text-[10px] font-bold text-blue-600 mb-2 border-b border-blue-100 pb-1">服务体系</div>
                      <div className="grid grid-cols-2 gap-1.5">
                        {['投诉建议', '问卷调查', '通知公告', '便民服务'].map(s => (
                          <div key={s} className="bg-white py-1.5 rounded border border-slate-100 text-[10px] text-center text-slate-600">{s}</div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Layer 3: Engine */}
              <div className="flex gap-4">
                <div className="w-24 bg-slate-700 text-white flex items-center justify-center text-center p-2 rounded-lg text-xs font-bold leading-tight">
                  后台-<br/>引擎中心
                </div>
                <div className="flex-1 flex gap-4">
                  <div className="flex-1 grid grid-cols-5 gap-2 bg-slate-50 p-3 rounded-lg border border-slate-200">
                    {['表单引擎', '流程引擎', '页面设计', '规则引擎', '业务组件', '权限引擎', '报表引擎', '集成中心', '语音助手', '多语言'].map(s => (
                      <div key={s} className="bg-white py-2 rounded border border-slate-100 text-[10px] text-center text-slate-500">{s}</div>
                    ))}
                  </div>
                  <div className="w-32 bg-indigo-600 text-white rounded-lg flex flex-col items-center justify-center p-2 shadow-lg text-center">
                    <div className="text-[10px] font-bold mb-1">智慧大院</div>
                    <div className="text-xs font-black">AI 智能体</div>
                  </div>
                  <div className="w-40 border-2 border-dashed border-indigo-200 rounded-lg p-2 flex flex-col gap-2">
                    <div className="text-[9px] font-bold text-indigo-400 text-center uppercase">外部系统集成</div>
                    <div className="grid grid-cols-2 gap-1.5">
                      {['HR系统', '财务系统', 'OA系统', 'ERP系统'].map(s => (
                        <div key={s} className="bg-indigo-50 py-1 rounded text-[9px] text-center text-indigo-600 font-medium">{s}</div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

        {/* Pain Points Section (面临的痛点) */}
        <section id="pain-points" className="h-screen snap-start py-24 bg-slate-50 flex items-center overflow-hidden">
          <div className="content-container w-full">
          <div className="text-center mb-20">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-red-50 text-red-600 text-xs font-bold uppercase tracking-wider mb-4 border border-red-100"
            >
              <AlertCircle size={14} /> 面临的痛点
            </motion.div>
            <motion.h2 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="text-4xl font-bold text-slate-900 mb-6"
            >
              数字化转型面临的严峻挑战
            </motion.h2>
            <div className="w-16 h-1.5 bg-primary mx-auto mb-8 rounded-full"></div>
            <p className="text-slate-500 max-w-2xl mx-auto text-lg leading-relaxed">
              打破传统束缚，解决六大核心难题，助力泰州智慧大院实现从“经验驱动”到“数据驱动”的跨越式发展。
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                title: '信息孤岛现象',
                desc: '部门间系统不互通，数据难以实时共享，导致流程流转缓慢，管理成本居高不下。',
                icon: <Database className="text-red-500" size={28} />,
                bg: 'bg-red-50'
              },
              {
                title: '运营效率低下',
                desc: '大量事务性工作依赖人工处理，缺乏自动化管理手段，无法应对爆发式业务增长需求。',
                icon: <Zap className="text-orange-500" size={28} />,
                bg: 'bg-orange-50'
              },
              {
                title: '缺乏决策依据',
                desc: '数据质量参差不齐，难以形成有效的资产画像和运营洞察，决策往往依赖经验而非事实。',
                icon: <BarChart3 className="text-amber-500" size={28} />,
                bg: 'bg-amber-50'
              }
            ].map((challenge, idx) => (
              <motion.div 
                key={challenge.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.2 }}
                className="p-10 rounded-2xl border border-slate-200 hover:border-red-200 transition-all group bg-white hover:shadow-2xl hover:shadow-red-500/5"
              >
                <div className={`w-14 h-14 ${challenge.bg} rounded-xl flex items-center justify-center mb-8 group-hover:scale-110 transition-transform`}>
                  {challenge.icon}
                </div>
                <h3 className="text-xl font-bold mb-4 text-slate-900">{challenge.title}</h3>
                <p className="text-slate-500 leading-relaxed text-base">
                  {challenge.desc}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

        {/* Product Positioning Section (产品核心定位) */}
        <section id="positioning" className="h-screen snap-start py-24 bg-white flex items-center overflow-hidden">
          <div className="content-container w-full">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-blue-50 text-blue-600 text-xs font-bold uppercase tracking-wider mb-6 border border-blue-100">
                <Target size={14} /> 产品核心定位
              </div>
              <h2 className="text-4xl font-bold text-slate-900 mb-8 leading-tight">
                打造全国领先的<br/>
                <span className="text-primary">智慧化园区管理大脑</span>
              </h2>
              <p className="text-slate-500 text-lg mb-10 leading-relaxed">
                泰州智慧大院定位为“数字化转型门户”，通过整合物联网、大数据与AI技术，构建一个全感知、全联接、全场景的智慧管理体系。
              </p>
              
              <div className="space-y-6">
                {[
                  { title: '统一管理平台', desc: '打破系统壁垒，实现办公、物业、安防的一体化管控。' },
                  { title: '数据智能中枢', desc: '实时汇聚园区全量数据，为精准决策提供有力支撑。' },
                  { title: '高效服务体系', desc: '以人为本，通过数字化手段提升入驻单位与员工的满意度。' }
                ].map((item, idx) => (
                  <div key={idx} className="flex gap-4">
                    <div className="flex-shrink-0 w-6 h-6 rounded-full bg-primary/10 flex items-center justify-center mt-1">
                      <div className="w-2 h-2 rounded-full bg-primary"></div>
                    </div>
                    <div>
                      <h4 className="font-bold text-slate-900 mb-1">{item.title}</h4>
                      <p className="text-slate-500 text-sm">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, x: 40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="relative"
            >
              <div className="aspect-square rounded-3xl overflow-hidden shadow-2xl relative">
                <img 
                  src="https://picsum.photos/seed/tech-center/800/800" 
                  alt="Product Positioning" 
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900/60 to-transparent"></div>
                <div className="absolute bottom-8 left-8 right-8">
                  <div className="glass-panel p-6 rounded-2xl border-white/20">
                    <div className="text-white font-bold text-xl mb-2">数字化转型标杆</div>
                    <div className="text-white/70 text-sm">助力泰州智慧大院实现管理效能提升 40% 以上</div>
                  </div>
                </div>
              </div>
              {/* Decorative elements */}
              <div className="absolute -top-6 -right-6 w-32 h-32 bg-primary/10 rounded-full blur-2xl"></div>
              <div className="absolute -bottom-6 -left-6 w-40 h-40 bg-blue-400/10 rounded-full blur-3xl"></div>
            </motion.div>
          </div>
        </div>
      </section>

        {/* Video Introduction Section (产品视频介绍) */}
        <section id="video" className="h-screen snap-start py-24 bg-slate-900 text-white flex items-center overflow-hidden relative">
          <div className="content-container w-full relative z-10">
          <div className="text-center mb-16">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 text-blue-300 text-xs font-bold uppercase tracking-wider mb-4 border border-white/10"
            >
              <Play size={14} fill="currentColor" /> 产品视频介绍
            </motion.div>
            <motion.h2 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="text-4xl font-bold mb-6"
            >
              三分钟带您领略智慧大院魅力
            </motion.h2>
            <p className="text-slate-400 max-w-2xl mx-auto text-lg">
              通过沉浸式视频演示，全方位展示泰州智慧大院数字化转型后的核心场景与管理优势。
            </p>
          </div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="max-w-5xl mx-auto relative group"
          >
            <div className="aspect-video rounded-3xl overflow-hidden bg-slate-800 shadow-2xl border border-white/10 relative">
              <img 
                src="https://picsum.photos/seed/video-thumb/1280/720" 
                alt="Video Thumbnail" 
                className="w-full h-full object-cover opacity-60 group-hover:scale-105 transition-transform duration-700"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 flex items-center justify-center">
                <motion.button
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                  className="w-24 h-24 bg-primary text-white rounded-full flex items-center justify-center shadow-2xl shadow-primary/40 group-hover:bg-blue-500 transition-colors"
                >
                  <Play size={40} fill="currentColor" className="ml-2" />
                </motion.button>
              </div>
              
              <div className="absolute bottom-0 left-0 right-0 p-8 bg-gradient-to-t from-slate-900 to-transparent">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-full bg-white/10 flex items-center justify-center backdrop-blur">
                      <Users size={20} />
                    </div>
                    <div>
                      <div className="font-bold">泰州智慧大院：数字化转型之路</div>
                      <div className="text-xs text-slate-400">发布日期：2026年2月</div>
                    </div>
                  </div>
                  <div className="px-4 py-2 rounded-lg bg-white/10 backdrop-blur text-sm font-medium border border-white/10">
                    高清 4K
                  </div>
                </div>
              </div>
            </div>
            
            {/* Decorative glow */}
            <div className="absolute -inset-4 bg-primary/20 blur-3xl rounded-[40px] -z-10 group-hover:bg-primary/30 transition-colors"></div>
          </motion.div>
          <footer className="absolute bottom-0 left-0 right-0 bg-black/20 backdrop-blur-sm text-slate-400 py-8">
            <div className="content-container flex flex-col md:flex-row items-center justify-between gap-4">
              <div className="flex items-center gap-2 opacity-50">
                <DraftingCompass size={16} />
                <span className="font-bold text-white text-sm">泰州智慧大院</span>
              </div>
              <p className="text-xs">© 2026 泰州智慧大院 版权所有</p>
              <div className="flex gap-6 text-[10px]">
                <a href="#" className="hover:text-white transition-colors">隐私政策</a>
                <a href="#" className="hover:text-white transition-colors">服务条款</a>
                <a href="#" className="hover:text-white transition-colors">联系我们</a>
              </div>
            </div>
          </footer>
        </div>
      </section>
    </main>

    {/* Floating Sidebar */}
    <div className="fixed right-8 top-1/2 -translate-y-1/2 z-40 flex flex-col gap-3">
      <motion.div 
        whileHover={{ scale: 1.05 }}
        className="w-16 h-24 bg-primary rounded-2xl flex flex-col items-center justify-center text-white cursor-pointer shadow-2xl shadow-primary/30"
      >
        <MessageSquare size={28} />
        <span className="text-[10px] font-bold mt-2">在线客服</span>
      </motion.div>
      <div className="w-16 bg-white rounded-2xl p-3 flex flex-col gap-6 items-center shadow-2xl border border-slate-100">
        <div className="flex flex-col items-center gap-1.5 cursor-pointer group">
          <PhoneCall size={22} className="text-slate-400 group-hover:text-primary transition-colors" />
          <span className="text-[10px] text-slate-500 font-medium">电话咨询</span>
        </div>
        <div className="w-10 h-px bg-slate-100"></div>
        <div className="flex flex-col items-center gap-1.5 cursor-pointer group">
          <FileText size={22} className="text-slate-400 group-hover:text-primary transition-colors" />
          <span className="text-[10px] text-slate-500 font-medium">产品体验</span>
        </div>
      </div>
    </div>

    {/* Scroll To Top */}
    <AnimatePresence>
      {isScrolled && (
        <motion.button 
          initial={{ opacity: 0, scale: 0.5 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.5 }}
          onClick={scrollToTop}
          className="fixed bottom-8 right-8 w-12 h-12 bg-white shadow-2xl rounded-full flex items-center justify-center text-slate-400 hover:text-primary transition-colors border border-slate-100 z-50 active:scale-90"
        >
          <ChevronUp size={24} />
        </motion.button>
      )}
    </AnimatePresence>
  </div>
);
}
