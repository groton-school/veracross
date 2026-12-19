import { client } from '#Data/client.js';
import { RequestError } from '#errors/RequestError.js';
import { operations } from '#spec/Data-API.js';
import { EndpointOptions } from '#types/EndpointOptions.js';

export const CREATE_SCOPE = 'exams.qualifications:create';

/** Create Exams: Qualifications */
export async function create({ 
  data,
  ...rest
}: EndpointOptions<operations, 'create_exams_qualifications'>): Promise<number|undefined> {
  const { data: {data: { id } = {}} = {},  error } = await client().POST('/exams/qualifications', {
    params: { ...rest },
    body: { data }
  });
  if (error) {
    throw new RequestError(
      'Error creating Qualification',
      {
        component: CREATE_SCOPE,
        cause: error
      }
    );
  }
  return id;
}