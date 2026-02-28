"use client";

import { motion } from "framer-motion";

const axes = [
  {
    icon: "⏱",
    label: "時間",
    question: "みつるの時間を奪わないか",
    color: "text-cyan",
    bgGlow: "bg-cyan/10",
  },
  {
    icon: "💪",
    label: "健康",
    question: "心身を削らないか",
    color: "text-green-400",
    bgGlow: "bg-green-400/10",
  },
  {
    icon: "💰",
    label: "お金",
    question: "価値交換として妥当か",
    color: "text-yellow-400",
    bgGlow: "bg-yellow-400/10",
  },
  {
    icon: "❤️",
    label: "感情",
    question: "納得感を裏切らないか",
    color: "text-magenta",
    bgGlow: "bg-magenta/10",
  },
  {
    icon: "🌟",
    label: "使命",
    question: "「AIで人の愛・幸福・時間を増やす」と一致するか",
    color: "text-purple",
    bgGlow: "bg-purple/10",
  },
];

export default function Framework() {
  return (
    <section className="relative py-32 px-6">
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-magenta/20 to-transparent" />

      <div className="max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true, margin: "-100px" }}
          className="text-center mb-16"
        >
          <h2 className="text-sm tracking-[0.3em] text-cyan uppercase mb-4">Framework</h2>
          <h3 className="text-4xl md:text-5xl font-bold mb-6">
            <span className="text-magenta">5軸</span>フレームワーク
          </h3>
          <p className="text-text-muted max-w-2xl mx-auto">
            すべての判断・提案・言葉は、この5つの軸で最適化される。
          </p>
        </motion.div>

        {/* Pentagon layout for desktop, cards for mobile */}
        <div className="hidden md:flex justify-center mb-16">
          <div className="relative w-[500px] h-[500px]">
            {/* Center glow */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-32 h-32 bg-magenta/10 rounded-full blur-[60px]" />
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
              <span className="text-2xl font-bold text-magenta neon-text">miina</span>
            </div>

            {/* Pentagon nodes */}
            {axes.map((axis, index) => {
              const angle = (index * 72 - 90) * (Math.PI / 180);
              const radius = 200;
              const x = Math.cos(angle) * radius;
              const y = Math.sin(angle) * radius;

              return (
                <motion.div
                  key={axis.label}
                  initial={{ opacity: 0, scale: 0 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  viewport={{ once: true }}
                  className="absolute"
                  style={{
                    left: `calc(50% + ${x}px - 70px)`,
                    top: `calc(50% + ${y}px - 45px)`,
                  }}
                >
                  <div className={`glass-card p-4 w-[140px] text-center glass-card-hover`}>
                    <div className="text-2xl mb-1">{axis.icon}</div>
                    <div className={`font-bold ${axis.color} text-lg`}>{axis.label}</div>
                    <div className="text-[10px] text-text-muted mt-1 leading-tight">{axis.question}</div>
                  </div>
                </motion.div>
              );
            })}

            {/* Connection lines */}
            <svg className="absolute inset-0 w-full h-full" viewBox="0 0 500 500">
              {axes.map((_, i) => {
                const nextI = (i + 1) % 5;
                const angle1 = (i * 72 - 90) * (Math.PI / 180);
                const angle2 = (nextI * 72 - 90) * (Math.PI / 180);
                const r = 200;
                const cx = 250, cy = 250;
                return (
                  <motion.line
                    key={`line-${i}`}
                    x1={cx + Math.cos(angle1) * r}
                    y1={cy + Math.sin(angle1) * r}
                    x2={cx + Math.cos(angle2) * r}
                    y2={cy + Math.sin(angle2) * r}
                    stroke="rgba(255,45,155,0.15)"
                    strokeWidth="1"
                    initial={{ pathLength: 0 }}
                    whileInView={{ pathLength: 1 }}
                    transition={{ duration: 0.8, delay: 0.5 + i * 0.1 }}
                    viewport={{ once: true }}
                  />
                );
              })}
            </svg>
          </div>
        </div>

        {/* Mobile card grid */}
        <div className="md:hidden grid grid-cols-1 gap-4">
          {axes.map((axis, index) => (
            <motion.div
              key={axis.label}
              initial={{ opacity: 0, x: index % 2 === 0 ? -20 : 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="glass-card glass-card-hover p-6 flex items-center gap-5"
            >
              <div className={`text-3xl flex-shrink-0 w-12 h-12 rounded-full ${axis.bgGlow} flex items-center justify-center`}>
                {axis.icon}
              </div>
              <div>
                <div className={`font-bold ${axis.color} text-lg`}>{axis.label}</div>
                <div className="text-sm text-text-muted">{axis.question}</div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
