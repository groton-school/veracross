import { client } from '#Data/client.js';
import { RequestError } from '#errors/RequestError.js';
import { operations } from '#spec/Data-API.js';
import { EndpointOptions } from '#types/EndpointOptions.js';

export const DELETE_SCOPE = 'ancestral_affiliations:delete';

/** Delete Ancestral Affiliations */
export async function delete_({ 
  id, 
  ...rest
}: EndpointOptions<operations, 'delete_ancestral_affiliations'>): Promise<void> {
  const { error } = await client().DELETE('/ancestral_affiliations/{id}', {
    params: { path: { id,  }, ...rest }
  });
  if (error) {
    throw new RequestError(
      'Error deleting DeleteAncestralAffiliation',
      {
        component: DELETE_SCOPE,
        cause: error
      }
    );
  }
}