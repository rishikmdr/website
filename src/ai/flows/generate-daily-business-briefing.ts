'use server';
/**
 * @fileOverview Generates a daily business briefing in audio format from key business metrics.
 *
 * - generateDailyBusinessBriefing - A function that generates the daily business briefing.
 * - GenerateDailyBusinessBriefingInput - The input type for the generateDailyBusinessBriefing function.
 * - GenerateDailyBusinessBriefingOutput - The return type for the generateDailyBusinessBriefing function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';
import wav from 'wav';

const GenerateDailyBusinessBriefingInputSchema = z.object({
  keyMetrics: z.string().describe('Key business metrics to summarize.'),
});
export type GenerateDailyBusinessBriefingInput = z.infer<typeof GenerateDailyBusinessBriefingInputSchema>;

const GenerateDailyBusinessBriefingOutputSchema = z.object({
  media: z.string().describe('The audio data URI of the daily business briefing.'),
});
export type GenerateDailyBusinessBriefingOutput = z.infer<typeof GenerateDailyBusinessBriefingOutputSchema>;

export async function generateDailyBusinessBriefing(input: GenerateDailyBusinessBriefingInput): Promise<GenerateDailyBusinessBriefingOutput> {
  return generateDailyBusinessBriefingFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateDailyBusinessBriefingPrompt',
  input: {schema: GenerateDailyBusinessBriefingInputSchema},
  prompt: `You are an AI assistant that generates a short (2-minute) audio briefing summarizing the state of the business based on the provided key metrics. The briefing should be concise and easy to understand for a non-technical CEO.\n\nKey Metrics:\n{{{keyMetrics}}}`,
});

const generateDailyBusinessBriefingFlow = ai.defineFlow(
  {
    name: 'generateDailyBusinessBriefingFlow',
    inputSchema: GenerateDailyBusinessBriefingInputSchema,
    outputSchema: GenerateDailyBusinessBriefingOutputSchema,
  },
  async (input) => {
    const {text} = await prompt(input);

    const { media } = await ai.generate({
      model: 'googleai/gemini-2.5-flash-preview-tts',
      config: {
        responseModalities: ['AUDIO'],
        speechConfig: {
          voiceConfig: {
            prebuiltVoiceConfig: { voiceName: 'Algenib' },
          },
        },
      },
      prompt: text,
    });

    if (!media) {
      throw new Error('no media returned');
    }

    const audioBuffer = Buffer.from(
      media.url.substring(media.url.indexOf(',') + 1),
      'base64'
    );

    return {
      media: 'data:audio/wav;base64,' + (await toWav(audioBuffer)),
    };
  }
);

async function toWav(
  pcmData: Buffer,
  channels = 1,
  rate = 24000,
  sampleWidth = 2
): Promise<string> {
  return new Promise((resolve, reject) => {
    const writer = new wav.Writer({
      channels,
      sampleRate: rate,
      bitDepth: sampleWidth * 8,
    });

    let bufs = [] as any[];
    writer.on('error', reject);
    writer.on('data', function (d) {
      bufs.push(d);
    });
    writer.on('end', function () {
      resolve(Buffer.concat(bufs).toString('base64'));
    });

    writer.write(pcmData);
    writer.end();
  });
}
