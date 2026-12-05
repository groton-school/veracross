import { client } from '#Data/client.js';
import { RequestError } from '#errors/RequestError.js';
import { operations } from '#spec/Data-API.js';
import { EndpointOptions } from '#types/EndpointOptions.js';
import {
  expandValues,
  ResponseData,
  ResponseDataValuesExpanded
} from '#types/ResponseBody.js'

export const READ_SCOPE = 'academics.config.blocks_by_block_groups:read';

export type BlocksByGroup =
  | ResponseData<operations, 'read_academics_blocks_by_group'>
  | ResponseDataValuesExpanded<operations, 'read_academics_blocks_by_group'>;

/** Read Academics: Blocks by Group */
export async function read({ 
  id, 
  ...rest
}: EndpointOptions<operations, 'read_academics_blocks_by_group'> & {
  header?: never | undefined | { 'X-API-Value-Lists': never | undefined };
}): Promise<ResponseData<operations, 'read_academics_blocks_by_group'> | undefined>;
export async function read({ 
  id, 
  ...rest
}: EndpointOptions<operations, 'read_academics_blocks_by_group'> & {
  header: { 'X-API-Value-Lists': 'include' };
}): Promise<ResponseDataValuesExpanded<operations, 'read_academics_blocks_by_group'> | undefined>;
export async function read({ 
  id, 
  ...rest
}: EndpointOptions<operations, 'read_academics_blocks_by_group'>): Promise<BlocksByGroup | undefined> {
  const { data: body, error } = await client().GET('/academics/config/blocks_by_block_groups/{id}', {
    params: { path: { id,  }, ...rest }
  });
  if (error) {
    throw new RequestError(
      'Error retrieving BlocksByGroup',
      {
        component: READ_SCOPE,
        cause: error
      }
    );
  }
  const { data, value_lists } = body;
  return expandValues<operations, 'read_academics_blocks_by_group'>(data, value_lists);
}