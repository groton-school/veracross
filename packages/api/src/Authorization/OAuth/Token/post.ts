import { client } from '#Authorization/client.js';
import { RequestError } from '#errors/RequestError.js';
import { operations } from '#spec/Authorization-API.js';
import { EndpointOptions } from '#types/EndpointOptions.js';
import { ResponseBody } from '#types/ResponseBody.js';


/** Create Access Token */
export async function post({ 
  body,
  ...params
}: EndpointOptions<operations, 'create-access-token'>): Promise<ResponseBody<operations, 'create-access-token'>|undefined> {
  const { header, ...rest} = params;
  const { data,  error } = await client().POST('/oauth/token', {
  params: {
    header: {
      ...header,
      'Content-Type': 'application/x-www-form-urlencoded'
    },
    ...rest },
  body
  });
  if (error) {
    throw new RequestError(
      'Error creating CreateAccessToken',
      {
        component: 'unscoped post',
        cause: error
      }
    );
  }
  return data;
}