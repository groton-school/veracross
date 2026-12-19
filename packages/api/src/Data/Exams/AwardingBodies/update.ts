import { client } from '#Data/client.js';
import { RequestError } from '#errors/RequestError.js';
import { operations } from '#spec/Data-API.js';
import { EndpointOptions } from '#types/EndpointOptions.js';
import { RequestData } from '#types/RequestBody.js';

export type AwardingBodyPatch = RequestData<operations, 'update_exams_awarding_bodies'>;

export const UPDATE_SCOPE = 'exams.awarding_bodies:update';

/** Update Exams: Awarding Bodies */
export async function update({ 
  id, 
  data,
  ...rest
}: EndpointOptions<operations, 'update_exams_awarding_bodies'>): Promise<void> {
  const { error } = await client().PATCH('/exams/awarding_bodies/{id}', {
    params: { path: { id,  }, ...rest },
    body: { data }
  });
  if (error) {
    throw new RequestError(
      'Error updating AwardingBody',
      {
        component: UPDATE_SCOPE,
        cause: error
      }
    );
  }
}