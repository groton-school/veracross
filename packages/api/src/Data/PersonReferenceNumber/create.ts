import { client } from '#Data/client.js';
import { RequestError } from '#errors/RequestError.js';
import { operations } from '#spec/Data-API.js';
import { EndpointOptions } from '#types/EndpointOptions.js';

export const CREATE_SCOPE = 'person_reference_number:create';

/** Create Person Reference Number */
export async function create({ 
  data,
  ...rest
}: EndpointOptions<operations, 'create_person_reference_number'>): Promise<number|undefined> {
  const { data: {data: { id } = {}} = {},  error } = await client().POST('/person_reference_number', {
    params: { ...rest },
    body: { data }
  });
  if (error) {
    throw new RequestError(
      'Error creating CreatePersonReferenceNumber',
      {
        component: CREATE_SCOPE,
        cause: error
      }
    );
  }
  return id;
}