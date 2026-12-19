import { client } from '#Data/client.js';
import { RequestError } from '#errors/RequestError.js';
import { operations } from '#spec/Data-API.js';
import { EndpointOptions } from '#types/EndpointOptions.js';
import {  ResponseData } from '#types/ResponseData.js';
import {
  expandValues,
  ResponseDataValuesExpanded
} from '#types/ResponseValueLists.js'

export const READ_SCOPE = 'academics.config.block_times:read';

export type ConfigurationBlockMeetingTime = ResponseData<operations, 'read_academics_configuration_block_meeting_times'>;
export type ConfigurationBlockMeetingTimeExpanded = ResponseDataValuesExpanded<operations, 'read_academics_configuration_block_meeting_times'>;

/** Read Academics: Configuration - Block Meeting Times */
export async function read({ 
  id, 
  ...rest
}: EndpointOptions<operations, 'read_academics_configuration_block_meeting_times'> & {
  header?: never | undefined | { 'X-API-Value-Lists': never | undefined };
}): Promise<ConfigurationBlockMeetingTime | undefined>;
export async function read({ 
  id, 
  ...rest
}: EndpointOptions<operations, 'read_academics_configuration_block_meeting_times'> & {
  header: { 'X-API-Value-Lists': 'include' };
}): Promise<ConfigurationBlockMeetingTimeExpanded | undefined>;
export async function read({ 
  id, 
  ...rest
}: EndpointOptions<operations, 'read_academics_configuration_block_meeting_times'>): Promise<ConfigurationBlockMeetingTime|ConfigurationBlockMeetingTimeExpanded|undefined> {
  const { data: body, error } = await client().GET('/academics/config/block_times/{id}', {
    params: { path: { id,  }, ...rest }
  });
  if (error) {
    throw new RequestError(
      'Error retrieving ConfigurationBlockMeetingTime',
      {
        component: READ_SCOPE,
        cause: error
      }
    );
  }
  const { data, value_lists } = body;
  return expandValues<operations, 'read_academics_configuration_block_meeting_times'>(data, value_lists);
}