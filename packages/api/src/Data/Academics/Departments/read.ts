import { client } from '#Data/client.js';
import { RequestError } from '#errors/RequestError.js';
import { operations } from '#spec/Data-API.js';
import { EndpointOptions } from '#types/EndpointOptions.js';
import {  ResponseData } from '#types/ResponseData.js';
import {
  expandValues,
  ResponseDataValuesExpanded
} from '#types/ResponseValueLists.js'

export const READ_SCOPE = 'academics.departments:read';

export type Department = ResponseData<operations, 'read_academics_departments'>;
export type DepartmentExpanded = ResponseDataValuesExpanded<operations, 'read_academics_departments'>;

/** Read Academics: Departments */
export async function read({ 
  id, 
  ...rest
}: EndpointOptions<operations, 'read_academics_departments'> & {
  header?: never | undefined | { 'X-API-Value-Lists': never | undefined };
}): Promise<Department | undefined>;
export async function read({ 
  id, 
  ...rest
}: EndpointOptions<operations, 'read_academics_departments'> & {
  header: { 'X-API-Value-Lists': 'include' };
}): Promise<DepartmentExpanded | undefined>;
export async function read({ 
  id, 
  ...rest
}: EndpointOptions<operations, 'read_academics_departments'>): Promise<Department|DepartmentExpanded|undefined> {
  const { data: body, error } = await client().GET('/academics/departments/{id}', {
    params: { path: { id,  }, ...rest }
  });
  if (error) {
    throw new RequestError(
      'Error retrieving Department',
      {
        component: READ_SCOPE,
        cause: error
      }
    );
  }
  const { data, value_lists } = body;
  return expandValues<operations, 'read_academics_departments'>(data, value_lists);
}