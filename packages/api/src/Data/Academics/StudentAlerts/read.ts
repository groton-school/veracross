import { client } from '#Data/client.js';
import { RequestError } from '#errors/RequestError.js';
import { operations } from '#spec/Data-API.js';
import { EndpointOptions } from '#types/EndpointOptions.js';
import {
  expandValues,
  ResponseData,
  ResponseDataValuesExpanded
} from '#types/ResponseBody.js'

export const READ_SCOPE = 'academics.student_alerts:read';

export type StudentAlert =
  | ResponseData<operations, 'read_academics_student_alerts'>
  | ResponseDataValuesExpanded<operations, 'read_academics_student_alerts'>;

/** Read Academics: Student Alerts */
export async function read({ 
  person_id, 
  ...rest
}: EndpointOptions<operations, 'read_academics_student_alerts'> & {
  header?: never | undefined | { 'X-API-Value-Lists': never | undefined };
}): Promise<ResponseData<operations, 'read_academics_student_alerts'> | undefined>;
export async function read({ 
  person_id, 
  ...rest
}: EndpointOptions<operations, 'read_academics_student_alerts'> & {
  header: { 'X-API-Value-Lists': 'include' };
}): Promise<ResponseDataValuesExpanded<operations, 'read_academics_student_alerts'> | undefined>;
export async function read({ 
  person_id, 
  ...rest
}: EndpointOptions<operations, 'read_academics_student_alerts'>): Promise<StudentAlert | undefined> {
  const { data: body, error } = await client().GET('/academics/student_alerts/{person_id}', {
    params: { path: { person_id,  }, ...rest }
  });
  if (error) {
    throw new RequestError(
      'Error retrieving StudentAlert',
      {
        component: READ_SCOPE,
        cause: error
      }
    );
  }
  const { data, value_lists } = body;
  return expandValues<operations, 'read_academics_student_alerts'>(data, value_lists);
}