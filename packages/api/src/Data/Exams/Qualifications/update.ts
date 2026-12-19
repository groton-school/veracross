import { client } from '#Data/client.js';
import { RequestError } from '#errors/RequestError.js';
import { operations } from '#spec/Data-API.js';
import { EndpointOptions } from '#types/EndpointOptions.js';
import { RequestData } from '#types/RequestBody.js';

export type QualificationPatch = RequestData<operations, 'update_exams_qualifications'>;

export const UPDATE_SCOPE = 'exams.qualifications:update';

/** Update Exams: Qualifications */
export async function update({ 
  id, 
  data,
  ...rest
}: EndpointOptions<operations, 'update_exams_qualifications'>): Promise<void> {
  const { error } = await client().PATCH('/exams/qualifications/{id}', {
    params: { path: { id,  }, ...rest },
    body: { data }
  });
  if (error) {
    throw new RequestError(
      'Error updating Qualification',
      {
        component: UPDATE_SCOPE,
        cause: error
      }
    );
  }
}