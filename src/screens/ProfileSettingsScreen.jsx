import React, { useState } from 'react';
import {
  Volume2,
  Trash2,
  CheckCircle2,
  Save
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { MAHARASHTRA_DISTRICTS } from '../data/schemes';

export default function ProfileSettingsScreen() {
  const {
    userProfile,
    updateUserProfile,
    resetAllData,
    speakCustomText,
    t
  } = useApp();

  const [savedNotice, setSavedNotice] = useState(false);
  const p = t.screens.profile;

  const handleSave = (e) => {
    e.preventDefault();
    setSavedNotice(true);
    setTimeout(() => setSavedNotice(false), 2500);
  };

  const handleTestAudio = () => {
    speakCustomText('नमस्कार! मी स्कीमसाथी आहे. ही ध्वनी वाचनाची चाचणी आहे.');
  };

  const handleResetConfirm = () => {
    if (window.confirm('आपणास सर्व स्थानिक जतन माहिती व योजना पूर्ववत करायच्या आहेत का?')) {
      resetAllData();
    }
  };

  return (
    <div className="max-w-2xl mx-auto space-y-5">
      {/* Title */}
      <div className="bg-white rounded-lg p-5 border border-slate-300">
        <h2 className="text-xl sm:text-2xl font-bold text-slate-900 tracking-tight">
          {p.title}
        </h2>
        <p className="text-xs sm:text-sm text-slate-600 mt-1">
          {p.subtitle}
        </p>
      </div>

      {savedNotice && (
        <div className="p-3 bg-emerald-50 border border-emerald-300 text-emerald-900 rounded text-xs font-semibold flex items-center gap-2">
          <CheckCircle2 className="w-4 h-4 text-emerald-700" />
          <span>{p.savedSuccess}</span>
        </div>
      )}

      {/* 1. User Information Card */}
      <div className="bg-white rounded-lg p-5 sm:p-6 border border-slate-300 space-y-4">
        <h3 className="font-bold text-slate-900 text-sm pb-2 border-b border-slate-200">
          {p.userSection}
        </h3>

        <form onSubmit={handleSave} className="space-y-4 text-xs sm:text-sm">
          <div>
            <label className="block font-semibold text-slate-800 mb-1">
              नागरिक / शेतकरी नाव:
            </label>
            <input
              type="text"
              value={userProfile.name}
              onChange={(e) => updateUserProfile({ name: e.target.value })}
              className="w-full px-3 py-2 bg-white border border-slate-300 rounded font-medium text-slate-900 focus:outline-none focus:ring-2 focus:ring-emerald-700"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block font-semibold text-slate-800 mb-1">
                राज्य:
              </label>
              <input
                type="text"
                disabled
                value={userProfile.state}
                className="w-full px-3 py-2 bg-slate-100 border border-slate-300 rounded font-medium text-slate-600 cursor-not-allowed"
              />
            </div>

            <div>
              <label className="block font-semibold text-slate-800 mb-1">
                जिल्हा:
              </label>
              <select
                value={userProfile.district}
                onChange={(e) => updateUserProfile({ district: e.target.value })}
                className="w-full px-3 py-2 bg-white border border-slate-300 rounded font-medium text-slate-900 focus:outline-none focus:ring-2 focus:ring-emerald-700"
              >
                {MAHARASHTRA_DISTRICTS.map((dist) => (
                  <option key={dist} value={dist}>
                    {dist}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block font-semibold text-slate-800 mb-1">
                व्यवसाय / शेतकरी प्रकार:
              </label>
              <input
                type="text"
                value={userProfile.occupation}
                onChange={(e) => updateUserProfile({ occupation: e.target.value })}
                className="w-full px-3 py-2 bg-white border border-slate-300 rounded font-medium text-slate-900 focus:outline-none focus:ring-2 focus:ring-emerald-700"
              />
            </div>

            <div>
              <label className="block font-semibold text-slate-800 mb-1">
                जमीन धारणा क्षेत्र:
              </label>
              <input
                type="text"
                value={userProfile.landSize}
                onChange={(e) => updateUserProfile({ landSize: e.target.value })}
                className="w-full px-3 py-2 bg-white border border-slate-300 rounded font-medium text-slate-900 focus:outline-none focus:ring-2 focus:ring-emerald-700"
              />
            </div>
          </div>

          <button
            type="submit"
            className="flex items-center gap-1.5 px-4 py-2 bg-[#14532d] hover:bg-[#166534] text-white font-bold rounded text-xs transition-colors"
          >
            <Save className="w-3.5 h-3.5" />
            <span>माहिती जतन करा</span>
          </button>
        </form>
      </div>

      {/* 2. Audio & Speech Settings Card */}
      <div className="bg-white rounded-lg p-5 sm:p-6 border border-slate-300 space-y-4">
        <div className="flex items-center justify-between pb-2 border-b border-slate-200">
          <h3 className="font-bold text-slate-900 text-sm">
            {p.audioSection}
          </h3>

          <button
            onClick={handleTestAudio}
            className="flex items-center gap-1 text-xs text-emerald-800 hover:underline font-semibold"
          >
            <Volume2 className="w-3.5 h-3.5" />
            <span>आवाज तपासा</span>
          </button>
        </div>

        {/* Speed Slider */}
        <div className="space-y-1">
          <div className="flex items-center justify-between text-xs font-semibold text-slate-800">
            <span>{p.speed}</span>
            <span className="text-emerald-900 font-bold">
              {userProfile.speechRate || 0.95}x
            </span>
          </div>
          <input
            type="range"
            min="0.7"
            max="1.4"
            step="0.05"
            value={userProfile.speechRate || 0.95}
            onChange={(e) =>
              updateUserProfile({ speechRate: parseFloat(e.target.value) })
            }
            className="w-full accent-emerald-800 cursor-pointer"
          />
        </div>

        {/* Pitch Slider */}
        <div className="space-y-1">
          <div className="flex items-center justify-between text-xs font-semibold text-slate-800">
            <span>{p.pitch}</span>
            <span className="text-emerald-900 font-bold">
              {userProfile.speechPitch || 1.0}
            </span>
          </div>
          <input
            type="range"
            min="0.8"
            max="1.4"
            step="0.05"
            value={userProfile.speechPitch || 1.0}
            onChange={(e) =>
              updateUserProfile({ speechPitch: parseFloat(e.target.value) })
            }
            className="w-full accent-emerald-800 cursor-pointer"
          />
        </div>

        {/* Auto voice answers toggle */}
        <div className="pt-2 flex items-center justify-between gap-3 border-t border-slate-200">
          <div>
            <span className="text-xs font-bold text-slate-900 block">
              {p.ttsToggle}
            </span>
            <p className="text-[11px] text-slate-500">
              प्रश्न विचारल्यानंतर थेट ध्वनी वाचन सुरू होईल
            </p>
          </div>
          <button
            type="button"
            onClick={() =>
              updateUserProfile({ autoAudio: !userProfile.autoAudio })
            }
            className={`w-11 h-6 rounded-full transition-colors relative p-0.5 ${
              userProfile.autoAudio ? 'bg-[#14532d]' : 'bg-slate-300'
            }`}
          >
            <span
              className={`block w-5 h-5 rounded-full bg-white shadow-sm transition-transform ${
                userProfile.autoAudio ? 'translate-x-5' : 'translate-x-0'
              }`}
            />
          </button>
        </div>
      </div>

      {/* 3. Reset Data */}
      <div className="bg-slate-100 rounded-lg p-4 border border-slate-300 flex items-center justify-between gap-4">
        <div>
          <h4 className="text-xs font-bold text-slate-900">
            {p.resetBtn}
          </h4>
          <p className="text-[11px] text-slate-600 mt-0.5">
            स्थानिक जतन केलेल्या सर्व योजना व माहिती पूर्ववत केली जाईल.
          </p>
        </div>

        <button
          onClick={handleResetConfirm}
          className="flex items-center gap-1.5 px-3 py-1.5 bg-slate-200 hover:bg-red-50 text-slate-700 hover:text-red-700 border border-slate-300 hover:border-red-300 rounded text-xs font-semibold transition-colors shrink-0"
        >
          <Trash2 className="w-3.5 h-3.5" />
          <span>पूर्ववत करा</span>
        </button>
      </div>
    </div>
  );
}
