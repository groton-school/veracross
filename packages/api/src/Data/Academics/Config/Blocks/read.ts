import { client } from '#Data/client.js';
import { RequestError } from '#errors/RequestError.js';
import { operations } from '#spec/Data-API.js';
import { EndpointOptions } from '#types/EndpointOptions.js';
import { ResponseData } from '#types/ResponseBody.js'

export const READ_SCOPE = 'academics.config.blocks:read';

export type ConfigurationBlocksPeriod = ResponseData<operations, 'read_academics_configuration_blocks_periods'>;

/** Read Academics: Configuration - Blocks/Periods */
export async function read({ 
  id, 
  ...rest
}: EndpointOptions<operations, 'read_academics_configuration_blocks_periods'>): Promise<ConfigurationBlocksPeriod> {
  const {data,error} = await client().GET('/academics/config/blocks/{id}', {
    params: { path: { id,  }, ...rest }
  });
  if (error) {
    throw new RequestError(
      'Error retrieving ConfigurationBlocksPeriod',
      {
        component: READ_SCOPE,
        cause: error
      }
    );
  }
  return data.data;
}