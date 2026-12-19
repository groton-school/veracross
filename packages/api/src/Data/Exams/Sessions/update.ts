import { client } from '#Data/client.js';
import { RequestError } from '#errors/RequestError.js';
import { operations } from '#spec/Data-API.js';
import { EndpointOptions } from '#types/EndpointOptions.js';
import { RequestData } from '#types/RequestBody.js';

export type SessionPatch = RequestData<operations, 'update_exams_sessions'>;

export const UPDATE_SCOPE = 'exams.sessions:update';

/** Update Exams: Sessions */
export async function update({ 
  id, 
  data,
  ...rest
}: EndpointOptions<operations, 'update_exams_sessions'>): Promise<void> {
  const { error } = await client().PATCH('/exams/sessions/{id}', {
    params: { path: { id,  }, ...rest },
    body: { data }
  });
  if (error) {
    throw new RequestError(
      'Error updating Session',
      {
        component: UPDATE_SCOPE,
        cause: error
      }
    );
  }
}