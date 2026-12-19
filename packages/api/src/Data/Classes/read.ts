import { client } from '#Data/client.js';
import { RequestError } from '#errors/RequestError.js';
import { operations } from '#spec/Data-API.js';
import { EndpointOptions } from '#types/EndpointOptions.js';
import {  ResponseData } from '#types/ResponseData.js';
import {
  expandValues,
  ResponseDataValuesExpanded
} from '#types/ResponseValueLists.js'

export const READ_SCOPE = 'classes:read';

export type ReadClass = ResponseData<operations, 'read_classes'>;
export type ReadClassExpanded = ResponseDataValuesExpanded<operations, 'read_classes'>;

/** Read Classes */
export async function read({ 
  id, 
  ...rest
}: EndpointOptions<operations, 'read_classes'> & {
  header?: never | undefined | { 'X-API-Value-Lists': never | undefined };
}): Promise<ReadClass | undefined>;
export async function read({ 
  id, 
  ...rest
}: EndpointOptions<operations, 'read_classes'> & {
  header: { 'X-API-Value-Lists': 'include' };
}): Promise<ReadClassExpanded | undefined>;
export async function read({ 
  id, 
  ...rest
}: EndpointOptions<operations, 'read_classes'>): Promise<ReadClass|ReadClassExpanded|undefined> {
  const { data: body, error } = await client().GET('/classes/{id}', {
    params: { path: { id,  }, ...rest }
  });
  if (error) {
    throw new RequestError(
      'Error retrieving ReadClass',
      {
        component: READ_SCOPE,
        cause: error
      }
    );
  }
  const { data, value_lists } = body;
  return expandValues<operations, 'read_classes'>(data, value_lists);
}