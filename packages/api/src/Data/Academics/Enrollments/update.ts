import { client } from '#Data/client.js';
import { RequestError } from '#errors/RequestError.js';
import { operations } from '#spec/Data-API.js';
import { EndpointOptions } from '#types/EndpointOptions.js';
import { RequestData } from '#types/RequestBody.js';

export type EnrollmentPatch = RequestData<operations, 'update_academics_enrollments'>;

export const UPDATE_SCOPE = 'academics.enrollments:update';

/** Update Academics: Enrollments */
export async function update({ 
  id, 
  data,
  ...rest
}: EndpointOptions<operations, 'update_academics_enrollments'>): Promise<void> {
  const { error } = await client().PATCH('/academics/enrollments/{id}', {
    params: { path: { id,  }, ...rest },
    body: { data }
  });
  if (error) {
    throw new RequestError(
      'Error updating Enrollment',
      {
        component: UPDATE_SCOPE,
        cause: error
      }
    );
  }
}