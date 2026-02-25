import { Application } from "https://deno.land/x/oak@v13.2.5/mod.ts";
import { load } from "https://deno.land/std@0.224.0/dotenv/mod.ts";
import router from "./src/routes/routes.ts"
const env = await load();
const port = Number(env.PORT) || 3000;
const app = new Application();

app.use(router.routes());
app.use(router.allowedMethods());
app.listen({ port });
console.log(`Running at http://localhost:${port}/`);
