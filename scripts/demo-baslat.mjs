// Canlı demoyu baştan hazırlar: main'den "canli-demo" dalını açar ve
// hatalı kodu commit'e hazır (staged) hâlde getirir.
import { execSync } from "node:child_process";

const run = (cmd) => execSync(cmd, { stdio: "inherit" });
const quiet = (cmd) => {
  try {
    execSync(cmd, { stdio: "ignore" });
  } catch {
    // dal yoksa sorun değil
  }
};

run("git switch main");
quiet("git branch -D canli-demo");
run("git switch -c canli-demo");
run("git checkout demo/hatali -- src/user.ts src/user.test.ts src/main.ts");
console.log("\nHazır: src/user.ts dosyasını açın, ardından şunu deneyin:");
console.log('  git commit -m "feat: kullanıcı detayı"\n');
