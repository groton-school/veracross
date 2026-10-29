import { client } from '#Data/client.js';
import { RequestError } from '#errors/RequestError.js';
import { operations } from '#spec/Data-API.js';
import { EndpointOptions } from '#types/EndpointOptions.js';

export const CREATE_SCOPE = 'admission.languages:create';

/** Create Admission: Languages */
export async function create({ 
  data,
  ...rest
}: EndpointOptions<operations, 'create_admission_languages'>): Promise<number|undefined> {
  const { data: {data: { id } = {}} = {},  error } = await client().POST('/admission/languages', {
    params: { ...rest },
    body: { data }
  });
  if (error) {
    throw new RequestError(
      'Error creating Language',
      {
        component: CREATE_SCOPE,
        cause: error
      }
    );
  }
  return id;
}