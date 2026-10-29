import { client } from '#Data/client.js';
import { RequestError } from '#errors/RequestError.js';
import { operations } from '#spec/Data-API.js';
import { EndpointOptions } from '#types/EndpointOptions.js';
import { ResponseData } from '#types/ResponseBody.js'

export const READ_SCOPE = 'events.athletics_opponents:read';

export type AthleticsOpponent = ResponseData<operations, 'read_events_athletics_opponents'>;

/** Read Events: Athletics Opponents */
export async function read({ 
  id, 
  ...rest
}: EndpointOptions<operations, 'read_events_athletics_opponents'>): Promise<AthleticsOpponent> {
  const {data,error} = await client().GET('/events/athletics_opponents/{id}', {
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
  return data.data;
}