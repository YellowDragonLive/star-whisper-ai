import React, { useState } from 'react';
import { UserProfile, ZodiacSign } from '../types';
import { analyzeSynastry } from '../services/geminiService';
import { calculateSunSign } from '../services/astrologyService';
import { Heart, Loader2, UserPlus, Sparkles } from 'lucide-react';
import { motion } from 'framer-motion';

interface SynastryProps {
  userProfile: UserProfile;
}

export const Synastry: React.FC<SynastryProps> = ({ userProfile }) => {
  const [partner, setPartner] = useState<Partial<UserProfile>>({
    name: '',
    birthDate: '',
    birthTime: '',
    birthCity: ''
  });
  const [result, setResult] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const handleAnalyze = async (e: React.FormEvent) => {
    e.preventDefault();
    if (partner.name && partner.birthDate && partner.birthTime) {
      setLoading(true);
      const partnerProfile = {
        ...partner,
        sunSign: calculateSunSign(partner.birthDate as string)
      } as UserProfile;

      const analysis = await analyzeSynastry(userProfile, partnerProfile);
      setResult(analysis);
      setLoading(false);
    }
  };

  return (
    <div className="p-6 md:p-10 pb-24 max-w-3xl mx-auto">
        <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center mb-10"
        >
            <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-pink-500/10 mb-4 border border-pink-500/30 text-pink-400">
                <Heart size={32} />
            </div>
            <h2 className="text-3xl font-bold text-slate-100">星盘合盘</h2>
            <p className="text-slate-400 mt-2">输入TA的信息，看看宇宙如何评价你们的羁绊。</p>
        </motion.div>

        {!result ? (
             <motion.form 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                onSubmit={handleAnalyze} 
                className="bg-slate-900/50 backdrop-blur-md p-6 md:p-8 rounded-2xl border border-slate-800 shadow-xl space-y-6"
             >
                <div className="flex items-center gap-4 border-b border-slate-800 pb-4 mb-4">
                    <div className="w-10 h-10 rounded-full bg-purple-600 flex items-center justify-center font-bold">
                        {userProfile.name[0]}
                    </div>
                    <div>
                        <div className="text-sm text-slate-400">咨询者</div>
                        <div className="font-medium">{userProfile.name} ({userProfile.sunSign})</div>
                    </div>
                </div>
                
                <div className="space-y-4">
                    <h3 className="text-slate-300 font-medium flex items-center gap-2">
                        <UserPlus size={18} /> 对方信息
                    </h3>
                    <div>
                        <label className="block text-sm text-slate-400 mb-1">TA的名字</label>
                        <input 
                            type="text" required
                            className="w-full bg-slate-800 border border-slate-700 rounded-lg p-3 text-slate-100 focus:border-pink-500 focus:outline-none"
                            value={partner.name}
                            onChange={e => setPartner({...partner, name: e.target.value})}
                        />
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                        <div>
                            <label className="block text-sm text-slate-400 mb-1">出生日期</label>
                            <input 
                                type="date" required
                                className="w-full bg-slate-800 border border-slate-700 rounded-lg p-3 text-slate-100 focus:border-pink-500 focus:outline-none"
                                value={partner.birthDate}
                                onChange={e => setPartner({...partner, birthDate: e.target.value})}
                            />
                        </div>
                         <div>
                            <label className="block text-sm text-slate-400 mb-1">出生时间</label>
                            <input 
                                type="time" required
                                className="w-full bg-slate-800 border border-slate-700 rounded-lg p-3 text-slate-100 focus:border-pink-500 focus:outline-none"
                                value={partner.birthTime}
                                onChange={e => setPartner({...partner, birthTime: e.target.value})}
                            />
                        </div>
                    </div>
                     <div>
                        <label className="block text-sm text-slate-400 mb-1">出生城市</label>
                        <input 
                            type="text" required
                            className="w-full bg-slate-800 border border-slate-700 rounded-lg p-3 text-slate-100 focus:border-pink-500 focus:outline-none"
                            value={partner.birthCity}
                            onChange={e => setPartner({...partner, birthCity: e.target.value})}
                        />
                    </div>
                </div>

                <button 
                    type="submit" 
                    disabled={loading}
                    className="w-full bg-gradient-to-r from-pink-600 to-rose-600 hover:from-pink-500 hover:to-rose-500 text-white font-semibold py-4 rounded-xl shadow-lg shadow-pink-900/20 transition-all flex items-center justify-center gap-2 disabled:opacity-50"
                >
                    {loading ? <Loader2 className="animate-spin" /> : <><Sparkles size={18} /> <span>开始合盘</span></>}
                </button>
             </motion.form>
        ) : (
            <motion.div 
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="bg-slate-900/60 border border-pink-500/20 p-8 rounded-2xl relative"
            >
                <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-pink-600 text-white px-4 py-1 rounded-full text-sm font-bold shadow-lg">
                    分析报告
                </div>
                <div className="prose prose-invert prose-pink max-w-none">
                     <div className="whitespace-pre-wrap leading-relaxed text-slate-200">
                        {result}
                     </div>
                </div>
                <button 
                    onClick={() => setResult(null)}
                    className="mt-8 w-full py-3 border border-slate-700 rounded-xl text-slate-400 hover:bg-slate-800 hover:text-white transition-colors"
                >
                    测试另一位
                </button>
            </motion.div>
        )}
    </div>
  );
};