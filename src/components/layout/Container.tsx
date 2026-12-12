export function Container({ children }: { children: React.ReactNode }) {
  return (
    <main className="relative z-10 mx-auto flex min-h-dvh w-full max-w-md flex-col gap-6 px-4 pt-[clamp(80px,10dvh,98px)] pb-12 md:px-0 [@media(max-height:690px)]:gap-5 [@media(min-height:820px)]:gap-7">
      {children}
    </main>
  );
}
