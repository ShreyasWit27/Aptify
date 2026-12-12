import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';

const SectionCard = ({ sectionName, topicCount, easy, medium, hard, progress, link }) => {

  const radius = 32;
  const circumference = 2 * Math.PI * radius;
  const strokeOffset = circumference - (progress / 100) * circumference;

  const maxVal = Math.max(easy, medium, hard, 1);

  const difficultyStats = [
    { val: easy, barColor: "bg-card-title" },
    { val: medium, barColor: "bg-primary" },
    { val: hard, barColor: "bg-secondary-text" },
  ];

  return (
    <Link to={link} className="block group h-full">
      <motion.div
        whileHover={{ y: -6 }}
        className="glass-card h-full overflow-hidden flex flex-col transition-colors border border-border hover:border-primary/50 shadow-none"
      >

        {/* Header */}
        <div className="px-6 py-5 border-b border-border flex justify-between items-center gap-3 bg-surface">
          <h3 className="text-xl font-heading font-bold text-card-title tracking-tight group-hover:text-foreground transition-colors">
            {sectionName}
          </h3>

          <span className="text-[10px] font-black uppercase tracking-[0.2em] text-module-label shrink-0">
            {topicCount} Topics
          </span>
        </div>

        {/* Content */}
        <div className="p-6 flex-1 flex items-center justify-between">

          {/* Difficulty Bars */}
          <div className="flex-1 flex items-end justify-start gap-6 sm:gap-10 h-28 relative">

            {/* X Axis */}
            <div className="absolute bottom-0 left-0 right-0 h-[2px] bg-progress-track rounded-full" />

            {difficultyStats.map((d, i) => {

              const heightPercent = (d.val / maxVal) * 100;

              return (
                <div key={i} className="flex flex-col items-center justify-end h-full">

                  {/* Value */}
                  <span className="text-xs font-semibold text-secondary-text mb-1">
                    {d.val}
                  </span>

                  {/* Bar */}
                  <motion.div
                    initial={{ height: 0 }}
                    animate={{ height: `${heightPercent}%` }}
                    transition={{ duration: 0.9, ease: "easeOut" }}
                    className={`w-10 sm:w-14 rounded-t-xl ${d.barColor}`}
                  />

                </div>
              );
            })}

          </div>

          {/* Mastery Circle — hidden on mobile, shown sm+ */}
          <div className="relative items-center justify-center shrink-0 ml-6 hidden sm:flex">

            <svg width="100" height="100" className="transform -rotate-90">

              <circle
                cx="50"
                cy="50"
                r={radius}
                className="stroke-progress-track fill-none"
                strokeWidth="8"
              />

              <motion.circle
                cx="50"
                cy="50"
                r={radius}
                className="stroke-card-title fill-none"
                strokeWidth="8"
                strokeDasharray={circumference}
                initial={{ strokeDashoffset: circumference }}
                animate={{ strokeDashoffset: strokeOffset }}
                transition={{ duration: 1.5, delay: 0.2, ease: "circOut" }}
                strokeLinecap="round"
              />

            </svg>

            <div className="absolute inset-0 flex flex-col items-center justify-center">
              <span className="text-2xl font-heading font-black tracking-tighter text-foreground">
                {progress}%
              </span>
              <span className="text-[7px] font-black uppercase tracking-[0.2em] text-module-label">
                Mastery
              </span>
            </div>

          </div>

          {/* Mastery Pill — mobile only (replaces donut) */}
          <div className="sm:hidden flex-shrink-0 ml-3 flex flex-col items-center gap-1">
            <span className="text-xl font-heading font-black tracking-tighter text-foreground">{progress}%</span>
            <span className="text-[7px] font-black uppercase tracking-[0.2em] text-module-label">Mastery</span>
            <div className="w-10 h-1 rounded-full bg-progress-track overflow-hidden mt-0.5">
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: `${progress}%` }}
                transition={{ duration: 1.2, ease: "easeOut" }}
                className="h-full bg-card-title rounded-full"
              />
            </div>
          </div>

        </div>

      </motion.div>
    </Link>
  );
};

export default SectionCard;