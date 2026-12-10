import { site } from "@/lib/site";

export default function Page() {
  return (
    <main className="mx-auto flex min-h-svh max-w-xl flex-col justify-center gap-3 p-6">
      <h1 className="text-3xl font-semibold tracking-tight text-balance">{site.name}</h1>
      <p className="text-muted-foreground text-pretty">
        This is the placeholder page. Tell Claude what the business is and it will replace this with
        the real site.
      </p>
    </main>
  );
}
