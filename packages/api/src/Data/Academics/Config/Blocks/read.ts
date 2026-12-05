import { client } from '#Data/client.js';
import { RequestError } from '#errors/RequestError.js';
import { operations } from '#spec/Data-API.js';
import { EndpointOptions } from '#types/EndpointOptions.js';
import {
  expandValues,
  ResponseData,
  ResponseDataValuesExpanded
} from '#types/ResponseBody.js'

export const READ_SCOPE = 'academics.config.blocks:read';

export type ConfigurationBlocksPeriod =
  | ResponseData<operations, 'read_academics_configuration_blocks_periods'>
  | ResponseDataValuesExpanded<operations, 'read_academics_configuration_blocks_periods'>;

/** Read Academics: Configuration - Blocks/Periods */
export async function read({ 
  id, 
  ...rest
}: EndpointOptions<operations, 'read_academics_configuration_blocks_periods'> & {
  header?: never | undefined | { 'X-API-Value-Lists': never | undefined };
}): Promise<ResponseData<operations, 'read_academics_configuration_blocks_periods'> | undefined>;
export async function read({ 
  id, 
  ...rest
}: EndpointOptions<operations, 'read_academics_configuration_blocks_periods'> & {
  header: { 'X-API-Value-Lists': 'include' };
}): Promise<ResponseDataValuesExpanded<operations, 'read_academics_configuration_blocks_periods'> | undefined>;
export async function read({ 
  id, 
  ...rest
}: EndpointOptions<operations, 'read_academics_configuration_blocks_periods'>): Promise<ConfigurationBlocksPeriod | undefined> {
  const { data: body, error } = await client().GET('/academics/config/blocks/{id}', {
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
  const { data, value_lists } = body;
  return expandValues<operations, 'read_academics_configuration_blocks_periods'>(data, value_lists);
}