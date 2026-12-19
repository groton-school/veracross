import { client } from '#Data/client.js';
import { RequestError } from '#errors/RequestError.js';
import { operations } from '#spec/Data-API.js';
import { EndpointOptions } from '#types/EndpointOptions.js';
import {  ResponseData } from '#types/ResponseData.js';
import {
  expandValues,
  ResponseDataValuesExpanded
} from '#types/ResponseValueLists.js'

export const READ_SCOPE = 'academics.classes.assignments:read';

export type ClassAssignment = ResponseData<operations, 'read_academics_class_assignments'>;
export type ClassAssignmentExpanded = ResponseDataValuesExpanded<operations, 'read_academics_class_assignments'>;

/** Read Academics: Class Assignments */
export async function read({ 
  internal_class_id, 
  id, 
  ...rest
}: EndpointOptions<operations, 'read_academics_class_assignments'> & {
  header?: never | undefined | { 'X-API-Value-Lists': never | undefined };
}): Promise<ClassAssignment | undefined>;
export async function read({ 
  internal_class_id, 
  id, 
  ...rest
}: EndpointOptions<operations, 'read_academics_class_assignments'> & {
  header: { 'X-API-Value-Lists': 'include' };
}): Promise<ClassAssignmentExpanded | undefined>;
export async function read({ 
  internal_class_id, 
  id, 
  ...rest
}: EndpointOptions<operations, 'read_academics_class_assignments'>): Promise<ClassAssignment|ClassAssignmentExpanded|undefined> {
  const { data: body, error } = await client().GET('/academics/classes/{internal_class_id}/assignments/{id}', {
    params: { path: { internal_class_id, id,  }, ...rest }
  });
  if (error) {
    throw new RequestError(
      'Error retrieving ClassAssignment',
      {
        component: READ_SCOPE,
        cause: error
      }
    );
  }
  const { data, value_lists } = body;
  return expandValues<operations, 'read_academics_class_assignments'>(data, value_lists);
}