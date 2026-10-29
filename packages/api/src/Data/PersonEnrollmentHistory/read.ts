import { client } from '#Data/client.js';
import { RequestError } from '#errors/RequestError.js';
import { operations } from '#spec/Data-API.js';
import { EndpointOptions } from '#types/EndpointOptions.js';
import { ResponseData } from '#types/ResponseBody.js'

export const READ_SCOPE = 'person_enrollment_history:read';

export type ReadPersonEnrollmentHistory = ResponseData<operations, 'read_person_enrollment_history'>;

/** Read Person Enrollment History */
export async function read({ 
  id, 
  ...rest
}: EndpointOptions<operations, 'read_person_enrollment_history'>): Promise<ReadPersonEnrollmentHistory> {
  const {data,error} = await client().GET('/person_enrollment_history/{id}', {
    params: { path: { id,  }, ...rest }
  });
  if (error) {
    throw new RequestError(
      'Error retrieving ReadPersonEnrollmentHistory',
      {
        component: READ_SCOPE,
        cause: error
      }
    );
  }
  return data.data;
}