import { client } from '#Data/client.js';
import { RequestError } from '#errors/RequestError.js';
import { operations } from '#spec/Data-API.js';
import { EndpointOptions } from '#types/EndpointOptions.js';

export const CREATE_SCOPE = 'standardized_tests.test_types:create';

/** Create Standardized Tests: Test Types */
export async function create({ 
  data,
  ...rest
}: EndpointOptions<operations, 'create_standardized_tests_test_types'>): Promise<number|undefined> {
  const { data: {data: { id } = {}} = {},  error } = await client().POST('/standardized_tests/test_types', {
    params: { ...rest },
    body: { data }
  });
  if (error) {
    throw new RequestError(
      'Error creating TestType',
      {
        component: CREATE_SCOPE,
        cause: error
      }
    );
  }
  return id;
}