import { client } from '#Data/client.js';
import { RequestError } from '#errors/RequestError.js';
import { operations } from '#spec/Data-API.js';
import { EndpointOptions } from '#types/EndpointOptions.js';
import { RequestData } from '#types/RequestBody.js';

export type ApplicationPatch = RequestData<operations, 'update_admission_applications'>;

export const UPDATE_SCOPE = 'admission.applications:update';

/** Update Admission: Applications */
export async function update({ 
  application_id, 
  data,
  ...rest
}: EndpointOptions<operations, 'update_admission_applications'>): Promise<void> {
  const { error } = await client().PATCH('/admission/applications/{application_id}', {
    params: { path: { application_id,  }, ...rest },
    body: { data }
  });
  if (error) {
    throw new RequestError(
      'Error updating Application',
      {
        component: UPDATE_SCOPE,
        cause: error
      }
    );
  }
}