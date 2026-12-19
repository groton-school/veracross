import { client } from '#Data/client.js';
import { RequestError } from '#errors/RequestError.js';
import { operations } from '#spec/Data-API.js';
import { EndpointOptions } from '#types/EndpointOptions.js';

export const CREATE_SCOPE = 'cover.requests:create';

/** Create Cover: Requests */
export async function create({ 
  data,
  ...rest
}: EndpointOptions<operations, 'create_cover_requests'>): Promise<number|undefined> {
  const { data: {data: { id } = {}} = {},  error } = await client().POST('/cover/requests', {
    params: { ...rest },
    body: { data }
  });
  if (error) {
    throw new RequestError(
      'Error creating Request',
      {
        component: CREATE_SCOPE,
        cause: error
      }
    );
  }
  return id;
}