import { client } from '#Data/client.js';
import { RequestError } from '#errors/RequestError.js';
import { operations } from '#spec/Data-API.js';
import { EndpointOptions } from '#types/EndpointOptions.js';
import { ResponseData } from '#types/ResponseBody.js'

export const READ_SCOPE = 'academics.rubric_criteria:read';

export type RubricCriterion = ResponseData<operations, 'read_academics_rubric_criteria'>;

/** Read Academics: Rubric Criteria */
export async function read({ 
  id, 
  ...rest
}: EndpointOptions<operations, 'read_academics_rubric_criteria'>): Promise<RubricCriterion> {
  const {data,error} = await client().GET('/academics/rubric_criteria/{id}', {
    params: { path: { id,  }, ...rest }
  });
  if (error) {
    throw new RequestError(
      'Error retrieving RubricCriterion',
      {
        component: READ_SCOPE,
        cause: error
      }
    );
  }
  return data.data;
}