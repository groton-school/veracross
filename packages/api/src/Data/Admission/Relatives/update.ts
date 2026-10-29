import { client } from '#Data/client.js';
import { RequestError } from '#errors/RequestError.js';
import { operations } from '#spec/Data-API.js';
import { EndpointOptions } from '#types/EndpointOptions.js';
import { RequestData } from '#types/RequestBody.js';

export type RelativePatch = RequestData<operations, 'update_admission_relatives'>;

export const UPDATE_SCOPE = 'admission.relatives:update';

/** Update Admission: Relatives */
export async function update({ 
  id, 
  data,
  ...rest
}: EndpointOptions<operations, 'update_admission_relatives'>): Promise<void> {
  const { error } = await client().PATCH('/admission/relatives/{id}', {
    params: { path: { id,  }, ...rest },
    body: { data }
  });
  if (error) {
    throw new RequestError(
      'Error updating Relative',
      {
        component: UPDATE_SCOPE,
        cause: error
      }
    );
  }
}