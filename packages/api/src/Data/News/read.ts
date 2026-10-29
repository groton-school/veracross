import { client } from '#Data/client.js';
import { RequestError } from '#errors/RequestError.js';
import { operations } from '#spec/Data-API.js';
import { EndpointOptions } from '#types/EndpointOptions.js';
import { ResponseData } from '#types/ResponseBody.js'

export const READ_SCOPE = 'news:read';

export type ReadNew = ResponseData<operations, 'read_news'>;

/** Read News */
export async function read({ 
  id, 
  ...rest
}: EndpointOptions<operations, 'read_news'>): Promise<ReadNew> {
  const {data,error} = await client().GET('/news/{id}', {
    params: { path: { id,  }, ...rest }
  });
  if (error) {
    throw new RequestError(
      'Error retrieving ReadNew',
      {
        component: READ_SCOPE,
        cause: error
      }
    );
  }
  return data.data;
}