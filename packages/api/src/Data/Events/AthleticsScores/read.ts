import { client } from '#Data/client.js';
import { RequestError } from '#errors/RequestError.js';
import { operations } from '#spec/Data-API.js';
import { EndpointOptions } from '#types/EndpointOptions.js';
import {
  expandValues,
  ResponseData,
  ResponseDataValuesExpanded
} from '#types/ResponseBody.js'

export const READ_SCOPE = 'events.athletics_scores:read';

export type AthleticsScore =
  | ResponseData<operations, 'read_events_athletics_scores'>
  | ResponseDataValuesExpanded<operations, 'read_events_athletics_scores'>;

/** Read Events: Athletics Scores */
export async function read({ 
  id, 
  ...rest
}: EndpointOptions<operations, 'read_events_athletics_scores'> & {
  header?: never | undefined | { 'X-API-Value-Lists': never | undefined };
}): Promise<ResponseData<operations, 'read_events_athletics_scores'> | undefined>;
export async function read({ 
  id, 
  ...rest
}: EndpointOptions<operations, 'read_events_athletics_scores'> & {
  header: { 'X-API-Value-Lists': 'include' };
}): Promise<ResponseDataValuesExpanded<operations, 'read_events_athletics_scores'> | undefined>;
export async function read({ 
  id, 
  ...rest
}: EndpointOptions<operations, 'read_events_athletics_scores'>): Promise<AthleticsScore | undefined> {
  const { data: body, error } = await client().GET('/events/athletics_scores/{id}', {
    params: { path: { id,  }, ...rest }
  });
  if (error) {
    throw new RequestError(
      'Error retrieving AthleticsScore',
      {
        component: READ_SCOPE,
        cause: error
      }
    );
  }
  const { data, value_lists } = body;
  return expandValues<operations, 'read_events_athletics_scores'>(data, value_lists);
}