import { client } from '#Data/client.js';
import { RequestError } from '#errors/RequestError.js';
import { operations } from '#spec/Data-API.js';
import { EndpointOptions } from '#types/EndpointOptions.js';
import { RequestData } from '#types/RequestBody.js';

export type IncidentPatch = RequestData<operations, 'update_exams_incidents'>;

export const UPDATE_SCOPE = 'exams.incidents:update';

/** Update Exams: Incidents */
export async function update({ 
  id, 
  data,
  ...rest
}: EndpointOptions<operations, 'update_exams_incidents'>): Promise<void> {
  const { error } = await client().PATCH('/exams/incidents/{id}', {
    params: { path: { id,  }, ...rest },
    body: { data }
  });
  if (error) {
    throw new RequestError(
      'Error updating Incident',
      {
        component: UPDATE_SCOPE,
        cause: error
      }
    );
  }
}