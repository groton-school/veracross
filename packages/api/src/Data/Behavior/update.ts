import { client } from '#Data/client.js';
import { RequestError } from '#errors/RequestError.js';
import { operations } from '#spec/Data-API.js';
import { EndpointOptions } from '#types/EndpointOptions.js';
import { RequestData } from '#types/RequestBody.js';

export type UpdateBehaviorPatch = RequestData<operations, 'update_behavior'>;

export const UPDATE_SCOPE = 'behavior:update';

/** Update Behavior */
export async function update({ 
  id, 
  data,
  ...rest
}: EndpointOptions<operations, 'update_behavior'>): Promise<void> {
  const { error } = await client().PATCH('/behavior/{id}', {
    params: { path: { id,  }, ...rest },
    body: { data }
  });
  if (error) {
    throw new RequestError(
      'Error updating UpdateBehavior',
      {
        component: UPDATE_SCOPE,
        cause: error
      }
    );
  }
}