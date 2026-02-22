import { AuthForm } from "@/components/auth-form";

export default function AuthPage() {
  return (
    <div className="relative flex min-h-[75vh] items-center justify-center overflow-hidden rounded-2xl border border-zinc-800">
      <div
        className="absolute inset-0 bg-cover bg-center opacity-30"
        style={{ backgroundImage: "url('https://images.unsplash.com/photo-1541562232579-512a21360020?q=80&w=1600&auto=format&fit=crop')" }}
      />
      <div className="absolute inset-0 bg-zinc-950/70" />
      <div className="relative z-10 w-full max-w-md p-4">
        <AuthForm />
      </div>
    </div>
  );
}
