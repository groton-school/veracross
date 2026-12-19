import { client } from '#Data/client.js';
import { RequestError } from '#errors/RequestError.js';
import { operations } from '#spec/Data-API.js';
import { EndpointOptions } from '#types/EndpointOptions.js';
import {  ResponseData } from '#types/ResponseData.js';
import {
  expandValues,
  ResponseDataValuesExpanded
} from '#types/ResponseValueLists.js'

export const READ_SCOPE = 'classes.attendance:read';

export type ReadClassAttendance = ResponseData<operations, 'read_class_attendance'>;
export type ReadClassAttendanceExpanded = ResponseDataValuesExpanded<operations, 'read_class_attendance'>;

/** Read Class Attendance */
export async function read({ 
  internal_class_id, 
  id, 
  ...rest
}: EndpointOptions<operations, 'read_class_attendance'> & {
  header?: never | undefined | { 'X-API-Value-Lists': never | undefined };
}): Promise<ReadClassAttendance | undefined>;
export async function read({ 
  internal_class_id, 
  id, 
  ...rest
}: EndpointOptions<operations, 'read_class_attendance'> & {
  header: { 'X-API-Value-Lists': 'include' };
}): Promise<ReadClassAttendanceExpanded | undefined>;
export async function read({ 
  internal_class_id, 
  id, 
  ...rest
}: EndpointOptions<operations, 'read_class_attendance'>): Promise<ReadClassAttendance|ReadClassAttendanceExpanded|undefined> {
  const { data: body, error } = await client().GET('/classes/{internal_class_id}/attendance/{id}', {
    params: { path: { internal_class_id, id,  }, ...rest }
  });
  if (error) {
    throw new RequestError(
      'Error retrieving ReadClassAttendance',
      {
        component: READ_SCOPE,
        cause: error
      }
    );
  }
  const { data, value_lists } = body;
  return expandValues<operations, 'read_class_attendance'>(data, value_lists);
}