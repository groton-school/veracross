import { client } from '#Data/client.js';
import { RequestError } from '#errors/RequestError.js';
import { operations } from '#spec/Data-API.js';
import { EndpointOptions } from '#types/EndpointOptions.js';
import {  ResponseData } from '#types/ResponseData.js';
import {
  expandValues,
  ResponseDataValuesExpanded
} from '#types/ResponseValueLists.js'

export const READ_SCOPE = 'academics.class_attendance_statuses:read';

export type ClassAttendanceStatus = ResponseData<operations, 'read_academics_class_attendance_status'>;
export type ClassAttendanceStatusExpanded = ResponseDataValuesExpanded<operations, 'read_academics_class_attendance_status'>;

/** Read Academics: Class Attendance Status */
export async function read({ 
  id, 
  ...rest
}: EndpointOptions<operations, 'read_academics_class_attendance_status'> & {
  header?: never | undefined | { 'X-API-Value-Lists': never | undefined };
}): Promise<ClassAttendanceStatus | undefined>;
export async function read({ 
  id, 
  ...rest
}: EndpointOptions<operations, 'read_academics_class_attendance_status'> & {
  header: { 'X-API-Value-Lists': 'include' };
}): Promise<ClassAttendanceStatusExpanded | undefined>;
export async function read({ 
  id, 
  ...rest
}: EndpointOptions<operations, 'read_academics_class_attendance_status'>): Promise<ClassAttendanceStatus|ClassAttendanceStatusExpanded|undefined> {
  const { data: body, error } = await client().GET('/academics/class_attendance_statuses/{id}', {
    params: { path: { id,  }, ...rest }
  });
  if (error) {
    throw new RequestError(
      'Error retrieving ClassAttendanceStatus',
      {
        component: READ_SCOPE,
        cause: error
      }
    );
  }
  const { data, value_lists } = body;
  return expandValues<operations, 'read_academics_class_attendance_status'>(data, value_lists);
}