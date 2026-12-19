import { client } from '#Data/client.js';
import { RequestError } from '#errors/RequestError.js';
import { operations } from '#spec/Data-API.js';
import { EndpointOptions } from '#types/EndpointOptions.js';
import {  ResponseData } from '#types/ResponseData.js';
import {
  expandValues,
  ResponseDataValuesExpanded
} from '#types/ResponseValueLists.js'

export const READ_SCOPE = 'boarding.dorms.attendance:read';

export type DormAttendance = ResponseData<operations, 'read_boarding_dorm_attendance'>;
export type DormAttendanceExpanded = ResponseDataValuesExpanded<operations, 'read_boarding_dorm_attendance'>;

/** Read Boarding: Dorm Attendance */
export async function read({ 
  internal_dorm_id, 
  id, 
  ...rest
}: EndpointOptions<operations, 'read_boarding_dorm_attendance'> & {
  header?: never | undefined | { 'X-API-Value-Lists': never | undefined };
}): Promise<DormAttendance | undefined>;
export async function read({ 
  internal_dorm_id, 
  id, 
  ...rest
}: EndpointOptions<operations, 'read_boarding_dorm_attendance'> & {
  header: { 'X-API-Value-Lists': 'include' };
}): Promise<DormAttendanceExpanded | undefined>;
export async function read({ 
  internal_dorm_id, 
  id, 
  ...rest
}: EndpointOptions<operations, 'read_boarding_dorm_attendance'>): Promise<DormAttendance|DormAttendanceExpanded|undefined> {
  const { data: body, error } = await client().GET('/boarding/dorms/{internal_dorm_id}/attendance/{id}', {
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
  const { data, value_lists } = body;
  return expandValues<operations, 'read_boarding_dorm_attendance'>(data, value_lists);
}