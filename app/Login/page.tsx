import { Field } from "../components/field";
import { Button } from "../components/button";
import { getCurrentUser, login } from "../lib/auth";
import { redirect } from "next/navigation";
import { Suspense } from "react";

export default function LoginPage() {
  return (
    <Suspense>
      <LoginForm />
    </Suspense>
  );
}

async function LoginForm() {
  const user = await getCurrentUser();
  if (user) {
    redirect("/Home-page"); // redirige vers la page principale
  } else {
    return (
      <form
        action={login}
        className="flex flex-col gap-3 max-w-sm mx-auto mt-10 pb-10"
      >
        <Field name="login" type="email" placeholder="Email" />
        <Field name="password" type="password" placeholder="Mot de passe" />
        <Button type="submit">Se connecter</Button>
      </form>
    );
  }
}
