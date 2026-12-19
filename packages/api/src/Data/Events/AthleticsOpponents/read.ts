import { client } from '#Data/client.js';
import { RequestError } from '#errors/RequestError.js';
import { operations } from '#spec/Data-API.js';
import { EndpointOptions } from '#types/EndpointOptions.js';
import {  ResponseData } from '#types/ResponseData.js';
import {
  expandValues,
  ResponseDataValuesExpanded
} from '#types/ResponseValueLists.js'

export const READ_SCOPE = 'events.athletics_opponents:read';

export type AthleticsOpponent = ResponseData<operations, 'read_events_athletics_opponents'>;
export type AthleticsOpponentExpanded = ResponseDataValuesExpanded<operations, 'read_events_athletics_opponents'>;

/** Read Events: Athletics Opponents */
export async function read({ 
  id, 
  ...rest
}: EndpointOptions<operations, 'read_events_athletics_opponents'> & {
  header?: never | undefined | { 'X-API-Value-Lists': never | undefined };
}): Promise<AthleticsOpponent | undefined>;
export async function read({ 
  id, 
  ...rest
}: EndpointOptions<operations, 'read_events_athletics_opponents'> & {
  header: { 'X-API-Value-Lists': 'include' };
}): Promise<AthleticsOpponentExpanded | undefined>;
export async function read({ 
  id, 
  ...rest
}: EndpointOptions<operations, 'read_events_athletics_opponents'>): Promise<AthleticsOpponent|AthleticsOpponentExpanded|undefined> {
  const { data: body, error } = await client().GET('/events/athletics_opponents/{id}', {
    params: { path: { id,  }, ...rest }
  });
  if (error) {
    throw new RequestError(
      'Error retrieving AthleticsOpponent',
      {
        component: READ_SCOPE,
        cause: error
      }
    );
  }
  const { data, value_lists } = body;
  return expandValues<operations, 'read_events_athletics_opponents'>(data, value_lists);
}