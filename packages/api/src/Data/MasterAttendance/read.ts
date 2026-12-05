import { client } from '#Data/client.js';
import { RequestError } from '#errors/RequestError.js';
import { operations } from '#spec/Data-API.js';
import { EndpointOptions } from '#types/EndpointOptions.js';
import {
  expandValues,
  ResponseData,
  ResponseDataValuesExpanded
} from '#types/ResponseBody.js'

export const READ_SCOPE = 'master_attendance:read';

export type ReadMasterAttendance =
  | ResponseData<operations, 'read_master_attendance'>
  | ResponseDataValuesExpanded<operations, 'read_master_attendance'>;

/** Read Master Attendance */
export async function read({ 
  id, 
  ...rest
}: EndpointOptions<operations, 'read_master_attendance'> & {
  header?: never | undefined | { 'X-API-Value-Lists': never | undefined };
}): Promise<ResponseData<operations, 'read_master_attendance'> | undefined>;
export async function read({ 
  id, 
  ...rest
}: EndpointOptions<operations, 'read_master_attendance'> & {
  header: { 'X-API-Value-Lists': 'include' };
}): Promise<ResponseDataValuesExpanded<operations, 'read_master_attendance'> | undefined>;
export async function read({ 
  id, 
  ...rest
}: EndpointOptions<operations, 'read_master_attendance'>): Promise<ReadMasterAttendance | undefined> {
  const { data: body, error } = await client().GET('/master_attendance/{id}', {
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
  const { data, value_lists } = body;
  return expandValues<operations, 'read_master_attendance'>(data, value_lists);
}