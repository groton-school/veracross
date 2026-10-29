import { client } from '#Data/client.js';
import { RequestError } from '#errors/RequestError.js';
import { operations } from '#spec/Data-API.js';
import { EndpointOptions } from '#types/EndpointOptions.js';

export const CREATE_SCOPE = 'admission.applicants:create';

/** Create Admission: Applicants */
export async function create({ 
  data,
  ...rest
}: EndpointOptions<operations, 'create_admission_applicants'>): Promise<number|undefined> {
  const { data: {data: { id } = {}} = {},  error } = await client().POST('/admission/applicants', {
    params: { ...rest },
    body: { data }
  });
  if (error) {
    throw new RequestError(
      'Error creating Applicant',
      {
        component: CREATE_SCOPE,
        cause: error
      }
    );
  }
  return id;
}