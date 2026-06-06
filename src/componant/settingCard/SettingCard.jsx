import React from 'react';
import { useNavigate } from 'react-router';
import { useDispatch, useSelector } from "react-redux";
import { toggleSound, toggleNotifications } from "../../store/setting/slice/settingSlice";
import { FiEdit2 } from "react-icons/fi"; // استيراد أيقونة التعديل

const colorVariants = {
  camera: "bg-green-200 text-green-700",
  password: "bg-yellow-100 text-yellow-700",
  sound: "bg-fuchsia-200 text-fuchsia-800",
  user: "bg-blue-200 text-blue-700",
};

function SettingCard({ title, text = "", icon, section = "user", cardname = "user", path, onClick }) {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { enableSounds, enableNotifications } = useSelector((state) => state.settings);

  const isSound = cardname === "sound";
  const isChecked = isSound ? enableSounds : enableNotifications;

  const handleToggle = () => {
    dispatch(isSound ? toggleSound() : toggleNotifications());
  };

  const handleClick = (e) => {
    e.preventDefault();
    if (onClick) {
      onClick();
    } else if (path) {
      navigate(path);
    }
  };

  return (
    <div 
      className="card-setting cursor-pointer w-full max-w-[450px]" 
      onClick={handleClick}
    >
      <div className="bg-white shadow-sm hover:shadow-md transition-shadow px-5 py-4 rounded-2xl flex gap-3 items-center justify-between border border-gray-50">
        
        <div className="flex items-center gap-4 overflow-hidden">
          {/* Icon Container */}
          <div className={`shrink-0 rounded-full flex items-center justify-center 
            ${cardname === "user" ? "w-14 h-14" : "w-10 h-10"} 
            ${colorVariants[cardname] || colorVariants.user}`}
          >
            {icon}
          </div>

          {/* Text Content */}
          <div className="flex flex-col min-w-0">
            <span className="text-black font-semibold truncate">{title}</span>
            {section !== "managment" && (
              <span className="text-gray-500 text-sm truncate">{text}</span>
            )}
          </div>
        </div>

        {/* Right Side Action */}
        <div className="shrink-0 flex items-center">
          
          {/* 1. زرار تعديل الاسم للكارت الخاص باليوزر */}
          {cardname === "user" && (
            <button 
              onClick={(e) => {
                e.stopPropagation(); // منع فتح الـ Modal الأساسي للكارت لو حبيت
                onClick(); // هيشغل الـ handleShowModel اللي باعتينه من الـ Setting
              }}
              className="p-2 hover:bg-blue-50 cursor-pointer text-blue-600 rounded-full transition-colors flex items-center gap-1 group"
            >
              <span className="text-xs font-medium hidden group-hover:inline">Edit</span>
              <FiEdit2 className="text-lg" />
            </button>
          )}

          {/* 2. سهم التنقل لأقسام الإدارة */}
          {section === "managment" && cardname !== "user" && (
            <span className="text-gray-400 font-bold text-lg"> &rsaquo; </span>
          )}

          {/* 3. زرار الـ Toggle للتفضيلات */}
          {section === "Preferences" && (
            <label className="inline-flex items-center cursor-pointer" onClick={(e) => e.stopPropagation()}>
              <input type="checkbox" className="sr-only peer" checked={isChecked} onChange={handleToggle} />
              <div className="relative w-11 h-6 bg-gray-300 rounded-full peer peer-checked:bg-blue-600 transition-colors after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:after:translate-x-5"></div>
            </label>
          )}
        </div>
      </div>
    </div>
  );
}

export default SettingCard;