import { client } from '#Data/client.js';
import { RequestError } from '#errors/RequestError.js';
import { operations } from '#spec/Data-API.js';
import { EndpointOptions } from '#types/EndpointOptions.js';
import {  ResponseData } from '#types/ResponseData.js';
import {
  expandValues,
  ResponseDataValuesExpanded
} from '#types/ResponseValueLists.js'

export const READ_SCOPE = 'academics.assignments.grades:read';

export type AssignmentGrade = ResponseData<operations, 'read_academics_assignment_grades'>;
export type AssignmentGradeExpanded = ResponseDataValuesExpanded<operations, 'read_academics_assignment_grades'>;

/** Read Academics: Assignment Grades */
export async function read({ 
  assignment_id, 
  id, 
  ...rest
}: EndpointOptions<operations, 'read_academics_assignment_grades'> & {
  header?: never | undefined | { 'X-API-Value-Lists': never | undefined };
}): Promise<AssignmentGrade | undefined>;
export async function read({ 
  assignment_id, 
  id, 
  ...rest
}: EndpointOptions<operations, 'read_academics_assignment_grades'> & {
  header: { 'X-API-Value-Lists': 'include' };
}): Promise<AssignmentGradeExpanded | undefined>;
export async function read({ 
  assignment_id, 
  id, 
  ...rest
}: EndpointOptions<operations, 'read_academics_assignment_grades'>): Promise<AssignmentGrade|AssignmentGradeExpanded|undefined> {
  const { data: body, error } = await client().GET('/academics/assignments/{assignment_id}/grades/{id}', {
    params: { path: { assignment_id, id,  }, ...rest }
  });
  if (error) {
    throw new RequestError(
      'Error retrieving AssignmentGrade',
      {
        component: READ_SCOPE,
        cause: error
      }
    );
  }
  const { data, value_lists } = body;
  return expandValues<operations, 'read_academics_assignment_grades'>(data, value_lists);
}