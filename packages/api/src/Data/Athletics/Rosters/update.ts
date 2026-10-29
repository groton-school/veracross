import { client } from '#Data/client.js';
import { RequestError } from '#errors/RequestError.js';
import { operations } from '#spec/Data-API.js';
import { EndpointOptions } from '#types/EndpointOptions.js';
import { RequestData } from '#types/RequestBody.js';

export type RosterPatch = RequestData<operations, 'update_athletics_rosters'>;

export const UPDATE_SCOPE = 'athletics.rosters:update';

/** Update Athletics: Rosters */
export async function update({ 
  id, 
  data,
  ...rest
}: EndpointOptions<operations, 'update_athletics_rosters'>): Promise<void> {
  const { error } = await client().PATCH('/athletics/rosters/{id}', {
    params: { path: { id,  }, ...rest },
    body: { data }
  });
  if (error) {
    throw new RequestError(
      'Error updating Roster',
      {
        component: UPDATE_SCOPE,
        cause: error
      }
    );
  }
}