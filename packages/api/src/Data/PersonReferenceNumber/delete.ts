import { client } from '#Data/client.js';
import { RequestError } from '#errors/RequestError.js';
import { operations } from '#spec/Data-API.js';
import { EndpointOptions } from '#types/EndpointOptions.js';

export const DELETE_SCOPE = 'person_reference_number:delete';

/** Delete Person Reference Number */
export async function delete_({ 
  id, 
  ...rest
}: EndpointOptions<operations, 'delete_person_reference_number'>): Promise<void> {
  const { error } = await client().DELETE('/person_reference_number/{id}', {
    params: { path: { id,  }, ...rest }
  });
  if (error) {
    throw new RequestError(
      'Error deleting DeletePersonReferenceNumber',
      {
        component: DELETE_SCOPE,
        cause: error
      }
    );
  }
}