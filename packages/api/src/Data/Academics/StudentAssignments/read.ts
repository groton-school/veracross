import { client } from '#Data/client.js';
import { RequestError } from '#errors/RequestError.js';
import { operations } from '#spec/Data-API.js';
import { EndpointOptions } from '#types/EndpointOptions.js';
import {
  expandValues,
  ResponseData,
  ResponseDataValuesExpanded
} from '#types/ResponseBody.js'

export const READ_SCOPE = 'academics.student_assignments:read';

export type StudentAssignment =
  | ResponseData<operations, 'read_academics_student_assignments'>
  | ResponseDataValuesExpanded<operations, 'read_academics_student_assignments'>;

/** Read Academics: Student Assignments */
export async function read({ 
  id, 
  ...rest
}: EndpointOptions<operations, 'read_academics_student_assignments'> & {
  header?: never | undefined | { 'X-API-Value-Lists': never | undefined };
}): Promise<ResponseData<operations, 'read_academics_student_assignments'> | undefined>;
export async function read({ 
  id, 
  ...rest
}: EndpointOptions<operations, 'read_academics_student_assignments'> & {
  header: { 'X-API-Value-Lists': 'include' };
}): Promise<ResponseDataValuesExpanded<operations, 'read_academics_student_assignments'> | undefined>;
export async function read({ 
  id, 
  ...rest
}: EndpointOptions<operations, 'read_academics_student_assignments'>): Promise<StudentAssignment | undefined> {
  const { data: body, error } = await client().GET('/academics/student_assignments/{id}', {
    params: { path: { id,  }, ...rest }
  });
  if (error) {
    throw new RequestError(
      'Error retrieving StudentAssignment',
      {
        component: READ_SCOPE,
        cause: error
      }
    );
  }
  const { data, value_lists } = body;
  return expandValues<operations, 'read_academics_student_assignments'>(data, value_lists);
}