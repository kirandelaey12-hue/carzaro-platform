import { createInterface } from "node:readline/promises";
import { stdin, stdout } from "node:process";
import { writeFile, stat, rmdir, access } from "node:fs/promises";
import { resolve } from "node:path";

const rl = createInterface({ input: stdin, output: stdout });
try {
  console.log("\nCARZARO · Supabase configuratie\n");
  const url = (await rl.question("Plak jouw Supabase Project URL: ")).trim();
  const key = (await rl.question("Plak jouw Supabase publishable key (of anon key): ")).trim();

  if (!/^https:\/\/[a-zA-Z0-9-]+\.supabase\.co\/?$/.test(url)) {
    throw new Error("De Project URL lijkt ongeldig. Gebruik de URL uit Supabase, bijvoorbeeld https://xxxx.supabase.co.");
  }
  if (!key || /YOUR_|JOUW_/i.test(key)) {
    throw new Error("De key ontbreekt of is nog de voorbeeldwaarde.");
  }

  const content =
    "NEXT_PUBLIC_SUPABASE_URL=" + url.replace(/\/$/, "") + "\n" +
    "NEXT_PUBLIC_SUPABASE_ANON_KEY=" + key + "\n";

  await access(resolve(process.cwd(), "package.json"));
  const target = resolve(process.cwd(), ".env.local");
  try {
    const existing = await stat(target);
    if (existing.isDirectory()) {
      await rmdir(target);
    }
  } catch (error) {
    if (error && typeof error === "object" && "code" in error && error.code !== "ENOENT") throw error;
  }
  await writeFile(target, content, { encoding: "utf8", mode: 0o600 });
  console.log("\nKlaar. .env.local staat in de hoofdmap van CARZARO.");
  console.log("Herstart nu de ontwikkelserver met: npm run dev");
  console.log("De configuratie staat lokaal en wordt niet naar GitHub geüpload.\n");
} catch (error) {
  console.error("\nNiet gelukt: " + (error instanceof Error ? error.message : String(error)));
  process.exitCode = 1;
} finally {
  rl.close();
}
