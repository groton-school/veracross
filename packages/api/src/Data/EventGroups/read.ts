import { client } from '#Data/client.js';
import { RequestError } from '#errors/RequestError.js';
import { operations } from '#spec/Data-API.js';
import { EndpointOptions } from '#types/EndpointOptions.js';
import {  ResponseData } from '#types/ResponseData.js';
import {
  expandValues,
  ResponseDataValuesExpanded
} from '#types/ResponseValueLists.js'

export const READ_SCOPE = 'event_groups:read';

export type ReadEventGroup = ResponseData<operations, 'read_event_groups'>;
export type ReadEventGroupExpanded = ResponseDataValuesExpanded<operations, 'read_event_groups'>;

/** Read Event Groups */
export async function read({ 
  id, 
  ...rest
}: EndpointOptions<operations, 'read_event_groups'> & {
  header?: never | undefined | { 'X-API-Value-Lists': never | undefined };
}): Promise<ReadEventGroup | undefined>;
export async function read({ 
  id, 
  ...rest
}: EndpointOptions<operations, 'read_event_groups'> & {
  header: { 'X-API-Value-Lists': 'include' };
}): Promise<ReadEventGroupExpanded | undefined>;
export async function read({ 
  id, 
  ...rest
}: EndpointOptions<operations, 'read_event_groups'>): Promise<ReadEventGroup|ReadEventGroupExpanded|undefined> {
  const { data: body, error } = await client().GET('/event_groups/{id}', {
    params: { path: { id,  }, ...rest }
  });
  if (error) {
    throw new RequestError(
      'Error retrieving ReadEventGroup',
      {
        component: READ_SCOPE,
        cause: error
      }
    );
  }
  const { data, value_lists } = body;
  return expandValues<operations, 'read_event_groups'>(data, value_lists);
}