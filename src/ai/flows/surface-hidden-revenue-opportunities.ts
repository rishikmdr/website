'use server';
/**
 * @fileOverview Implements the Revenue Archaeologist flow, which uses AI to analyze old, archived datasets
 * and identify hidden revenue opportunities for established companies.
 *
 * - surfaceHiddenRevenueOpportunities - An async function that takes an archived dataset description as input
 *   and returns a summary of potential revenue opportunities.
 * - SurfaceHiddenRevenueOpportunitiesInput - The input type for the surfaceHiddenRevenueOpportunities function.
 * - SurfaceHiddenRevenueOpportunitiesOutput - The return type for the surfaceHiddenRevenueOpportunities function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SurfaceHiddenRevenueOpportunitiesInputSchema = z.object({
  datasetDescription: z.string().describe('A detailed description of the old, archived dataset to be analyzed.'),
});
export type SurfaceHiddenRevenueOpportunitiesInput = z.infer<typeof SurfaceHiddenRevenueOpportunitiesInputSchema>;

const SurfaceHiddenRevenueOpportunitiesOutputSchema = z.object({
  revenueOpportunities: z.string().describe('A summary of potential revenue opportunities identified in the dataset.'),
});
export type SurfaceHiddenRevenueOpportunitiesOutput = z.infer<typeof SurfaceHiddenRevenueOpportunitiesOutputSchema>;

export async function surfaceHiddenRevenueOpportunities(input: SurfaceHiddenRevenueOpportunitiesInput): Promise<SurfaceHiddenRevenueOpportunitiesOutput> {
  return surfaceHiddenRevenueOpportunitiesFlow(input);
}

const prompt = ai.definePrompt({
  name: 'surfaceHiddenRevenueOpportunitiesPrompt',
  input: {schema: SurfaceHiddenRevenueOpportunitiesInputSchema},
  output: {schema: SurfaceHiddenRevenueOpportunitiesOutputSchema},
  prompt: `You are a Revenue Archaeologist, an expert in identifying hidden revenue opportunities in old, archived datasets.

  Analyze the following dataset description and identify potential revenue opportunities:
  \"{{{datasetDescription}}}\".

  Provide a detailed summary of these opportunities, including specific recommendations on how to leverage them to boost the bottom line.
`,
});

const surfaceHiddenRevenueOpportunitiesFlow = ai.defineFlow(
  {
    name: 'surfaceHiddenRevenueOpportunitiesFlow',
    inputSchema: SurfaceHiddenRevenueOpportunitiesInputSchema,
    outputSchema: SurfaceHiddenRevenueOpportunitiesOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
