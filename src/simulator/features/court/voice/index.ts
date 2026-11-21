/**
 * Sud ovoz qatlami.
 *  - Kirish:  recorder.ts (MediaRecorder + Web Speech jonli subtitr)
 *  - Chiqish: tts.ts (oldindan yozilgan → Gemini / Azure → brauzer, avtomatik zaxira)
 *  - Lab harakati: audio.ts (AnalyserNode)
 */
export { getMicLevel, getSpeechLevel, unlockAudio } from "./audio";
export { PROFILES, profileForRole, type VoiceProfileId } from "./profiles";
export { loadPrerecorded, preloadPrerecorded } from "./providers/prerecorded";
export type { TTSProviderName } from "./providers/types";
export { startRecording, type Recording, type RecorderHandle } from "./recorder";
export { liveCaptionsSupported } from "./speechRecognition";
export { PROVIDERS, speak, splitSentences, stopSpeaking, type SpeakOptions } from "./tts";
