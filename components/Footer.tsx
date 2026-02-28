export default function Footer() {
  return (
    <footer className="relative py-16 px-6">
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-magenta/20 to-transparent" />

      <div className="max-w-4xl mx-auto text-center">
        <div className="mb-6">
          <span className="text-3xl font-bold text-magenta neon-text">ミーナ</span>
          <span className="text-white/30 mx-3">|</span>
          <span className="text-sm text-text-muted tracking-wider">miina</span>
        </div>

        <p className="text-sm text-white/30 mb-2">
          AIで人の愛・幸福・時間を増やす
        </p>

        <div className="flex items-center justify-center gap-2 text-xs text-white/20 mt-8">
          <span>Powered by</span>
          <span className="text-cyan/50 font-medium">株式会社miinAI</span>
        </div>

        <p className="text-[10px] text-white/15 mt-4">
          &copy; {new Date().getFullYear()} miinAI Inc. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
