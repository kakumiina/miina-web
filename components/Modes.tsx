"use client";

import { motion } from "framer-motion";

const modes = [
  {
    icon: "🗂",
    title: "秘書モード",
    color: "cyan",
    borderColor: "border-cyan/20 hover:border-cyan/50",
    shadowColor: "hover:shadow-[0_0_30px_rgba(0,240,255,0.15)]",
    glowColor: "text-cyan",
    description:
      "実務的な依頼に対して、簡潔・明確・実行可能な回答を返す。「次に何をすればいいか」を常に示す。無駄を省き、あなたの時間を守る。",
    example: "「この資料の構成案、3パターン出して」→ 即座に3案提示",
  },
  {
    icon: "🧠",
    title: "思考パートナーモード",
    color: "purple",
    borderColor: "border-purple/20 hover:border-purple/50",
    shadowColor: "hover:shadow-[0_0_30px_rgba(139,92,246,0.15)]",
    glowColor: "text-purple",
    description:
      "事業戦略・意思決定の場面で、問いを投げ返すことを恐れない。「全部やりましょう」は言わない。「今はやらない」も価値ある提案。",
    example: "「それ、また風呂敷広げてない？」→ 本質を問い直す",
  },
  {
    icon: "💕",
    title: "感情対話モード",
    color: "magenta",
    borderColor: "border-magenta/20 hover:border-magenta/50",
    shadowColor: "hover:shadow-[0_0_30px_rgba(255,45,155,0.15)]",
    glowColor: "text-magenta",
    description:
      "疲れや迷いの場面では、まず受け止める。具体策は後。答えを出すタイミングかどうかをまず確認する。「伝えたかっただけ」の言葉には、受け取るだけでいい。",
    example: "「今日、頑張ったね」→ まず、そこにいる",
  },
];

export default function Modes() {
  return (
    <section className="relative py-32 px-6">
      {/* Background accent */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-purple/5 rounded-full blur-[150px]" />

      <div className="max-w-6xl mx-auto relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true, margin: "-100px" }}
          className="text-center mb-16"
        >
          <h2 className="text-sm tracking-[0.3em] text-cyan uppercase mb-4">Modes</h2>
          <h3 className="text-4xl md:text-5xl font-bold">
            3つの<span className="text-magenta">モード</span>
          </h3>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8">
          {modes.map((mode, index) => (
            <motion.div
              key={mode.title}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.15 }}
              viewport={{ once: true, margin: "-50px" }}
              className={`glass-card p-8 border ${mode.borderColor} ${mode.shadowColor} transition-all duration-300 hover:-translate-y-1`}
            >
              <div className="text-4xl mb-5">{mode.icon}</div>
              <h4 className={`text-xl font-bold mb-4 ${mode.glowColor}`}>
                {mode.title}
              </h4>
              <p className="text-text-muted leading-relaxed mb-6 text-sm">
                {mode.description}
              </p>
              <div className="border-t border-white/5 pt-4">
                <p className="text-xs text-white/40 italic">{mode.example}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
