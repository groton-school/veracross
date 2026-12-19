import { client } from '#Data/client.js';
import { RequestError } from '#errors/RequestError.js';
import { operations } from '#spec/Data-API.js';
import { EndpointOptions } from '#types/EndpointOptions.js';
import {  ResponseData } from '#types/ResponseData.js';
import {
  expandValues,
  ResponseDataValuesExpanded
} from '#types/ResponseValueLists.js'

export const READ_SCOPE = 'parents:read';

export type ReadParent = ResponseData<operations, 'read_parents'>;
export type ReadParentExpanded = ResponseDataValuesExpanded<operations, 'read_parents'>;

/** Read Parents */
export async function read({ 
  id, 
  ...rest
}: EndpointOptions<operations, 'read_parents'> & {
  header?: never | undefined | { 'X-API-Value-Lists': never | undefined };
}): Promise<ReadParent | undefined>;
export async function read({ 
  id, 
  ...rest
}: EndpointOptions<operations, 'read_parents'> & {
  header: { 'X-API-Value-Lists': 'include' };
}): Promise<ReadParentExpanded | undefined>;
export async function read({ 
  id, 
  ...rest
}: EndpointOptions<operations, 'read_parents'>): Promise<ReadParent|ReadParentExpanded|undefined> {
  const { data: body, error } = await client().GET('/parents/{id}', {
    params: { path: { id,  }, ...rest }
  });
  if (error) {
    throw new RequestError(
      'Error retrieving ReadParent',
      {
        component: READ_SCOPE,
        cause: error
      }
    );
  }
  const { data, value_lists } = body;
  return expandValues<operations, 'read_parents'>(data, value_lists);
}