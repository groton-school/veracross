import { client } from '#Data/client.js';
import { RequestError } from '#errors/RequestError.js';
import { operations } from '#spec/Data-API.js';
import { EndpointOptions } from '#types/EndpointOptions.js';

export const DELETE_SCOPE = 'events.event_attendance:delete';

/** Delete Events: Attendance */
export async function delete_({ 
  id, 
  ...rest
}: EndpointOptions<operations, 'delete_events_attendance'>): Promise<void> {
  const { error } = await client().DELETE('/events/event_attendance/{id}', {
    params: { path: { id,  }, ...rest }
  });
  if (error) {
    throw new RequestError(
      'Error deleting Attendance',
      {
        component: DELETE_SCOPE,
        cause: error
      }
    );
  }
}