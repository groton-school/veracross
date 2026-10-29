import { client } from '#Data/client.js';
import { RequestError } from '#errors/RequestError.js';
import { operations } from '#spec/Data-API.js';
import { EndpointOptions } from '#types/EndpointOptions.js';
import { RequestData } from '#types/RequestBody.js';

export type DormStudentPatch = RequestData<operations, 'update_boarding_dorm_students'>;

export const UPDATE_SCOPE = 'boarding.dorms.students:update';

/** Update Boarding: Dorm Students */
export async function update({ 
  internal_dorm_id, 
  id, 
  data,
  ...rest
}: EndpointOptions<operations, 'update_boarding_dorm_students'>): Promise<void> {
  const { error } = await client().PATCH('/boarding/dorms/{internal_dorm_id}/students/{id}', {
    params: { path: { internal_dorm_id, id,  }, ...rest },
    body: { data }
  });
  if (error) {
    throw new RequestError(
      'Error updating DormStudent',
      {
        component: UPDATE_SCOPE,
        cause: error
      }
    );
  }
}