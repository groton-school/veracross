import { client } from '#Data/client.js';
import { RequestError } from '#errors/RequestError.js';
import { operations } from '#spec/Data-API.js';
import { EndpointOptions } from '#types/EndpointOptions.js';
import { RequestData } from '#types/RequestBody.js';

export type UpdateAncestralAffiliationPatch = RequestData<operations, 'update_ancestral_affiliations'>;

export const UPDATE_SCOPE = 'ancestral_affiliations:update';

/** Update Ancestral Affiliations */
export async function update({ 
  id, 
  data,
  ...rest
}: EndpointOptions<operations, 'update_ancestral_affiliations'>): Promise<void> {
  const { error } = await client().PATCH('/ancestral_affiliations/{id}', {
    params: { path: { id,  }, ...rest },
    body: { data }
  });
  if (error) {
    throw new RequestError(
      'Error updating UpdateAncestralAffiliation',
      {
        component: UPDATE_SCOPE,
        cause: error
      }
    );
  }
}