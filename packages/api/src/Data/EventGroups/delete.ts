import { client } from '#Data/client.js';
import { RequestError } from '#errors/RequestError.js';
import { operations } from '#spec/Data-API.js';
import { EndpointOptions } from '#types/EndpointOptions.js';

export const DELETE_SCOPE = 'event_groups:delete';

/** Delete Event Groups */
export async function delete_({ 
  id, 
  ...rest
}: EndpointOptions<operations, 'delete_event_groups'>): Promise<void> {
  const { error } = await client().DELETE('/event_groups/{id}', {
    params: { path: { id,  }, ...rest }
  });
  if (error) {
    throw new RequestError(
      'Error deleting DeleteEventGroup',
      {
        component: DELETE_SCOPE,
        cause: error
      }
    );
  }
}