import { client } from '#Data/client.js';
import { RequestError } from '#errors/RequestError.js';
import { operations } from '#spec/Data-API.js';
import { EndpointOptions } from '#types/EndpointOptions.js';
import {  ResponseData } from '#types/ResponseData.js';
import {
  expandValues,
  ResponseDataValuesExpanded
} from '#types/ResponseValueLists.js'

export const READ_SCOPE = 'cover.events:read';

export type Event = ResponseData<operations, 'read_cover_events'>;
export type EventExpanded = ResponseDataValuesExpanded<operations, 'read_cover_events'>;

/** Read Cover: Events */
export async function read({ 
  id, 
  ...rest
}: EndpointOptions<operations, 'read_cover_events'> & {
  header?: never | undefined | { 'X-API-Value-Lists': never | undefined };
}): Promise<Event | undefined>;
export async function read({ 
  id, 
  ...rest
}: EndpointOptions<operations, 'read_cover_events'> & {
  header: { 'X-API-Value-Lists': 'include' };
}): Promise<EventExpanded | undefined>;
export async function read({ 
  id, 
  ...rest
}: EndpointOptions<operations, 'read_cover_events'>): Promise<Event|EventExpanded|undefined> {
  const { data: body, error } = await client().GET('/cover/events/{id}', {
    params: { path: { id,  }, ...rest }
  });
  if (error) {
    throw new RequestError(
      'Error retrieving Event',
      {
        component: READ_SCOPE,
        cause: error
      }
    );
  }
  const { data, value_lists } = body;
  return expandValues<operations, 'read_cover_events'>(data, value_lists);
}