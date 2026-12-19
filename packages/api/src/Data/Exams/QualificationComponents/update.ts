import { client } from '#Data/client.js';
import { RequestError } from '#errors/RequestError.js';
import { operations } from '#spec/Data-API.js';
import { EndpointOptions } from '#types/EndpointOptions.js';
import { RequestData } from '#types/RequestBody.js';

export type QualificationComponentPatch = RequestData<operations, 'update_exams_qualification_components'>;

export const UPDATE_SCOPE = 'exams.qualification_components:update';

/** Update Exams: Qualification Components */
export async function update({ 
  id, 
  data,
  ...rest
}: EndpointOptions<operations, 'update_exams_qualification_components'>): Promise<void> {
  const { error } = await client().PATCH('/exams/qualification_components/{id}', {
    params: { path: { id,  }, ...rest },
    body: { data }
  });
  if (error) {
    throw new RequestError(
      'Error updating QualificationComponent',
      {
        component: UPDATE_SCOPE,
        cause: error
      }
    );
  }
}