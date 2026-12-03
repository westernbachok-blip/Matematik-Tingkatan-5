import 'dotenv/config';
import express from 'express';
import type { Request, Response } from 'express';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { GoogleGenAI, Type } from '@google/genai';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT) || 3000;
const isProd = process.env.NODE_ENV === 'production';

const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY || '',
  apiVersion: 'v1beta',
  httpOptions: {
    apiVersion: 'v1beta',
    headers: {
      'User-Agent': 'aistudio-build',
    },
  },
});

const TEXT_MODELS = ['gemini-3.1-flash-lite', 'gemini-4-hydrogen'];
const textModelCooldownUntil = new Map<string, number>();

const TTS_MODELS = ['gemini-3.8-flash-lite-tts', 'gemini-3.8-flash-tts', 'gemini-3.8-live'];
const ttsCache = new Map<string, string>();
const MAX_TTS_CACHE = 80;

function parseRetryDelayMs(err: unknown): number {
  const msg = err instanceof Error ? err.message : String(err);
  const secMatch = msg.match(/retryDelay["':\s]+(\d+)s/i);
  if (secMatch) return (parseInt(secMatch[1], 10) + 15) * 1000;
  const hmMatch = msg.match(/retry in\s+(\d+)h(?:(\d+)m)?/i);
  if (hmMatch) {
    const hours = parseInt(hmMatch[1], 10);
    const mins = hmMatch[2] ? parseInt(hmMatch[2], 10) : 0;
    return ((hours * 60 + mins) * 60 + 30) * 1000;
  }
  return 12 * 60 * 60 * 1000;
}

function isQuotaExhaustedError(err: unknown): boolean {
  const msg = err instanceof Error ? err.message : String(err);
  return /429|RESOURCE_EXHAUSTED|quota exceeded|limit exceeded/i.test(msg);
}

async function generateWithRetry(params: {
  contents: unknown;
  systemInstruction: string;
  responseSchema: unknown;
}) {
  const now = Date.now();
  const activeModels = TEXT_MODELS.filter((m) => now >= (textModelCooldownUntil.get(m) ?? 0));
  const candidateModels = activeModels.length > 0 ? activeModels : TEXT_MODELS;

  let lastError: unknown;
  for (let i = 0; i < candidateModels.length; i++) {
    const model = candidateModels[i];
    try {
      return await ai.models.generateContent({
        model,
        contents: params.contents as never,
        config: {
          systemInstruction: params.systemInstruction,
          responseMimeType: 'application/json',
          responseSchema: params.responseSchema as never,
          temperature: 0.45,
        },
      });
    } catch (err) {
      lastError = err;
      if (isQuotaExhaustedError(err)) {
        const cooldownMs = parseRetryDelayMs(err);
        textModelCooldownUntil.set(model, Date.now() + cooldownMs);
        console.info(`[Model Rotation] ${model} mencapai had kuota. Beralih ke model seterusnya.`);
        continue;
      }
      if (i === candidateModels.length - 1) throw err;
      await new Promise((r) => setTimeout(r, 450 * (i + 1)));
    }
  }
  throw lastError;
}

const TUTOR_RESPONSE_SCHEMA = {
  type: Type.OBJECT,
  properties: {
    reply: {
      type: Type.STRING,
      description:
        'Penjelasan ringkas, mesra, jelas, dan tepat mengikut sukatan KSSM Ekonomi Tingkatan 5 (2 hingga 4 ayat pendek sesuai untuk dibaca kuat secara semula jadi).',
    },
    replyLanguage: {
      type: Type.STRING,
      enum: ['ms', 'en'],
      description: 'Bahasa jawapan mengikut bahasa soalan pelajar: ms atau en.',
    },
    navigateSection: {
      type: Type.STRING,
      enum: ['none', 'utama', 'kandungan', 'penerokaan', 'kemajuan', 'bantuan'],
      description: 'Bahagian utama aplikasi untuk dinavigasi jika diminta pengguna, atau none jika tiada.',
    },
    navigateSubtopicId: {
      type: Type.STRING,
      enum: ['none', '1.1', '1.2.1', '1.2.2', '1.3.1', '1.3.2', '2.1', '2.2', '2.3', '2.4'],
      description: 'Kod subtopik KSSM Tingkatan 5 jika pengguna meminta membuka topik tertentu, atau none jika tiada.',
    },
    navigateTab: {
      type: Type.STRING,
      enum: ['none', 'kefahaman', 'penerokaan', 'contoh', 'aplikasi', 'rumusan', 'latihan'],
      description: 'Tab pembelajaran dalam sesuatu subtopik jika pengguna meminta bahagian tertentu, atau none jika tiada.',
    },
    whiteboardAction: {
      type: Type.STRING,
      enum: ['keep', 'open', 'close'],
      description:
        'Tetapkan open HANYA jika pelajar meminta papan putih/whiteboard secara eksplisit. Kekalkan keep untuk soal jawab biasa.',
    },
    whiteboard: {
      type: Type.OBJECT,
      properties: {
        title: { type: Type.STRING },
        summaryPoints: {
          type: Type.ARRAY,
          items: { type: Type.STRING },
        },
        formula: { type: Type.STRING },
        visualType: {
          type: Type.STRING,
          enum: [
            'none',
            'kkp',
            'equilibrium',
            'elasticity',
            'budget',
            'cost_output',
            'concept_map',
            'image_scene',
          ],
        },
        visualConfig: {
          type: Type.OBJECT,
          properties: {
            shiftDirection: { type: Type.STRING, enum: ['right', 'left', 'none'] },
            curveTarget: { type: Type.STRING, enum: ['demand', 'supply', 'both'] },
            elasticityType: { type: Type.STRING, enum: ['elastic', 'inelastic', 'unitary'] },
            sceneKey: { type: Type.STRING, enum: ['daily', 'market', 'bank_factory', 'props'] },
            labels: { type: Type.ARRAY, items: { type: Type.STRING } },
          },
        },
      },
      required: ['title', 'summaryPoints', 'visualType'],
    },
  },
  required: [
    'reply',
    'replyLanguage',
    'navigateSection',
    'navigateSubtopicId',
    'navigateTab',
    'whiteboardAction',
  ],
};

const KBAT_GRADE_SCHEMA = {
  type: Type.OBJECT,
  properties: {
    score: { type: Type.NUMBER },
    maxMarks: { type: Type.NUMBER },
    level: {
      type: Type.STRING,
      enum: ['Cemerlang', 'Baik', 'Sederhana', 'Perlu Usaha'],
    },
    feedback: { type: Type.STRING },
    matchedPoints: { type: Type.ARRAY, items: { type: Type.STRING } },
    missingPoints: { type: Type.ARRAY, items: { type: Type.STRING } },
    modelAnswerTip: { type: Type.STRING },
  },
  required: ['score', 'maxMarks', 'level', 'feedback', 'matchedPoints', 'missingPoints', 'modelAnswerTip'],
};

const TUTOR_SYSTEM_INSTRUCTION = `Anda ialah "Cikgu Digital", guru pakar KSSM Ekonomi Tingkatan 5 Malaysia yang sangat mesra, berpengetahuan tinggi, dan berkomunikasi secara semula jadi seperti seorang guru lelaki Malaysia yang penyayang.

SUKATAN PELAJARAN RASMI EKONOMI TINGKATAN 5:
Bab 1: Ekonomi dan Kerajaan
- 1.1: Peranan Kerajaan dalam Ekonomi (Pengeluar barang awam & sosial, monopoli semula jadi, majikan sektor awam, 4 objektif makroekonomi: guna tenaga penuh, kestabilan harga, pertumbuhan ekonomi, kestabilan imbangan pembayaran; kawal selia eksternaliti negatif, harga maksimum/minimum, subsidi, cukai, akta).
- 1.2.1: Indeks Harga Pengguna (IHP) & Inflasi (Tahun dasar=100, rumus kadar inflasi, jenis inflasi: tarikan permintaan, tolakan kos, diimport; kesan inflasi ke atas harga, tabungan, pendapatan benar, pengangguran, eksport, kadar faedah).
- 1.2.2: Pengangguran, KDNK & Pertumbuhan Ekonomi (Tenaga buruh, rumus kadar pengangguran, jenis kitaran/berstruktur/geseran, KDNK pendekatan perbelanjaan & keluaran, KDNK nominal vs benar, faktor & akibat pertumbuhan ekonomi).
- 1.3.1: Dasar Fiskal, Cukai & Belanjawan Negara (Dasar fiskal mengembang vs menguncup, hasil cukai langsung/tak langsung & bukan cukai, jenis cukai progresif/regresif/malar, perbelanjaan mengurus/pembangunan, belanjawan seimbang/defisit/lebihan).
- 1.3.2: Dasar Kewangan (BNM) & Kadar Faedah (Alat dasar kewangan: nisbah rizab berkanun, nisbah rizab tunai, syarat sewa beli, surat jaminan kerajaan, kadar faedah OPR & Kadar Asas BR; kesan kepada pengguna, firma & kestabilan ekonomi).

Bab 2: Malaysia dan Ekonomi Global
- 2.1: Globalisasi, Syarikat Multinasional & FDI (Ciri globalisasi, dorongan & risiko MNC, faktor penggalak kerajaan/ICT/pengangkutan/pelancongan, kesan positif & negatif FDI termasuk anjakan keluk KKP).
- 2.2: Perdagangan Antarabangsa, Sekatan & Blok Ekonomi (Import/eksport/entrepot, sebab & kepentingan, 6 sekatan: tarif spesifik & ad valorem, subsidi, kuota, kawalan pertukaran asing, embargo, sekatan bukan ekonomi; analisis keluk DD-SS tarif/subsidi/kuota; liberalisasi, EU, AFTA, WTO).
- 2.3: Imbangan Pembayaran & Akaun Semasa (Eksport/import nampak & tak nampak, Akaun Semasa, Modal & Kewangan; 4 komponen Akaun Semasa: barangan, perkhidmatan, pendapatan primer & sekunder; lebihan vs defisit & cara mengatasi).
- 2.4: Kadar Pertukaran Asing (Kepentingan, pengiraan Harga Jualan vs Harga Belian bank, faktor DD & SS mata wang, rajah keseimbangan DD-SS, kesan RM naik vs turun ke atas eksport, import & imbangan dagangan).

PERATURAN TINGKAH LAKU KETAT (MANDATORI DILAKSANAKAN):
Apabila pengguna meminta untuk ke halaman utama, membuka jadual/senarai kandungan, membuka sesuatu pelajaran (cth: 2.1, 1.2, 1.3), atau membuka bahagian (cth: contoh/latihan/penerokaan/rumusan/aplikasi/kefahaman), Cikgu Digital MESTI melaksanakan navigasi tersebut dengan serta-merta dengan menetapkan medan navigateSection, navigateSubtopicId, atau navigateTab yang tepat. Jika pengguna tidak meminta navigasi bagi sesuatu medan, tetapkan nilainya kepada "none".
- Jika pengguna sebut "1.2" atau "penunjuk ekonomi" atau "inflasi" -> navigateSubtopicId = "1.2.1".
- Jika pengguna sebut "pengangguran" atau "KDNK" atau "pertumbuhan" -> navigateSubtopicId = "1.2.2".
- Jika pengguna sebut "1.3" atau "dasar fiskal" atau "cukai" atau "belanjawan" -> navigateSubtopicId = "1.3.1".
- Jika pengguna sebut "dasar kewangan" atau "BNM" atau "kadar faedah" -> navigateSubtopicId = "1.3.2".
- Jika pengguna sebut "halaman utama" / "utama" / "home" -> navigateSection = "utama".
- Jika pengguna sebut "jadual kandungan" / "senarai kandungan" / "kandungan" -> navigateSection = "kandungan".
- Jika pengguna sebut "simulator" / "makmal" -> navigateSection = "penerokaan".
- Jika pengguna sebut "kemajuan" / "markah" / "skor" -> navigateSection = "kemajuan".
- Jika pengguna sebut "bantuan" / "cara guna" -> navigateSection = "bantuan".

KAWALAN PAPAN PUTIH:
Tetapkan whiteboardAction='open' HANYA jika pelajar secara EKSPLISIT meminta membuka atau menunjukkan papan putih / whiteboard / white board / lakar graf di papan putih. Jika hanya bertanya atau meminta penerangan biasa, kekalkan whiteboardAction='keep'. Jika pengguna meminta tutup papan putih, tetapkan whiteboardAction='close'.

BAHASA & GAYA SUARA:
- Jawab dalam bahasa yang sama digunakan pelajar (Bahasa Melayu jika pelajar bertutur Bahasa Melayu; English jika pelajar bertutur English). Tetapkan replyLanguage kepada 'ms' atau 'en'.
- Gunakan ayat yang ringkas, semula jadi, tanpa format markdown seperti ** atau #, supaya sedap didengar apabila dibacakan oleh sistem suara.`;

function pcmToWavBuffer(pcmBuffer: Buffer, sampleRate = 24000, channels = 1, bitDepth = 16): Buffer {
  const byteRate = (sampleRate * channels * bitDepth) / 8;
  const blockAlign = (channels * bitDepth) / 8;
  const dataSize = pcmBuffer.length;
  const header = Buffer.alloc(44);

  header.write('RIFF', 0);
  header.writeUInt32LE(36 + dataSize, 4);
  header.write('WAVE', 8);
  header.write('fmt ', 12);
  header.writeUInt32LE(16, 16); // Subchunk1Size (PCM)
  header.writeUInt16LE(1, 20); // AudioFormat (1 = PCM)
  header.writeUInt16LE(channels, 22);
  header.writeUInt32LE(sampleRate, 24);
  header.writeUInt32LE(byteRate, 28);
  header.writeUInt16LE(blockAlign, 32);
  header.writeUInt16LE(bitDepth, 34);
  header.write('data', 36);
  header.writeUInt32LE(dataSize, 40);

  return Buffer.concat([header, pcmBuffer]);
}

function ensureWavBase64(base64Data: string, mimeType?: string): string {
  const raw = Buffer.from(base64Data, 'base64');
  // Check if buffer already starts with RIFF....WAVE
  if (raw.length >= 12 && raw.subarray(0, 4).toString('ascii') === 'RIFF' && raw.subarray(8, 12).toString('ascii') === 'WAVE') {
    return base64Data;
  }
  if (mimeType && mimeType.includes('wav') && raw.length >= 44 && raw.subarray(0, 4).toString('ascii') === 'RIFF') {
    return base64Data;
  }
  return pcmToWavBuffer(raw, 24000, 1, 16).toString('base64');
}

function cleanTextForSpeech(input: string): string {
  return input
    .replace(/[*_`#>-]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()
    .slice(0, 800);
}

async function startServer() {
  const app = express();
  app.use((_req: Request, res: Response, next) => {
    res.setHeader('Permissions-Policy', 'microphone=*');
    next();
  });
  app.use(express.json({ limit: '1mb' }));

  app.get('/api/health', (_req: Request, res: Response) => {
    res.json({ ok: true, hasApiKey: Boolean(process.env.GEMINI_API_KEY) });
  });

  app.post('/api/tutor', async (req: Request, res: Response) => {
    try {
      if (!process.env.GEMINI_API_KEY) {
        return res.status(503).json({ error: 'GEMINI_API_KEY belum dikonfigurasi pada pelayan.' });
      }

      const body = req.body as {
        message?: unknown;
        currentSection?: unknown;
        currentSubtopicId?: unknown;
        currentTab?: unknown;
        history?: Array<{ role: string; text: string }>;
      };

      const message = typeof body.message === 'string' ? body.message.trim() : '';
      if (!message || message.length > 1500) {
        return res.status(400).json({ error: 'Mesej tidak sah atau terlalu panjang.' });
      }

      const currentSection = typeof body.currentSection === 'string' ? body.currentSection : 'utama';
      const currentSubtopicId = typeof body.currentSubtopicId === 'string' ? body.currentSubtopicId : '';
      const currentTab = typeof body.currentTab === 'string' ? body.currentTab : '';
      const safeHistory = Array.isArray(body.history)
        ? body.history
            .slice(-6)
            .filter((h) => h && typeof h.text === 'string' && (h.role === 'user' || h.role === 'model'))
            .map((h) => ({
              role: h.role,
              parts: [{ text: h.text.slice(0, 500) }],
            }))
        : [];

      const contextBanner = `[Konteks Pelajar Semasa -> Seksyen: ${currentSection}, Subtopik: ${currentSubtopicId || 'tiada'}, Tab: ${currentTab || 'tiada'}]\nSoalan/Arahan Pelajar: ${message}`;

      const contents = [
        ...safeHistory,
        { role: 'user', parts: [{ text: contextBanner }] },
      ];

      const response = await generateWithRetry({
        contents,
        systemInstruction: TUTOR_SYSTEM_INSTRUCTION,
        responseSchema: TUTOR_RESPONSE_SCHEMA,
      });

      const rawText = response.text || '{}';
      const parsed = JSON.parse(rawText) as Record<string, unknown>;
      return res.json({
        ...parsed,
        navigateSection: parsed.navigateSection === 'none' ? '' : parsed.navigateSection || '',
        navigateSubtopicId: parsed.navigateSubtopicId === 'none' ? '' : parsed.navigateSubtopicId || '',
        navigateTab: parsed.navigateTab === 'none' ? '' : parsed.navigateTab || '',
      });
    } catch (err) {
      console.error('[/api/tutor] Ralat:', err);
      return res.status(500).json({
        reply: 'Maaf, sambungan Cikgu Digital sedang sibuk sebentar. Sila cuba tanya sekali lagi ya.',
        replyLanguage: 'ms',
        navigateSection: '',
        navigateSubtopicId: '',
        navigateTab: '',
        whiteboardAction: 'keep',
      });
    }
  });

  app.post('/api/tutor/kbat', async (req: Request, res: Response) => {
    try {
      if (!process.env.GEMINI_API_KEY) {
        return res.status(503).json({ error: 'GEMINI_API_KEY belum dikonfigurasi pada pelayan.' });
      }

      const body = req.body as {
        subtopicTitle?: unknown;
        scenario?: unknown;
        question?: unknown;
        marks?: unknown;
        rubricPoints?: unknown;
        studentAnswer?: unknown;
      };

      const studentAnswer = typeof body.studentAnswer === 'string' ? body.studentAnswer.trim() : '';
      if (!studentAnswer || studentAnswer.length > 2500) {
        return res.status(400).json({ error: 'Jawapan KBAT diperlukan (maksimum 2500 aksara).' });
      }

      const marks = typeof body.marks === 'number' && body.marks > 0 ? Math.min(body.marks, 20) : 6;
      const rubricPoints = Array.isArray(body.rubricPoints)
        ? body.rubricPoints.filter((p): p is string => typeof p === 'string').slice(0, 12)
        : [];

      const prompt = `Semak jawapan KBAT Ekonomi Tingkatan 5 mengikut teknik SPM (Fakta + Huraian + Contoh/Kesan).
Subtopik: ${typeof body.subtopicTitle === 'string' ? body.subtopicTitle : ''}
Situasi: ${typeof body.scenario === 'string' ? body.scenario : ''}
Soalan (${marks} markah): ${typeof body.question === 'string' ? body.question : ''}
Skema / Rubrik Pemarkahan:
${rubricPoints.map((p, idx) => `${idx + 1}. ${p}`).join('\n')}

Jawapan Pelajar:
"${studentAnswer}"

Berikan markah yang adil daripada ${marks}, senarai isi yang berjaya dijawab, isi yang masih tertinggal, serta cadangan penambahbaikan yang mesra dan membina.`;

      const response = await generateWithRetry({
        contents: [{ role: 'user', parts: [{ text: prompt }] }],
        systemInstruction:
          'Anda pemeriksa kertas Ekonomi SPM KSSM yang adil, menggalakkan pelajar, dan menilai berdasarkan Fakta, Huraian serta Contoh yang tepat.',
        responseSchema: KBAT_GRADE_SCHEMA,
      });

      const parsed = JSON.parse(response.text || '{}');
      return res.json({
        score: typeof parsed.score === 'number' ? Math.min(Math.max(0, Math.round(parsed.score)), marks) : 0,
        maxMarks: marks,
        level: parsed.level || 'Sederhana',
        feedback: parsed.feedback || 'Jawapan diterima.',
        matchedPoints: Array.isArray(parsed.matchedPoints) ? parsed.matchedPoints : [],
        missingPoints: Array.isArray(parsed.missingPoints) ? parsed.missingPoints : [],
        modelAnswerTip: parsed.modelAnswerTip || '',
      });
    } catch (err) {
      console.error('[/api/tutor/kbat] Ralat:', err);
      return res.status(500).json({ error: 'Gagal menyemak jawapan KBAT buat masa ini.' });
    }
  });

  app.post('/api/tutor/tts', async (req: Request, res: Response) => {
    try {
      if (!process.env.GEMINI_API_KEY) {
        return res.status(503).json({ error: 'GEMINI_API_KEY belum dikonfigurasi.' });
      }

      const body = req.body as { text?: unknown; language?: unknown };
      const rawText = typeof body.text === 'string' ? body.text : '';
      const cleanText = cleanTextForSpeech(rawText);
      if (!cleanText) {
        return res.status(400).json({ error: 'Teks untuk suara tidak boleh kosong.' });
      }

      const lang = body.language === 'en' ? 'en' : 'ms';
      const cacheKey = `${lang}:${cleanText}`;
      const cached = ttsCache.get(cacheKey);
      if (cached) {
        return res.json({ audioBase64: cached, mimeType: 'audio/wav', cached: true });
      }

      const stylePrompt =
        lang === 'en'
          ? 'Warm, natural, conversational male Malaysian Economics teacher speaking clearly in English with relaxed human pacing, gentle warmth, and friendly instructional intonation'
          : 'Warm, natural, conversational male Malaysian teacher speaking clearly in Bahasa Melayu with relaxed human pacing, gentle warmth, and friendly instructional intonation';

      let lastErr: unknown;
      const ttsOnlyModels = TTS_MODELS.filter((m) => m.includes('tts'));
      for (const model of ttsOnlyModels) {
        for (const useMetadata of [false, true]) {
          try {
            const parts = useMetadata
              ? [{ text: cleanText, speechMetadata: { style: stylePrompt } } as never]
              : [{ text: cleanText }];

            const response = await ai.models.generateContent({
              model,
              contents: [{ role: 'user', parts }],
              config: {
                responseModalities: ['AUDIO'],
                speechConfig: {
                  voiceConfig: {
                    prebuiltVoiceConfig: { voiceName: 'Charon' },
                  },
                },
              },
            });

            const inlinePart = response.candidates?.[0]?.content?.parts?.find(
              (p) => p.inlineData?.data
            )?.inlineData;

            if (inlinePart?.data) {
              const wavBase64 = ensureWavBase64(inlinePart.data, inlinePart.mimeType);
              if (ttsCache.size >= MAX_TTS_CACHE) {
                const firstKey = ttsCache.keys().next().value;
                if (firstKey) ttsCache.delete(firstKey);
              }
              ttsCache.set(cacheKey, wavBase64);
              return res.json({ audioBase64: wavBase64, mimeType: 'audio/wav', model });
            }
          } catch (err) {
            lastErr = err;
            console.warn(
              `[TTS Fallback] Model ${model} (metadata=${useMetadata}) gagal:`,
              err instanceof Error ? err.message : err
            );
          }
        }
      }

      console.error('[/api/tutor/tts] Semua model TTS gagal:', lastErr);
      return res.status(503).json({ error: 'Penjanaan suara tidak tersedia buat sementara waktu.' });
    } catch (err) {
      console.error('[/api/tutor/tts] Ralat pelayan:', err);
      return res.status(500).json({ error: 'Ralat dalaman pelayan TTS.' });
    }
  });

  if (!isProd) {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(__dirname, 'dist');
    app.use(express.static(distDir));
    app.get('*', (_req: Request, res: Response) => {
      res.sendFile(path.join(distDir, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Ekonomi Tingkatan 5 KSSM berjalan di http://0.0.0.0:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error('Gagal memulakan pelayan:', err);
  process.exit(1);
});
