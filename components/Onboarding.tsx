import React, { useState } from 'react';
import { UserProfile, ZodiacSign } from '../types';
import { calculateSunSign } from '../services/astrologyService';
import { Sparkles, ArrowRight } from 'lucide-react';
import { motion } from 'framer-motion';

interface OnboardingProps {
  onComplete: (profile: UserProfile) => void;
}

export const Onboarding: React.FC<OnboardingProps> = ({ onComplete }) => {
  const [step, setStep] = useState(1);
  const [profile, setProfile] = useState<Partial<UserProfile>>({
    name: '',
    birthDate: '',
    birthTime: '',
    birthCity: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (profile.name && profile.birthDate && profile.birthTime && profile.birthCity) {
      const sunSign = calculateSunSign(profile.birthDate);
      onComplete({ ...profile, sunSign } as UserProfile);
    }
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen p-6 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-slate-900 via-slate-950 to-black">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-md"
      >
        <div className="text-center mb-8">
            <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-purple-500/10 mb-4 border border-purple-500/30 text-purple-300">
                <Sparkles size={32} />
            </div>
            <h1 className="text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-purple-200 to-pink-200">
                开启你的星途
            </h1>
            <p className="text-slate-400 mt-2">
                输入准确的出生信息，让 AI 解读宇宙赋予你的密码。
            </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6 bg-slate-900/50 backdrop-blur-md p-8 rounded-2xl border border-slate-800 shadow-2xl">
            <div className="space-y-4">
                <div>
                    <label className="block text-sm font-medium text-slate-400 mb-1">你的名字 / 昵称</label>
                    <input 
                        type="text" 
                        required
                        className="w-full bg-slate-800/50 border border-slate-700 rounded-lg p-3 text-slate-100 focus:outline-none focus:border-purple-500 focus:ring-1 focus:ring-purple-500 transition-colors placeholder-slate-600"
                        placeholder="例如：Alice"
                        value={profile.name}
                        onChange={(e) => setProfile({...profile, name: e.target.value})}
                    />
                </div>
                
                <div className="grid grid-cols-2 gap-4">
                    <div>
                        <label className="block text-sm font-medium text-slate-400 mb-1">出生日期</label>
                        <input 
                            type="date" 
                            required
                            className="w-full bg-slate-800/50 border border-slate-700 rounded-lg p-3 text-slate-100 focus:outline-none focus:border-purple-500 transition-colors"
                            value={profile.birthDate}
                            onChange={(e) => setProfile({...profile, birthDate: e.target.value})}
                        />
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-slate-400 mb-1">出生时间</label>
                        <input 
                            type="time" 
                            required
                            className="w-full bg-slate-800/50 border border-slate-700 rounded-lg p-3 text-slate-100 focus:outline-none focus:border-purple-500 transition-colors"
                            value={profile.birthTime}
                            onChange={(e) => setProfile({...profile, birthTime: e.target.value})}
                        />
                    </div>
                </div>

                <div>
                    <label className="block text-sm font-medium text-slate-400 mb-1">出生城市</label>
                    <input 
                        type="text" 
                        required
                        className="w-full bg-slate-800/50 border border-slate-700 rounded-lg p-3 text-slate-100 focus:outline-none focus:border-purple-500 placeholder-slate-600"
                        placeholder="例如：上海, 北京"
                        value={profile.birthCity}
                        onChange={(e) => setProfile({...profile, birthCity: e.target.value})}
                    />
                </div>
            </div>

            <button 
                type="submit"
                className="w-full bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-500 hover:to-indigo-500 text-white font-semibold py-4 rounded-xl shadow-lg shadow-purple-900/20 transition-all flex items-center justify-center gap-2 group"
            >
                <span>生成星盘档案</span>
                <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
            </button>
        </form>
      </motion.div>
    </div>
  );
};