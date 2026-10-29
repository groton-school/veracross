import { client } from '#Data/client.js';
import { RequestError } from '#errors/RequestError.js';
import { operations } from '#spec/Data-API.js';
import { EndpointOptions } from '#types/EndpointOptions.js';

export const DELETE_SCOPE = 'emergency_contacts:delete';

/** Delete Emergency Contacts */
export async function delete_({ 
  id, 
  ...rest
}: EndpointOptions<operations, 'delete_emergency_contacts'>): Promise<void> {
  const { error } = await client().DELETE('/emergency_contacts/{id}', {
    params: { path: { id,  }, ...rest }
  });
  if (error) {
    throw new RequestError(
      'Error deleting DeleteEmergencyContact',
      {
        component: DELETE_SCOPE,
        cause: error
      }
    );
  }
}