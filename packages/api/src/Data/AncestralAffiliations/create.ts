import { client } from '#Data/client.js';
import { RequestError } from '#errors/RequestError.js';
import { operations } from '#spec/Data-API.js';
import { EndpointOptions } from '#types/EndpointOptions.js';

export const CREATE_SCOPE = 'ancestral_affiliations:create';

/** Create Ancestral Affiliations */
export async function create({ 
  data,
  ...rest
}: EndpointOptions<operations, 'create_ancestral_affiliations'>): Promise<number|undefined> {
  const { data: {data: { id } = {}} = {},  error } = await client().POST('/ancestral_affiliations', {
    params: { ...rest },
    body: { data }
  });
  if (error) {
    throw new RequestError(
      'Error creating CreateAncestralAffiliation',
      {
        component: CREATE_SCOPE,
        cause: error
      }
    );
  }
  return id;
}