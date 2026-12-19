import { client } from '#Data/client.js';
import { RequestError } from '#errors/RequestError.js';
import { operations } from '#spec/Data-API.js';
import { EndpointOptions } from '#types/EndpointOptions.js';

export const DELETE_SCOPE = 'exams.sessions:delete';

/** Delete Exams: Sessions */
export async function delete_({ 
  id, 
  ...rest
}: EndpointOptions<operations, 'delete_exams_sessions'>): Promise<void> {
  const { error } = await client().DELETE('/exams/sessions/{id}', {
    params: { path: { id,  }, ...rest }
  });
  if (error) {
    throw new RequestError(
      'Error deleting Session',
      {
        component: DELETE_SCOPE,
        cause: error
      }
    );
  }
}