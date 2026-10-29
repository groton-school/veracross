import { client } from '#Data/client.js';
import { RequestError } from '#errors/RequestError.js';
import { operations } from '#spec/Data-API.js';
import { EndpointOptions } from '#types/EndpointOptions.js';

export const CREATE_SCOPE = 'events.athletics:create';

/** Create Events: Athletics */
export async function create({ 
  data,
  ...rest
}: EndpointOptions<operations, 'create_events_athletics'>): Promise<number|undefined> {
  const { data: {data: { id } = {}} = {},  error } = await client().POST('/events/athletics', {
    params: { ...rest },
    body: { data }
  });
  if (error) {
    throw new RequestError(
      'Error creating Athletics',
      {
        component: CREATE_SCOPE,
        cause: error
      }
    );
  }
  return id;
}