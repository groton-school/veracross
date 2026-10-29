import { client } from '#Data/client.js';
import { RequestError } from '#errors/RequestError.js';
import { operations } from '#spec/Data-API.js';
import { EndpointOptions } from '#types/EndpointOptions.js';
import { ResponseData } from '#types/ResponseBody.js'

export const READ_SCOPE = 'standardized_tests.tests:read';

export type Test = ResponseData<operations, 'read_standardized_tests_tests'>;

/** Read Standardized Tests: Tests */
export async function read({ 
  id, 
  ...rest
}: EndpointOptions<operations, 'read_standardized_tests_tests'>): Promise<Test> {
  const {data,error} = await client().GET('/standardized_tests/tests/{id}', {
    params: { path: { id,  }, ...rest }
  });
  if (error) {
    throw new RequestError(
      'Error retrieving Test',
      {
        component: READ_SCOPE,
        cause: error
      }
    );
  }
  return data.data;
}