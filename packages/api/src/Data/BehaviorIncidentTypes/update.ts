import { client } from '#Data/client.js';
import { RequestError } from '#errors/RequestError.js';
import { operations } from '#spec/Data-API.js';
import { EndpointOptions } from '#types/EndpointOptions.js';
import { RequestData } from '#types/RequestBody.js';

export type UpdateBehaviorIncidentTypePatch = RequestData<operations, 'update_behavior_incident_types'>;

export const UPDATE_SCOPE = 'behavior_incident_types:update';

/** Update Behavior Incident Types */
export async function update({ 
  id, 
  data,
  ...rest
}: EndpointOptions<operations, 'update_behavior_incident_types'>): Promise<void> {
  const { error } = await client().PATCH('/behavior_incident_types/{id}', {
    params: { path: { id,  }, ...rest },
    body: { data }
  });
  if (error) {
    throw new RequestError(
      'Error updating UpdateBehaviorIncidentType',
      {
        component: UPDATE_SCOPE,
        cause: error
      }
    );
  }
}