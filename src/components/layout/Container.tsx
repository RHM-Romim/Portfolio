export function Container({ children }: { children: React.ReactNode }) {
  return (
    <main className="mx-auto flex min-h-dvh w-full max-w-md flex-col gap-7 px-4 pt-24 pb-10 md:px-0">
      {children}
    </main>
  );
}
