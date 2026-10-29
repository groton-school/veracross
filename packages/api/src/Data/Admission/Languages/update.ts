import { client } from '#Data/client.js';
import { RequestError } from '#errors/RequestError.js';
import { operations } from '#spec/Data-API.js';
import { EndpointOptions } from '#types/EndpointOptions.js';
import { RequestData } from '#types/RequestBody.js';

export type LanguagePatch = RequestData<operations, 'update_admission_languages'>;

export const UPDATE_SCOPE = 'admission.languages:update';

/** Update Admission: Languages */
export async function update({ 
  id, 
  data,
  ...rest
}: EndpointOptions<operations, 'update_admission_languages'>): Promise<void> {
  const { error } = await client().PATCH('/admission/languages/{id}', {
    params: { path: { id,  }, ...rest },
    body: { data }
  });
  if (error) {
    throw new RequestError(
      'Error updating Language',
      {
        component: UPDATE_SCOPE,
        cause: error
      }
    );
  }
}