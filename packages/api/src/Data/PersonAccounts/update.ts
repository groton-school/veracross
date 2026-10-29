import { client } from '#Data/client.js';
import { RequestError } from '#errors/RequestError.js';
import { operations } from '#spec/Data-API.js';
import { EndpointOptions } from '#types/EndpointOptions.js';
import { RequestData } from '#types/RequestBody.js';

export type UpdatePersonAccountPatch = RequestData<operations, 'update_person_accounts'>;

export const UPDATE_SCOPE = 'person_accounts:update';

/** Update Person Accounts */
export async function update({ 
  id, 
  data,
  ...rest
}: EndpointOptions<operations, 'update_person_accounts'>): Promise<void> {
  const { error } = await client().PATCH('/person_accounts/{id}', {
    params: { path: { id,  }, ...rest },
    body: { data }
  });
  if (error) {
    throw new RequestError(
      'Error updating UpdatePersonAccount',
      {
        component: UPDATE_SCOPE,
        cause: error
      }
    );
  }
}