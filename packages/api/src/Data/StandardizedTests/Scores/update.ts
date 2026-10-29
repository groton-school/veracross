import { client } from '#Data/client.js';
import { RequestError } from '#errors/RequestError.js';
import { operations } from '#spec/Data-API.js';
import { EndpointOptions } from '#types/EndpointOptions.js';
import { RequestData } from '#types/RequestBody.js';

export type ScorePatch = RequestData<operations, 'update_standardized_tests_scores'>;

export const UPDATE_SCOPE = 'standardized_tests.scores:update';

/** Update Standardized Tests: Scores */
export async function update({ 
  id, 
  data,
  ...rest
}: EndpointOptions<operations, 'update_standardized_tests_scores'>): Promise<void> {
  const { error } = await client().PATCH('/standardized_tests/scores/{id}', {
    params: { path: { id,  }, ...rest },
    body: { data }
  });
  if (error) {
    throw new RequestError(
      'Error updating Score',
      {
        component: UPDATE_SCOPE,
        cause: error
      }
    );
  }
}