import { client } from '#Data/client.js';
import { RequestError } from '#errors/RequestError.js';
import { operations } from '#spec/Data-API.js';
import { EndpointOptions } from '#types/EndpointOptions.js';
import {  ResponseData } from '#types/ResponseData.js';
import {
  expandValues,
  ResponseDataValuesExpanded
} from '#types/ResponseValueLists.js'

export const READ_SCOPE = 'events.group_events:read';

export type ReadEvent = ResponseData<operations, 'read_events'>;
export type ReadEventExpanded = ResponseDataValuesExpanded<operations, 'read_events'>;

/** Read Events */
export async function read({ 
  event_id, 
  ...rest
}: EndpointOptions<operations, 'read_events'> & {
  header?: never | undefined | { 'X-API-Value-Lists': never | undefined };
}): Promise<ReadEvent | undefined>;
export async function read({ 
  event_id, 
  ...rest
}: EndpointOptions<operations, 'read_events'> & {
  header: { 'X-API-Value-Lists': 'include' };
}): Promise<ReadEventExpanded | undefined>;
export async function read({ 
  event_id, 
  ...rest
}: EndpointOptions<operations, 'read_events'>): Promise<ReadEvent|ReadEventExpanded|undefined> {
  const { data: body, error } = await client().GET('/events/group_events/{event_id}', {
    params: { path: { event_id,  }, ...rest }
  });
  if (error) {
    throw new RequestError(
      'Error retrieving ReadEvent',
      {
        component: READ_SCOPE,
        cause: error
      }
    );
  }
  const { data, value_lists } = body;
  return expandValues<operations, 'read_events'>(data, value_lists);
}