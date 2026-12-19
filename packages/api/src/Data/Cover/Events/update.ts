import { client } from '#Data/client.js';
import { RequestError } from '#errors/RequestError.js';
import { operations } from '#spec/Data-API.js';
import { EndpointOptions } from '#types/EndpointOptions.js';
import { RequestData } from '#types/RequestBody.js';

export type EventPatch = RequestData<operations, 'update_cover_events'>;

export const UPDATE_SCOPE = 'cover.events:update';

/** Update Cover: Events */
export async function update({ 
  id, 
  data,
  ...rest
}: EndpointOptions<operations, 'update_cover_events'>): Promise<void> {
  const { error } = await client().PATCH('/cover/events/{id}', {
    params: { path: { id,  }, ...rest },
    body: { data }
  });
  if (error) {
    throw new RequestError(
      'Error updating Event',
      {
        component: UPDATE_SCOPE,
        cause: error
      }
    );
  }
}