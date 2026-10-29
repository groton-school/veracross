import { client } from '#Authorization/client.js';
import { RequestError } from '#errors/RequestError.js';
import { operations } from '#spec/Authorization-API.js';
import { EndpointOptions } from '#types/EndpointOptions.js';
import { ResponseBody } from '#types/ResponseBody.js'


export type Authorize = ResponseBody<operations, 'get-oauth-authorize'>;

/** Authorize */
export async function get({ 
  ...rest
}: EndpointOptions<operations, 'get-oauth-authorize', 'GET'>): Promise<Authorize|undefined> {
  const {data,error} = await client().GET('/oauth/authorize', {
    params: { ...rest }
  });
  if (error) {
    throw new RequestError(
      'Error retrieving Authorize',
      {
        component: 'unscoped get',
        cause: error
      }
    );
  }
  return data;
}