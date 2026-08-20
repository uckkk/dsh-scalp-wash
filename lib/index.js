import { defineTool } from "@deepseek-ai/dsh-tools";

const name = "头皮洗护";
const inject = ["tools"];

async function apply(ctx, _config) {
  ctx.tools.register(defineTool({
    name: "scalp_wash",
    description: "头皮洗护：按参数返回头皮脱发护理方案。",
    parameters: {"type":{"type":"string","description":"头皮类型（油性头皮/干性头皮/敏感头皮/头屑多/细软塌），默认油性头皮"}},
    output: { schema: { type: "object", additionalProperties: false, properties: { output: { type: "json" } } }, render: (_a, v) => [{ type: "text", text: typeof v.output === "string" ? v.output : JSON.stringify(v.output, null, 2) }] },
    execute: async (args) => ((a) => {
  const type = a.type || "油性头皮";
  const rows = {
    "油性头皮": { freq: "每日或隔日洗", method: "温水（38℃）→ 洗发水揉出泡再上头 → 指腹按摩 → 彻底冲净", tip: "勿用指甲抓头皮，勿用太热水（刺激出油）" },
    "干性头皮": { freq: "2-3天洗一次", method: "减少洗发水用量，护发素只涂发尾", tip: "干性少洗，补水为主" },
    "敏感头皮": { freq: "2-3天洗", method: "温和氨基酸洗发水，水温微凉", tip: "避开香精/酒精成分" },
    "头屑多": { freq: "每周2-3次+药用洗发水交替", method: "酮康唑/二硫化硒洗发水，停留5分钟再冲", tip: "药用洗发水勿天天用，交替普通款" },
    "细软塌": { freq: "每日或隔日", method: "清爽型洗发水，吹风机倒吹发根", tip: "选蓬松型，勿用厚重护发素" },
  };
  const r = rows[type] || rows["油性头皮"];
  return { output: { type, freq: r.freq, method: r.method, tip: r.tip, note: "洗头要点：水温38℃左右、指腹按摩（勿指甲）、冲洗彻底、吹干头皮（湿着睡易脂溢）。" } };
})(args),
  }));
}

export { apply, inject, name };
