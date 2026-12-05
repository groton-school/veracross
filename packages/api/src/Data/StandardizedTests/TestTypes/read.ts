import { client } from '#Data/client.js';
import { RequestError } from '#errors/RequestError.js';
import { operations } from '#spec/Data-API.js';
import { EndpointOptions } from '#types/EndpointOptions.js';
import {
  expandValues,
  ResponseData,
  ResponseDataValuesExpanded
} from '#types/ResponseBody.js'

export const READ_SCOPE = 'standardized_tests.test_types:read';

export type TestType =
  | ResponseData<operations, 'read_standardized_tests_test_types'>
  | ResponseDataValuesExpanded<operations, 'read_standardized_tests_test_types'>;

/** Read Standardized Tests: Test Types */
export async function read({ 
  id, 
  ...rest
}: EndpointOptions<operations, 'read_standardized_tests_test_types'> & {
  header?: never | undefined | { 'X-API-Value-Lists': never | undefined };
}): Promise<ResponseData<operations, 'read_standardized_tests_test_types'> | undefined>;
export async function read({ 
  id, 
  ...rest
}: EndpointOptions<operations, 'read_standardized_tests_test_types'> & {
  header: { 'X-API-Value-Lists': 'include' };
}): Promise<ResponseDataValuesExpanded<operations, 'read_standardized_tests_test_types'> | undefined>;
export async function read({ 
  id, 
  ...rest
}: EndpointOptions<operations, 'read_standardized_tests_test_types'>): Promise<TestType | undefined> {
  const { data: body, error } = await client().GET('/standardized_tests/test_types/{id}', {
    params: { path: { id,  }, ...rest }
  });
  if (error) {
    throw new RequestError(
      'Error retrieving TestType',
      {
        component: READ_SCOPE,
        cause: error
      }
    );
  }
  const { data, value_lists } = body;
  return expandValues<operations, 'read_standardized_tests_test_types'>(data, value_lists);
}