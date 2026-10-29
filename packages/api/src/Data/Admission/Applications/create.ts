import { client } from '#Data/client.js';
import { RequestError } from '#errors/RequestError.js';
import { operations } from '#spec/Data-API.js';
import { EndpointOptions } from '#types/EndpointOptions.js';

export const CREATE_SCOPE = 'admission.applications:create';

/** Create Admission: Applications */
export async function create({ 
  data,
  ...rest
}: EndpointOptions<operations, 'create_admission_applications'>): Promise<number|undefined> {
  const { data: {data: { id } = {}} = {},  error } = await client().POST('/admission/applications', {
    params: { ...rest },
    body: { data }
  });
  if (error) {
    throw new RequestError(
      'Error creating Application',
      {
        component: CREATE_SCOPE,
        cause: error
      }
    );
  }
  return id;
}