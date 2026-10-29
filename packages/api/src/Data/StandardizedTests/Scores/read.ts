import { client } from '#Data/client.js';
import { RequestError } from '#errors/RequestError.js';
import { operations } from '#spec/Data-API.js';
import { EndpointOptions } from '#types/EndpointOptions.js';
import { ResponseData } from '#types/ResponseBody.js'

export const READ_SCOPE = 'standardized_tests.scores:read';

export type Score = ResponseData<operations, 'read_standardized_tests_scores'>;

/** Read Standardized Tests: Scores */
export async function read({ 
  id, 
  ...rest
}: EndpointOptions<operations, 'read_standardized_tests_scores'>): Promise<Score> {
  const {data,error} = await client().GET('/standardized_tests/scores/{id}', {
    params: { path: { id,  }, ...rest }
  });
  if (error) {
    throw new RequestError(
      'Error retrieving Score',
      {
        component: READ_SCOPE,
        cause: error
      }
    );
  }
  return data.data;
}