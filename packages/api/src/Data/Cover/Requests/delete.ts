import { client } from '#Data/client.js';
import { RequestError } from '#errors/RequestError.js';
import { operations } from '#spec/Data-API.js';
import { EndpointOptions } from '#types/EndpointOptions.js';

export const DELETE_SCOPE = 'cover.requests:delete';

/** Delete Cover: Requests */
export async function delete_({ 
  id, 
  ...rest
}: EndpointOptions<operations, 'delete_cover_requests'>): Promise<void> {
  const { error } = await client().DELETE('/cover/requests/{id}', {
    params: { path: { id,  }, ...rest }
  });
  if (error) {
    throw new RequestError(
      'Error deleting Request',
      {
        component: DELETE_SCOPE,
        cause: error
      }
    );
  }
}