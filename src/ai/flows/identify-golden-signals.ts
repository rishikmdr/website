'use server';

/**
 * @fileOverview Extracts the most critical 'Golden Signals' from a dataset for C-suite executives.
 *
 * - identifyGoldenSignals - A function that analyzes datasets and extracts critical insights.
 * - IdentifyGoldenSignalsInput - The input type for the identifyGoldenSignals function.
 * - IdentifyGoldenSignalsOutput - The return type for the identifyGoldenSignals function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const IdentifyGoldenSignalsInputSchema = z.object({
  datasetDescription: z
    .string()
    .describe(
      'A description of the dataset, including its source, size, and key features.'
    ),
  dataSample: z
    .string()
    .describe(
      'A sample of the data (e.g., a few rows of a CSV file or a JSON object) to illustrate its structure and content.'
    ),
  businessObjective: z
    .string()
    .describe(
      'The primary business objective or question that the C-suite executive wants to address with this data.'
    ),
  expectedOutputFormat: z
    .string()
    .default("A summary of the dataset's golden signals, including specific insights and their potential impact on the business objective.")
    .describe(
      'The desired format for the golden signals output.  Should be optimized for a C-suite audience.'
    ),
});
export type IdentifyGoldenSignalsInput = z.infer<
  typeof IdentifyGoldenSignalsInputSchema
>;

const IdentifyGoldenSignalsOutputSchema = z.object({
  goldenSignalsSummary: z
    .string()
    .describe(
      'A concise summary of the most critical insights (golden signals) extracted from the dataset, tailored for a C-suite audience.'
    ),
  keyMetrics: z
    .string()
    .describe(
      'The key metrics identified as most relevant to the business objective.'
    ),
  potentialImpact: z
    .string()
    .describe(
      'An assessment of the potential impact of these insights on the business, including potential revenue implications or cost savings.'
    ),
});
export type IdentifyGoldenSignalsOutput = z.infer<
  typeof IdentifyGoldenSignalsOutputSchema
>;

export async function identifyGoldenSignals(
  input: IdentifyGoldenSignalsInput
): Promise<IdentifyGoldenSignalsOutput> {
  return identifyGoldenSignalsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'identifyGoldenSignalsPrompt',
  input: {schema: IdentifyGoldenSignalsInputSchema},
  output: {schema: IdentifyGoldenSignalsOutputSchema},
  prompt: `You are an AI assistant expert in data analysis, particularly adept at identifying "golden signals" within complex datasets.

You are tasked with analyzing a dataset described below and extracting the most critical insights relevant to the specified business objective.

Dataset Description: {{{datasetDescription}}}

Data Sample: {{{dataSample}}}

Business Objective: {{{businessObjective}}}

Instructions: Analyze the provided dataset description and data sample to identify the key trends, patterns, and anomalies that directly relate to the business objective. Focus on extracting actionable insights that could significantly impact decision-making at the C-suite level.

Output:
In your response, provide the following information, tailored for a C-suite audience:

Golden Signals Summary: A concise narrative summarizing the most critical insights extracted from the dataset. This should be easily understandable and highlight the key takeaways.

Key Metrics: Identify and list the specific metrics that are most relevant to the business objective, based on your analysis of the dataset.

Potential Impact: Assess the potential impact of these insights on the business, including potential revenue implications, cost savings, or strategic advantages.

Format: {{{expectedOutputFormat}}}
`,
});

const identifyGoldenSignalsFlow = ai.defineFlow(
  {
    name: 'identifyGoldenSignalsFlow',
    inputSchema: IdentifyGoldenSignalsInputSchema,
    outputSchema: IdentifyGoldenSignalsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
