import { client } from '#Data/client.js';
import { RequestError } from '#errors/RequestError.js';
import { operations } from '#spec/Data-API.js';
import { EndpointOptions } from '#types/EndpointOptions.js';
import { ResponseData } from '#types/ResponseBody.js'

export const READ_SCOPE = 'master_attendance:read';

export type ReadMasterAttendance = ResponseData<operations, 'read_master_attendance'>;

/** Read Master Attendance */
export async function read({ 
  id, 
  ...rest
}: EndpointOptions<operations, 'read_master_attendance'>): Promise<ReadMasterAttendance> {
  const {data,error} = await client().GET('/master_attendance/{id}', {
    params: { path: { id,  }, ...rest }
  });
  if (error) {
    throw new RequestError(
      'Error retrieving ReadMasterAttendance',
      {
        component: READ_SCOPE,
        cause: error
      }
    );
  }
  return data.data;
}