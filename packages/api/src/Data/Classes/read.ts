import { client } from '#Data/client.js';
import { RequestError } from '#errors/RequestError.js';
import { operations } from '#spec/Data-API.js';
import { EndpointOptions } from '#types/EndpointOptions.js';
import { ResponseData } from '#types/ResponseBody.js'

export const READ_SCOPE = 'classes:read';

export type ReadClass = ResponseData<operations, 'read_classes'>;

/** Read Classes */
export async function read({ 
  id, 
  ...rest
}: EndpointOptions<operations, 'read_classes'>): Promise<ReadClass> {
  const {data,error} = await client().GET('/classes/{id}', {
    params: { path: { id,  }, ...rest }
  });
  if (error) {
    throw new RequestError(
      'Error retrieving ReadClass',
      {
        component: READ_SCOPE,
        cause: error
      }
    );
  }
  return data.data;
}