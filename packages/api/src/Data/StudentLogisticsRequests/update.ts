import { client } from '#Data/client.js';
import { RequestError } from '#errors/RequestError.js';
import { operations } from '#spec/Data-API.js';
import { EndpointOptions } from '#types/EndpointOptions.js';
import { RequestData } from '#types/RequestBody.js';

export type UpdateStudentLogisticsRequestPatch = RequestData<operations, 'update_student_logistics_requests'>;

export const UPDATE_SCOPE = 'student_logistics_requests:update';

/** Update Student Logistics Requests */
export async function update({ 
  id, 
  data,
  ...rest
}: EndpointOptions<operations, 'update_student_logistics_requests'>): Promise<void> {
  const { error } = await client().PATCH('/student_logistics_requests/{id}', {
    params: { path: { id,  }, ...rest },
    body: { data }
  });
  if (error) {
    throw new RequestError(
      'Error updating UpdateStudentLogisticsRequest',
      {
        component: UPDATE_SCOPE,
        cause: error
      }
    );
  }
}