import { client } from '#Data/client.js';
import { RequestError } from '#errors/RequestError.js';
import { operations } from '#spec/Data-API.js';
import { EndpointOptions } from '#types/EndpointOptions.js';

export const CREATE_SCOPE = 'person_roles:create';

/** Create Person Roles */
export async function create({ 
  data,
  ...rest
}: EndpointOptions<operations, 'create_person_roles'>): Promise<number|undefined> {
  const { data: {data: { id } = {}} = {},  error } = await client().POST('/person_roles', {
    params: { ...rest },
    body: { data }
  });
  if (error) {
    throw new RequestError(
      'Error creating CreatePersonRole',
      {
        component: CREATE_SCOPE,
        cause: error
      }
    );
  }
  return id;
}