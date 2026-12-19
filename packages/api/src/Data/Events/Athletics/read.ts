import { client } from '#Data/client.js';
import { RequestError } from '#errors/RequestError.js';
import { operations } from '#spec/Data-API.js';
import { EndpointOptions } from '#types/EndpointOptions.js';
import {  ResponseData } from '#types/ResponseData.js';
import {
  expandValues,
  ResponseDataValuesExpanded
} from '#types/ResponseValueLists.js'

export const READ_SCOPE = 'events.athletics:read';

export type Athletics = ResponseData<operations, 'read_events_athletics'>;
export type AthleticsExpanded = ResponseDataValuesExpanded<operations, 'read_events_athletics'>;

/** Read Events: Athletics */
export async function read({ 
  event_id, 
  ...rest
}: EndpointOptions<operations, 'read_events_athletics'> & {
  header?: never | undefined | { 'X-API-Value-Lists': never | undefined };
}): Promise<Athletics | undefined>;
export async function read({ 
  event_id, 
  ...rest
}: EndpointOptions<operations, 'read_events_athletics'> & {
  header: { 'X-API-Value-Lists': 'include' };
}): Promise<AthleticsExpanded | undefined>;
export async function read({ 
  event_id, 
  ...rest
}: EndpointOptions<operations, 'read_events_athletics'>): Promise<Athletics|AthleticsExpanded|undefined> {
  const { data: body, error } = await client().GET('/events/athletics/{event_id}', {
    params: { path: { event_id,  }, ...rest }
  });
  if (error) {
    throw new RequestError(
      'Error retrieving Athletics',
      {
        component: READ_SCOPE,
        cause: error
      }
    );
  }
  const { data, value_lists } = body;
  return expandValues<operations, 'read_events_athletics'>(data, value_lists);
}