import { client } from '#Data/client.js';
import { RequestError } from '#errors/RequestError.js';
import { operations } from '#spec/Data-API.js';
import { EndpointOptions } from '#types/EndpointOptions.js';
import { ResponseData } from '#types/ResponseBody.js'

export const READ_SCOPE = 'academics.config.blocks_by_block_groups:read';

export type BlocksByGroup = ResponseData<operations, 'read_academics_blocks_by_group'>;

/** Read Academics: Blocks by Group */
export async function read({ 
  id, 
  ...rest
}: EndpointOptions<operations, 'read_academics_blocks_by_group'>): Promise<BlocksByGroup> {
  const {data,error} = await client().GET('/academics/config/blocks_by_block_groups/{id}', {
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
  return data.data;
}