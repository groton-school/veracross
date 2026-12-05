import { client } from '#Data/client.js';
import { RequestError } from '#errors/RequestError.js';
import { operations } from '#spec/Data-API.js';
import { EndpointOptions } from '#types/EndpointOptions.js';
import {
  expandValues,
  ResponseData,
  ResponseDataValuesExpanded
} from '#types/ResponseBody.js'

export const READ_SCOPE = 'extended_care.classes.attendance:read';

export type ClassAttendance =
  | ResponseData<operations, 'read_extended_care_class_attendance'>
  | ResponseDataValuesExpanded<operations, 'read_extended_care_class_attendance'>;

/** Read Extended Care: Class Attendance */
export async function read({ 
  internal_class_id, 
  id, 
  ...rest
}: EndpointOptions<operations, 'read_extended_care_class_attendance'> & {
  header?: never | undefined | { 'X-API-Value-Lists': never | undefined };
}): Promise<ResponseData<operations, 'read_extended_care_class_attendance'> | undefined>;
export async function read({ 
  internal_class_id, 
  id, 
  ...rest
}: EndpointOptions<operations, 'read_extended_care_class_attendance'> & {
  header: { 'X-API-Value-Lists': 'include' };
}): Promise<ResponseDataValuesExpanded<operations, 'read_extended_care_class_attendance'> | undefined>;
export async function read({ 
  internal_class_id, 
  id, 
  ...rest
}: EndpointOptions<operations, 'read_extended_care_class_attendance'>): Promise<ClassAttendance | undefined> {
  const { data: body, error } = await client().GET('/extended_care/classes/{internal_class_id}/attendance/{id}', {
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
  const { data, value_lists } = body;
  return expandValues<operations, 'read_extended_care_class_attendance'>(data, value_lists);
}