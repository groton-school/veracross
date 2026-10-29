import { client } from '#Data/client.js';
import { RequestError } from '#errors/RequestError.js';
import { operations } from '#spec/Data-API.js';
import { EndpointOptions } from '#types/EndpointOptions.js';
import { ResponseData } from '#types/ResponseBody.js'

export const READ_SCOPE = 'boarding.dorms.attendance:read';

export type DormAttendance = ResponseData<operations, 'read_boarding_dorm_attendance'>;

/** Read Boarding: Dorm Attendance */
export async function read({ 
  internal_dorm_id, 
  id, 
  ...rest
}: EndpointOptions<operations, 'read_boarding_dorm_attendance'>): Promise<DormAttendance> {
  const {data,error} = await client().GET('/boarding/dorms/{internal_dorm_id}/attendance/{id}', {
    params: { path: { internal_dorm_id, id,  }, ...rest }
  });
  if (error) {
    throw new RequestError(
      'Error retrieving DormAttendance',
      {
        component: READ_SCOPE,
        cause: error
      }
    );
  }
  return data.data;
}