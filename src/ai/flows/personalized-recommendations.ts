'use server';

/**
 * @fileOverview AI-powered personalized movie and TV show recommendations based on viewing history.
 *
 * - getPersonalizedRecommendations - A function that retrieves personalized content recommendations.
 * - PersonalizedRecommendationsInput - The input type for the getPersonalizedRecommendations function.
 * - PersonalizedRecommendationsOutput - The return type for the getPersonalizedRecommendations function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const PersonalizedRecommendationsInputSchema = z.object({
  viewingHistory: z
    .array(
      z.object({
        title: z.string().describe('Title of the movie or TV show watched.'),
        genre: z.string().describe('Genre of the movie or TV show.'),
        rating: z.number().describe('Rating given by the user.'),
      })
    )
    .describe('The user viewing history.'),
  numberOfRecommendations: z
    .number()
    .default(5)
    .describe('The number of recommendations to return.'),
});

export type PersonalizedRecommendationsInput = z.infer<
  typeof PersonalizedRecommendationsInputSchema
>;

const PersonalizedRecommendationsOutputSchema = z.object({
  recommendations: z.array(
    z.object({
      title: z.string().describe('Title of the recommended movie or TV show.'),
      genre: z.string().describe('Genre of the recommended movie or TV show.'),
      reason: z.string().describe('The reason for this recommendation.'),
    })
  ),
});

export type PersonalizedRecommendationsOutput = z.infer<
  typeof PersonalizedRecommendationsOutputSchema
>;

export async function getPersonalizedRecommendations(
  input: PersonalizedRecommendationsInput
): Promise<PersonalizedRecommendationsOutput> {
  return personalizedRecommendationsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'personalizedRecommendationsPrompt',
  input: {schema: PersonalizedRecommendationsInputSchema},
  output: {schema: PersonalizedRecommendationsOutputSchema},
  prompt: `You are an AI movie and TV show recommendation expert. Given a user's viewing history, you will provide personalized recommendations.

  Here is the user's viewing history:
  {{#each viewingHistory}}
  - Title: {{this.title}}, Genre: {{this.genre}}, Rating: {{this.rating}}
  {{/each}}

  Provide {{numberOfRecommendations}} recommendations for movies and TV shows the user might enjoy. For each recommendation, explain why you are recommending it based on their viewing history.
  Format the output as a JSON object with a 'recommendations' array. Each object in the array should have 'title', 'genre', and 'reason' fields.
  `,
});

const personalizedRecommendationsFlow = ai.defineFlow(
  {
    name: 'personalizedRecommendationsFlow',
    inputSchema: PersonalizedRecommendationsInputSchema,
    outputSchema: PersonalizedRecommendationsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
