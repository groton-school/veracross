import { client } from '#Data/client.js';
import { RequestError } from '#errors/RequestError.js';
import { operations } from '#spec/Data-API.js';
import { EndpointOptions } from '#types/EndpointOptions.js';

export const CREATE_SCOPE = 'exams.qualification_components:create';

/** Create Exams: Qualification Components */
export async function create({ 
  data,
  ...rest
}: EndpointOptions<operations, 'create_exams_qualification_components'>): Promise<number|undefined> {
  const { data: {data: { id } = {}} = {},  error } = await client().POST('/exams/qualification_components', {
    params: { ...rest },
    body: { data }
  });
  if (error) {
    throw new RequestError(
      'Error creating QualificationComponent',
      {
        component: CREATE_SCOPE,
        cause: error
      }
    );
  }
  return id;
}