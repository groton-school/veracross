import { client } from '#Data/client.js';
import { RequestError } from '#errors/RequestError.js';
import { operations } from '#spec/Data-API.js';
import { EndpointOptions } from '#types/EndpointOptions.js';
import { RequestData } from '#types/RequestBody.js';

export type UpdateContactInfoPatch = RequestData<operations, 'update_contact_info'>;

export const UPDATE_SCOPE = 'contact_info:update';

/** Update Contact Info */
export async function update({ 
  id, 
  data,
  ...rest
}: EndpointOptions<operations, 'update_contact_info'>): Promise<void> {
  const { error } = await client().PATCH('/contact_info/{id}', {
    params: { path: { id,  }, ...rest },
    body: { data }
  });
  if (error) {
    throw new RequestError(
      'Error updating UpdateContactInfo',
      {
        component: UPDATE_SCOPE,
        cause: error
      }
    );
  }
}