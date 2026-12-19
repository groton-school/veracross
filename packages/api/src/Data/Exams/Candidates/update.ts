import { client } from '#Data/client.js';
import { RequestError } from '#errors/RequestError.js';
import { operations } from '#spec/Data-API.js';
import { EndpointOptions } from '#types/EndpointOptions.js';
import { RequestData } from '#types/RequestBody.js';

export type CandidatePatch = RequestData<operations, 'update_exams_candidates'>;

export const UPDATE_SCOPE = 'exams.candidates:update';

/** Update Exams: Candidates */
export async function update({ 
  id, 
  data,
  ...rest
}: EndpointOptions<operations, 'update_exams_candidates'>): Promise<void> {
  const { error } = await client().PATCH('/exams/candidates/{id}', {
    params: { path: { id,  }, ...rest },
    body: { data }
  });
  if (error) {
    throw new RequestError(
      'Error updating Candidate',
      {
        component: UPDATE_SCOPE,
        cause: error
      }
    );
  }
}