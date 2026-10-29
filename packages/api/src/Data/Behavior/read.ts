import { client } from '#Data/client.js';
import { RequestError } from '#errors/RequestError.js';
import { operations } from '#spec/Data-API.js';
import { EndpointOptions } from '#types/EndpointOptions.js';
import { ResponseData } from '#types/ResponseBody.js'

export const READ_SCOPE = 'behavior:read';

export type ReadBehavior = ResponseData<operations, 'read_behavior'>;

/** Read Behavior */
export async function read({ 
  id, 
  ...rest
}: EndpointOptions<operations, 'read_behavior'>): Promise<ReadBehavior> {
  const {data,error} = await client().GET('/behavior/{id}', {
    params: { path: { id,  }, ...rest }
  });
  if (error) {
    throw new RequestError(
      'Error retrieving ReadBehavior',
      {
        component: READ_SCOPE,
        cause: error
      }
    );
  }
  return data.data;
}