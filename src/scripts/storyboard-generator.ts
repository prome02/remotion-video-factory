import fs from 'fs';
import path from 'path';

/**
 * Remotion 課程影片腳本產生器 (Storyboard Generator)
 * 根據自定義劇本 JSON 生成符合 Remotion 渲染要求的 Storyboard JSON。
 */

interface ScriptScene {
  type: string;
  content: any;
  script: string;
}

interface LessonScript {
  title: string;
  symbol?: string;
  signalType?: string;
  history?: any[];
  scenes: ScriptScene[];
}

interface StoryboardScene extends ScriptScene {
  normalizedScript: string;
  durationInFrames: number;
  audioPath: string | null;
}

const FPS = 30;
const MIN_DURATION_SECONDS = 3;
const MIN_DURATION_FRAMES = MIN_DURATION_SECONDS * FPS;

/**
 * 文字正規化 (把數字、版本號、符號轉成中文念法)
 * 範例: v4.0.431 -> 四點零點四三一, 2026 -> 二零二六
 */
function normalizeText(text: string): string {
  const digitMap: Record<string, string> = {
    '0': '零', '1': '一', '2': '二', '3': '三', '4': '四',
    '5': '五', '6': '六', '7': '七', '8': '八', '9': '九',
    '.': '點', 'v': '', 'V': '', '-': '負'
  };

  // 處理負號、數字與點
  return text.replace(/[vV]?\-?\d+(\.\d+)*/g, (match) => {
    return Array.from(match).map(char => digitMap[char] || char).join('');
  });
}

/**
 * 模擬 TTS/STT 介面
 */
async function generateAudioMock(text: string, sceneIndex: number): Promise<string> {
  console.log(`[Mock TTS] Generating audio for scene ${sceneIndex}: "${text.substring(0, 20)}..."`);
  return `audio/scene-${sceneIndex}.mp3`;
}

/**
 * 模擬時長計算
 */
async function getAudioDurationFramesMock(audioPath: string, text: string): Promise<number> {
  const estimatedSeconds = Math.max(MIN_DURATION_SECONDS, text.length / 4);
  return Math.ceil(estimatedSeconds * FPS);
}

async function main() {
  const args = process.argv.slice(2);
  const inputPath = args[0] || path.resolve(process.cwd(), 'lessons/sample-video.json');
  const outputPath = args[1] || path.resolve(process.cwd(), 'public/lesson-storyboard.json');

  if (!fs.existsSync(inputPath)) {
    console.error(`Error: Input file not found at ${inputPath}`);
    process.exit(1);
  }

  const rawData = fs.readFileSync(inputPath, 'utf8');
  const script: LessonScript = JSON.parse(rawData);

  console.log(`Processing storyboard for: ${script.title}`);

  const storyboardScenes: StoryboardScene[] = [];

  for (let i = 0; i < script.scenes.length; i++) {
    const scene = script.scenes[i];
    const normalizedScript = normalizeText(scene.script);
    
    const audioPath = await generateAudioMock(normalizedScript, i);
    const durationInFrames = await getAudioDurationFramesMock(audioPath, normalizedScript);

    storyboardScenes.push({
      ...scene,
      normalizedScript,
      durationInFrames,
      audioPath
    });
  }

  const storyboard = {
    metadata: {
      generatedAt: new Date().toISOString(),
      source: path.basename(inputPath),
      fps: FPS,
      symbol: script.symbol,
      signalType: script.signalType
    },
    title: script.title,
    history: script.history,
    scenes: storyboardScenes
  };

  // 確保輸出路徑的目錄存在
  const outputDir = path.dirname(outputPath);
  if (!fs.existsSync(outputDir)) {
    fs.mkdirSync(outputDir, { recursive: true });
  }

  fs.writeFileSync(outputPath, JSON.stringify(storyboard, null, 2));
  console.log(`Successfully generated storyboard: ${outputPath}`);
}

main().catch(err => {
  console.error('Generator failed:', err);
  process.exit(1);
});
