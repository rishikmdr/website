'use server';
/**
 * @fileOverview AI flow that integrates with workflow tools (Slack, Jira) to suggest specific actions.
 *
 * - injectActionableInsights - A function that handles the process of injecting actionable insights into workflow tools.
 * - InjectActionableInsightsInput - The input type for the injectActionableInsights function.
 * - InjectActionableInsightsOutput - The return type for the injectActionableInsights function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const InjectActionableInsightsInputSchema = z.object({
  currentWorkflowState: z
    .string()
    .describe('The current state of the workflow, as a text description.'),
  relevantDataset: z
    .string()
    .describe(
      'A relevant dataset represented as a string.  The format and content should be interpretable in the context of the currentWorkflowState.'
    ),
  workflowTool: z
    .enum(['Slack', 'Jira'])
    .describe('The workflow tool to inject the insights into.'),
});
export type InjectActionableInsightsInput = z.infer<
  typeof InjectActionableInsightsInputSchema
>;

const InjectActionableInsightsOutputSchema = z.object({
  actionableInsight: z
    .string()
    .describe(
      'A specific action suggested by the AI, formatted for direct injection into the specified workflow tool.'
    ),
  explanation: z
    .string()
    .describe('A brief explanation of why this action is recommended.'),
});
export type InjectActionableInsightsOutput = z.infer<
  typeof InjectActionableInsightsOutputSchema
>;

export async function injectActionableInsights(
  input: InjectActionableInsightsInput
): Promise<InjectActionableInsightsOutput> {
  return injectActionableInsightsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'injectActionableInsightsPrompt',
  input: {schema: InjectActionableInsightsInputSchema},
  output: {schema: InjectActionableInsightsOutputSchema},
  prompt: `You are an AI assistant designed to analyze workflow states and relevant datasets to provide actionable insights that can be directly injected into workflow tools like Slack and Jira.

  Given the current workflow state: {{{currentWorkflowState}}}
  And the following relevant dataset: {{{relevantDataset}}}

  Determine a specific action that should be taken and provide a brief explanation of why that action is recommended. Format the actionable insight for direct use in {{{workflowTool}}}.
  Ensure the action is specific and immediately implementable.

  Output:
  Actionable Insight: [The actionable insight formatted for {{{workflowTool}}}]
  Explanation: [A brief explanation of the action]`,
});

const injectActionableInsightsFlow = ai.defineFlow(
  {
    name: 'injectActionableInsightsFlow',
    inputSchema: InjectActionableInsightsInputSchema,
    outputSchema: InjectActionableInsightsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
