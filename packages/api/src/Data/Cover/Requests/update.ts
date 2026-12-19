import { client } from '#Data/client.js';
import { RequestError } from '#errors/RequestError.js';
import { operations } from '#spec/Data-API.js';
import { EndpointOptions } from '#types/EndpointOptions.js';
import { RequestData } from '#types/RequestBody.js';

export type RequestPatch = RequestData<operations, 'update_cover_requests'>;

export const UPDATE_SCOPE = 'cover.requests:update';

/** Update Cover: Requests */
export async function update({ 
  id, 
  data,
  ...rest
}: EndpointOptions<operations, 'update_cover_requests'>): Promise<void> {
  const { error } = await client().PATCH('/cover/requests/{id}', {
    params: { path: { id,  }, ...rest },
    body: { data }
  });
  if (error) {
    throw new RequestError(
      'Error updating Request',
      {
        component: UPDATE_SCOPE,
        cause: error
      }
    );
  }
}