import { client } from '#Data/client.js';
import { RequestError } from '#errors/RequestError.js';
import { operations } from '#spec/Data-API.js';
import { EndpointOptions } from '#types/EndpointOptions.js';
import {  ResponseData } from '#types/ResponseData.js';
import {
  expandValues,
  ResponseDataValuesExpanded
} from '#types/ResponseValueLists.js'

export const READ_SCOPE = 'academics.config.block_schedules:read';

export type ConfigurationBlockSchedule = ResponseData<operations, 'read_academics_configuration_block_schedules'>;
export type ConfigurationBlockScheduleExpanded = ResponseDataValuesExpanded<operations, 'read_academics_configuration_block_schedules'>;

/** Read Academics: Configuration - Block Schedules */
export async function read({ 
  id, 
  ...rest
}: EndpointOptions<operations, 'read_academics_configuration_block_schedules'> & {
  header?: never | undefined | { 'X-API-Value-Lists': never | undefined };
}): Promise<ConfigurationBlockSchedule | undefined>;
export async function read({ 
  id, 
  ...rest
}: EndpointOptions<operations, 'read_academics_configuration_block_schedules'> & {
  header: { 'X-API-Value-Lists': 'include' };
}): Promise<ConfigurationBlockScheduleExpanded | undefined>;
export async function read({ 
  id, 
  ...rest
}: EndpointOptions<operations, 'read_academics_configuration_block_schedules'>): Promise<ConfigurationBlockSchedule|ConfigurationBlockScheduleExpanded|undefined> {
  const { data: body, error } = await client().GET('/academics/config/block_schedules/{id}', {
    params: { path: { id,  }, ...rest }
  });
  if (error) {
    throw new RequestError(
      'Error retrieving ConfigurationBlockSchedule',
      {
        component: READ_SCOPE,
        cause: error
      }
    );
  }
  const { data, value_lists } = body;
  return expandValues<operations, 'read_academics_configuration_block_schedules'>(data, value_lists);
}