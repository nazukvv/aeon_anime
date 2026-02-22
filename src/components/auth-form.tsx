"use client";

import { useState } from "react";
import { z } from "zod";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { signIn } from "next-auth/react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { locale } from "@/lib/i18n";

const schema = z.object({
  name: z.string().min(2, "Ім'я занадто коротке").optional(),
  email: z.email("Некоректний email"),
  password: z.string().min(6, "Мінімум 6 символів"),
});

type FormValues = z.infer<typeof schema>;

export function AuthForm() {
  const [isRegister, setIsRegister] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const router = useRouter();
  const form = useForm<FormValues>({
    resolver: zodResolver(schema),
    defaultValues: { name: "", email: "", password: "" },
  });

  const onSubmit = async (values: FormValues) => {
    setError(null);

    if (isRegister) {
      const response = await fetch("/api/auth/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });

      if (!response.ok) {
        setError("Не вдалося створити акаунт.");
        return;
      }
    }

    const result = await signIn("credentials", {
      email: values.email,
      password: values.password,
      redirect: false,
    });

    if (result?.error) {
      setError("Невірний email або пароль.");
      return;
    }

    router.push("/profile");
    router.refresh();
  };

  return (
    <Card className="w-full max-w-md border-zinc-800 bg-zinc-900/95">
      <CardHeader>
        <CardTitle className="text-zinc-100">{isRegister ? locale.auth.registerTitle : locale.auth.title}</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <Button variant="secondary" className="w-full" onClick={() => signIn("google", { callbackUrl: "/profile" })}>
          {locale.auth.signinGoogle}
        </Button>

        <Form {...form}>
          <form className="space-y-3" onSubmit={form.handleSubmit(onSubmit)}>
            {isRegister && (
              <FormField
                control={form.control}
                name="name"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>{locale.auth.name}</FormLabel>
                    <FormControl>
                      <Input {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            )}

            <FormField
              control={form.control}
              name="email"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>{locale.auth.email}</FormLabel>
                  <FormControl>
                    <Input type="email" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="password"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>{locale.auth.password}</FormLabel>
                  <FormControl>
                    <Input type="password" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            {error && <p className="text-sm text-red-400">{error}</p>}

            <Button type="submit" className="w-full bg-violet-600 hover:bg-violet-500">
              {isRegister ? locale.auth.signupEmail : locale.auth.signinEmail}
            </Button>
          </form>
        </Form>

        <Button variant="ghost" className="w-full" onClick={() => setIsRegister((prev) => !prev)}>
          {isRegister ? "Вже є акаунт? Увійти" : "Немає акаунта? Зареєструватися"}
        </Button>
      </CardContent>
    </Card>
  );
}
