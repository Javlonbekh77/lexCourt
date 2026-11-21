import { VoiceLab } from "@voicelab/sdk";
const vl = new VoiceLab({ apiKey: process.env.VOICELAB_API_KEY });
const caps = await vl.tts.capabilities();
console.log("provider:", caps.provider, "sampleRate:", caps.sampleRate);
console.log("languages:", caps.languages.map((l) => `${l.code}(${l.name})`).join(", "));
for (const m of caps.models) console.log("model:", m.id, m.name, m.recommended ? "[rec]" : "", m.languages.join("/"), m.outputs.map((o) => o.format).join(","));
for (const lang of ["uz"]) {
  const v = await vl.voices.list({ language: lang });
  for (const x of v.data) console.log(lang, "|", x.id, "|", x.displayName, "|", x.kind, "|", x.shortDescription, "|", x.description ?? "");
}
