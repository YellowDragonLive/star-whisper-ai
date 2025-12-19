import React, { useEffect, useState } from 'react';
import { UserProfile, HoroscopeData } from '../types';
import { generateDailyHoroscope } from '../services/geminiService';
import { Sun, Moon, Sparkles, TrendingUp, Heart, Briefcase, Zap } from 'lucide-react';
import { motion } from 'framer-motion';

interface DashboardProps {
  userProfile: UserProfile;
}

const ScoreCard = ({ label, score, icon: Icon, color }: { label: string, score: number, icon: any, color: string }) => (
    <div className="bg-slate-800/40 border border-slate-700/50 p-4 rounded-xl flex items-center gap-4">
        <div className={`p-3 rounded-lg ${color} bg-opacity-20 text-white`}>
            <Icon size={20} />
        </div>
        <div>
            <div className="text-slate-400 text-xs uppercase tracking-wider">{label}</div>
            <div className="text-2xl font-bold font-mono">{score}</div>
        </div>
        <div className="ml-auto">
            <div className="w-12 h-1 bg-slate-700 rounded-full overflow-hidden">
                <motion.div 
                  initial={{ width: 0 }} 
                  animate={{ width: `${score}%` }} 
                  transition={{ duration: 1, ease: "easeOut" }}
                  className={`h-full ${color.replace('bg-', 'bg-')}`} 
                />
            </div>
        </div>
    </div>
);

export const Dashboard: React.FC<DashboardProps> = ({ userProfile }) => {
  const [horoscope, setHoroscope] = useState<HoroscopeData | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchHoroscope = async () => {
      setLoading(true);
      const data = await generateDailyHoroscope(userProfile);
      setHoroscope(data);
      setLoading(false);
    };
    fetchHoroscope();
  }, [userProfile]);

  return (
    <div className="p-6 md:p-10 space-y-8 pb-24">
      {/* Header Profile */}
      <motion.div 
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex items-center justify-between"
      >
        <div>
            <h2 className="text-3xl font-bold text-slate-100">早安, {userProfile.name}</h2>
            <p className="text-slate-400 flex items-center gap-2 mt-1">
                <Sun size={16} className="text-yellow-500" />
                <span>太阳{userProfile.sunSign}</span>
                <span className="text-slate-600">•</span>
                <span>{userProfile.birthCity}</span>
            </p>
        </div>
        <div className="hidden md:block">
            <div className="w-12 h-12 rounded-full bg-gradient-to-br from-purple-500 to-indigo-600 flex items-center justify-center text-xl font-bold shadow-lg shadow-purple-500/20">
                {userProfile.sunSign?.substring(0, 1)}
            </div>
        </div>
      </motion.div>

      {loading ? (
        <div className="flex flex-col items-center justify-center h-64 space-y-4">
            <div className="animate-spin text-purple-500">
                <Sparkles size={32} />
            </div>
            <p className="text-slate-500 animate-pulse">正在解读今日星象...</p>
        </div>
      ) : horoscope ? (
        <>
           {/* Daily Summary */}
           <motion.div 
             initial={{ opacity: 0, scale: 0.95 }}
             animate={{ opacity: 1, scale: 1 }}
             className="bg-gradient-to-br from-purple-900/40 to-slate-900/40 border border-purple-500/20 p-6 rounded-2xl relative overflow-hidden"
           >
                <div className="absolute top-0 right-0 p-4 opacity-10">
                    <Sparkles size={100} />
                </div>
                <h3 className="text-lg font-semibold text-purple-200 mb-2 flex items-center gap-2">
                    <Sparkles size={18} /> 今日宇宙暗语
                </h3>
                <p className="text-xl md:text-2xl font-light leading-relaxed text-slate-100 italic">
                    "{horoscope.summary}"
                </p>
           </motion.div>

           {/* Scores Grid */}
           <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <ScoreCard 
                    label="综合运势" 
                    score={horoscope.overallScore} 
                    icon={TrendingUp} 
                    color="bg-blue-500" 
                />
                <ScoreCard 
                    label="爱情桃花" 
                    score={horoscope.loveScore} 
                    icon={Heart} 
                    color="bg-pink-500" 
                />
                <ScoreCard 
                    label="事业财富" 
                    score={horoscope.careerScore} 
                    icon={Briefcase} 
                    color="bg-amber-500" 
                />
           </div>

           {/* Advice & Lucky Items */}
           <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="bg-slate-900/50 border border-slate-800 p-6 rounded-2xl">
                    <h4 className="text-slate-300 font-medium mb-4 flex items-center gap-2">
                        <Zap size={18} className="text-yellow-400" /> 避雷指南 & 建议
                    </h4>
                    <p className="text-slate-400 leading-relaxed">
                        {horoscope.advice}
                    </p>
                </div>
                
                <div className="bg-slate-900/50 border border-slate-800 p-6 rounded-2xl flex flex-col justify-center">
                    <div className="flex justify-between items-center mb-4 border-b border-slate-800 pb-4">
                        <span className="text-slate-400">今日幸运色</span>
                        <span className="font-medium text-slate-200 flex items-center gap-2">
                            <div className="w-4 h-4 rounded-full bg-purple-500" style={{backgroundColor: horoscope.luckyColor === '黑色' ? '#333' : 'currentColor'}} />
                            {horoscope.luckyColor}
                        </span>
                    </div>
                    <div className="flex justify-between items-center">
                        <span className="text-slate-400">幸运数字</span>
                        <span className="font-mono text-xl text-purple-400 font-bold">{horoscope.luckyNumber}</span>
                    </div>
                </div>
           </div>
        </>
      ) : null}
    </div>
  );
};