'use server';
/**
 * @fileOverview An AI agent for simulating project failure scenarios.
 *
 * - simulateProjectFailureScenarios - A function that handles the project failure simulation process.
 * - SimulateProjectFailureScenariosInput - The input type for the simulateProjectFailureScenarios function.
 * - SimulateProjectFailureScenariosOutput - The return type for the simulateProjectFailureScenarios function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SimulateProjectFailureScenariosInputSchema = z.object({
  projectDescription: z
    .string()
    .describe('A detailed description of the project.'),
  projectGoals: z.string().describe('The goals and objectives of the project.'),
  projectAssumptions: z
    .string()
    .describe('The key assumptions underlying the project.'),
  potentialRisks: z
    .string()
    .describe('Any known potential risks or challenges.'),
  numberSimulations: z
    .number()
    .int()
    .min(1)
    .max(10)
    .default(3)
    .describe('The number of disaster scenarios to simulate.'),
});
export type SimulateProjectFailureScenariosInput = z.infer<
  typeof SimulateProjectFailureScenariosInputSchema
>;

const SimulateProjectFailureScenariosOutputSchema = z.object({
  failureScenarios: z
    .array(z.string())
    .describe('A list of potential failure scenarios and their impact.'),
  mitigationStrategies: z
    .array(z.string())
    .describe('Recommended mitigation strategies for each failure scenario.'),
});
export type SimulateProjectFailureScenariosOutput = z.infer<
  typeof SimulateProjectFailureScenariosOutputSchema
>;

export async function simulateProjectFailureScenarios(
  input: SimulateProjectFailureScenariosInput
): Promise<SimulateProjectFailureScenariosOutput> {
  return simulateProjectFailureScenariosFlow(input);
}

const prompt = ai.definePrompt({
  name: 'simulateProjectFailureScenariosPrompt',
  input: {schema: SimulateProjectFailureScenariosInputSchema},
  output: {schema: SimulateProjectFailureScenariosOutputSchema},
  prompt: `You are a strategic planning expert tasked with identifying potential failure points in projects.

You will run several disaster simulations based on the project description, goals, assumptions, and potential risks provided.

For each simulation, describe a potential failure scenario and its impact. Then, recommend mitigation strategies to prevent or minimize the impact of the failure.

Project Description: {{{projectDescription}}}
Project Goals: {{{projectGoals}}}
Project Assumptions: {{{projectAssumptions}}}
Potential Risks: {{{potentialRisks}}}

Please generate {{numberSimulations}} distinct failure scenarios and corresponding mitigation strategies.

Format your output as a JSON object with two fields:
failureScenarios: An array of strings, where each string describes a failure scenario and its potential impact.
mitigationStrategies: An array of strings, where each string provides mitigation strategies for the corresponding failure scenario.

Ensure that the failure scenarios are realistic and the mitigation strategies are actionable.
`,
});

const simulateProjectFailureScenariosFlow = ai.defineFlow(
  {
    name: 'simulateProjectFailureScenariosFlow',
    inputSchema: SimulateProjectFailureScenariosInputSchema,
    outputSchema: SimulateProjectFailureScenariosOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
