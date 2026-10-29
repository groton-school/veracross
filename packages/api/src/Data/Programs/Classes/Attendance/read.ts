import { client } from '#Data/client.js';
import { RequestError } from '#errors/RequestError.js';
import { operations } from '#spec/Data-API.js';
import { EndpointOptions } from '#types/EndpointOptions.js';
import { ResponseData } from '#types/ResponseBody.js'

export const READ_SCOPE = 'programs.classes.attendance:read';

export type ClassAttendance = ResponseData<operations, 'read_programs_class_attendance'>;

/** Read Programs: Class Attendance */
export async function read({ 
  internal_class_id, 
  id, 
  ...rest
}: EndpointOptions<operations, 'read_programs_class_attendance'>): Promise<ClassAttendance> {
  const {data,error} = await client().GET('/programs/classes/{internal_class_id}/attendance/{id}', {
    params: { path: { internal_class_id, id,  }, ...rest }
  });
  if (error) {
    throw new RequestError(
      'Error retrieving ClassAttendance',
      {
        component: READ_SCOPE,
        cause: error
      }
    );
  }
  return data.data;
}