export function Container({ children }: { children: React.ReactNode }) {
  return (
    <main
      id="main-content"
      className="relative z-10 mx-auto flex min-h-dvh w-full max-w-[476px] flex-col gap-7 px-5 pt-[clamp(86px,11dvh,108px)] pb-14 md:px-0"
    >
      {children}
    </main>
  );
}
