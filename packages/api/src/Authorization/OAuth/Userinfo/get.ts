import { client } from '#Authorization/client.js';
import { RequestError } from '#errors/RequestError.js';
import { operations } from '#spec/Authorization-API.js';
import { EndpointOptions } from '#types/EndpointOptions.js';
import { ResponseBody } from '#types/ResponseBody.js'


export type UserInfo = ResponseBody<operations, 'get-oauth-userinfo'>;

/** User Info */
export async function get({ 
  ...rest
}: EndpointOptions<operations, 'get-oauth-userinfo', 'GET'>): Promise<UserInfo|undefined> {
  const {data,error} = await client().GET('/oauth/userinfo', {
    params: { ...rest }
  });
  if (error) {
    throw new RequestError(
      'Error retrieving UserInfo',
      {
        component: 'unscoped get',
        cause: error
      }
    );
  }
  return data;
}