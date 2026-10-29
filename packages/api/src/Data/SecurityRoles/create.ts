import { client } from '#Data/client.js';
import { RequestError } from '#errors/RequestError.js';
import { operations } from '#spec/Data-API.js';
import { EndpointOptions } from '#types/EndpointOptions.js';

export const CREATE_SCOPE = 'security_roles:create';

/** Create Security Roles */
export async function create({ 
  data,
  ...rest
}: EndpointOptions<operations, 'create_security_roles'>): Promise<number|undefined> {
  const { data: {data: { id } = {}} = {},  error } = await client().POST('/security_roles', {
    params: { ...rest },
    body: { data }
  });
  if (error) {
    throw new RequestError(
      'Error creating CreateSecurityRole',
      {
        component: CREATE_SCOPE,
        cause: error
      }
    );
  }
  return id;
}