export default function AuthLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen flex items-center justify-center relative overflow-hidden bg-zinc-50 dark:bg-[#0a0a0a] transition-colors duration-300">
      {/* Background effects */}
      <div className="absolute inset-0 noise" />
      <div className="absolute inset-0 dot-grid opacity-[0.15]" />
      
      {/* Ambient glow blobs */}
      <div className="absolute -top-[20%] -left-[10%] w-[50%] h-[50%] rounded-full bg-violet-600/10 blur-[120px] pointer-events-none mix-blend-multiply dark:mix-blend-screen" />
      <div className="absolute -bottom-[20%] -right-[10%] w-[50%] h-[50%] rounded-full bg-blue-600/10 blur-[120px] pointer-events-none mix-blend-multiply dark:mix-blend-screen" />

      {/* Main container */}
      <div className="relative z-10 w-full max-w-md p-6">
        {children}
      </div>
    </div>
  );
}
