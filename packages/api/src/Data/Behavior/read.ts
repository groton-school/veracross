import { client } from '#Data/client.js';
import { RequestError } from '#errors/RequestError.js';
import { operations } from '#spec/Data-API.js';
import { EndpointOptions } from '#types/EndpointOptions.js';
import {  ResponseData } from '#types/ResponseData.js';
import {
  expandValues,
  ResponseDataValuesExpanded
} from '#types/ResponseValueLists.js'

export const READ_SCOPE = 'behavior:read';

export type ReadBehavior = ResponseData<operations, 'read_behavior'>;
export type ReadBehaviorExpanded = ResponseDataValuesExpanded<operations, 'read_behavior'>;

/** Read Behavior */
export async function read({ 
  id, 
  ...rest
}: EndpointOptions<operations, 'read_behavior'> & {
  header?: never | undefined | { 'X-API-Value-Lists': never | undefined };
}): Promise<ReadBehavior | undefined>;
export async function read({ 
  id, 
  ...rest
}: EndpointOptions<operations, 'read_behavior'> & {
  header: { 'X-API-Value-Lists': 'include' };
}): Promise<ReadBehaviorExpanded | undefined>;
export async function read({ 
  id, 
  ...rest
}: EndpointOptions<operations, 'read_behavior'>): Promise<ReadBehavior|ReadBehaviorExpanded|undefined> {
  const { data: body, error } = await client().GET('/behavior/{id}', {
    params: { path: { id,  }, ...rest }
  });
  if (error) {
    throw new RequestError(
      'Error retrieving ReadBehavior',
      {
        component: READ_SCOPE,
        cause: error
      }
    );
  }
  const { data, value_lists } = body;
  return expandValues<operations, 'read_behavior'>(data, value_lists);
}