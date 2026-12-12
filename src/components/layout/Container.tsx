export function Container({ children }: { children: React.ReactNode }) {
  return (
    <main className="relative z-10 mx-auto flex min-h-dvh w-full max-w-2xl flex-col gap-12 px-5 pt-24 pb-16 sm:px-6">
      {children}
    </main>
  );
}
