import { client } from '#Data/client.js';
import { RequestError } from '#errors/RequestError.js';
import { operations } from '#spec/Data-API.js';
import { EndpointOptions } from '#types/EndpointOptions.js';

export const CREATE_SCOPE = 'academics.rubric_criteria:create';

/** Create Academics: Rubric Criteria */
export async function create({ 
  data,
  ...rest
}: EndpointOptions<operations, 'create_academics_rubric_criteria'>): Promise<number|undefined> {
  const { data: {data: { id } = {}} = {},  error } = await client().POST('/academics/rubric_criteria', {
    params: { ...rest },
    body: { data }
  });
  if (error) {
    throw new RequestError(
      'Error creating RubricCriterion',
      {
        component: CREATE_SCOPE,
        cause: error
      }
    );
  }
  return id;
}