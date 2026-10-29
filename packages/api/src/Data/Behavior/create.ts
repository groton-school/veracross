import { client } from '#Data/client.js';
import { RequestError } from '#errors/RequestError.js';
import { operations } from '#spec/Data-API.js';
import { EndpointOptions } from '#types/EndpointOptions.js';

export const CREATE_SCOPE = 'behavior:create';

/** Create Behavior */
export async function create({ 
  data,
  ...rest
}: EndpointOptions<operations, 'create_behavior'>): Promise<number|undefined> {
  const { data: {data: { id } = {}} = {},  error } = await client().POST('/behavior', {
    params: { ...rest },
    body: { data }
  });
  if (error) {
    throw new RequestError(
      'Error creating CreateBehavior',
      {
        component: CREATE_SCOPE,
        cause: error
      }
    );
  }
  return id;
}