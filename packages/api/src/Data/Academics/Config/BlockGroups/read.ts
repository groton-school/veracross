import { client } from '#Data/client.js';
import { RequestError } from '#errors/RequestError.js';
import { operations } from '#spec/Data-API.js';
import { EndpointOptions } from '#types/EndpointOptions.js';
import {
  expandValues,
  ResponseData,
  ResponseDataValuesExpanded
} from '#types/ResponseBody.js'

export const READ_SCOPE = 'academics.config.block_groups:read';

export type BlockGroup =
  | ResponseData<operations, 'read_academics_block_groups'>
  | ResponseDataValuesExpanded<operations, 'read_academics_block_groups'>;

/** Read Academics: Block Groups */
export async function read({ 
  id, 
  ...rest
}: EndpointOptions<operations, 'read_academics_block_groups'> & {
  header?: never | undefined | { 'X-API-Value-Lists': never | undefined };
}): Promise<ResponseData<operations, 'read_academics_block_groups'> | undefined>;
export async function read({ 
  id, 
  ...rest
}: EndpointOptions<operations, 'read_academics_block_groups'> & {
  header: { 'X-API-Value-Lists': 'include' };
}): Promise<ResponseDataValuesExpanded<operations, 'read_academics_block_groups'> | undefined>;
export async function read({ 
  id, 
  ...rest
}: EndpointOptions<operations, 'read_academics_block_groups'>): Promise<BlockGroup | undefined> {
  const { data: body, error } = await client().GET('/academics/config/block_groups/{id}', {
    params: { path: { id,  }, ...rest }
  });
  if (error) {
    throw new RequestError(
      'Error retrieving BlockGroup',
      {
        component: READ_SCOPE,
        cause: error
      }
    );
  }
  const { data, value_lists } = body;
  return expandValues<operations, 'read_academics_block_groups'>(data, value_lists);
}