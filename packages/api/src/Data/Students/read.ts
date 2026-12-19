import { client } from '#Data/client.js';
import { RequestError } from '#errors/RequestError.js';
import { operations } from '#spec/Data-API.js';
import { EndpointOptions } from '#types/EndpointOptions.js';
import {  ResponseData } from '#types/ResponseData.js';
import {
  expandValues,
  ResponseDataValuesExpanded
} from '#types/ResponseValueLists.js'

export const READ_SCOPE = 'students:read';

export type ReadStudent = ResponseData<operations, 'read_students'>;
export type ReadStudentExpanded = ResponseDataValuesExpanded<operations, 'read_students'>;

/** Read Students */
export async function read({ 
  id, 
  ...rest
}: EndpointOptions<operations, 'read_students'> & {
  header?: never | undefined | { 'X-API-Value-Lists': never | undefined };
}): Promise<ReadStudent | undefined>;
export async function read({ 
  id, 
  ...rest
}: EndpointOptions<operations, 'read_students'> & {
  header: { 'X-API-Value-Lists': 'include' };
}): Promise<ReadStudentExpanded | undefined>;
export async function read({ 
  id, 
  ...rest
}: EndpointOptions<operations, 'read_students'>): Promise<ReadStudent|ReadStudentExpanded|undefined> {
  const { data: body, error } = await client().GET('/students/{id}', {
    params: { path: { id,  }, ...rest }
  });
  if (error) {
    throw new RequestError(
      'Error retrieving ReadStudent',
      {
        component: READ_SCOPE,
        cause: error
      }
    );
  }
  const { data, value_lists } = body;
  return expandValues<operations, 'read_students'>(data, value_lists);
}