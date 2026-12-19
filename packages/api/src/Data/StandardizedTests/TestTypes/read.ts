import { client } from '#Data/client.js';
import { RequestError } from '#errors/RequestError.js';
import { operations } from '#spec/Data-API.js';
import { EndpointOptions } from '#types/EndpointOptions.js';
import {  ResponseData } from '#types/ResponseData.js';
import {
  expandValues,
  ResponseDataValuesExpanded
} from '#types/ResponseValueLists.js'

export const READ_SCOPE = 'standardized_tests.test_types:read';

export type TestType = ResponseData<operations, 'read_standardized_tests_test_types'>;
export type TestTypeExpanded = ResponseDataValuesExpanded<operations, 'read_standardized_tests_test_types'>;

/** Read Standardized Tests: Test Types */
export async function read({ 
  id, 
  ...rest
}: EndpointOptions<operations, 'read_standardized_tests_test_types'> & {
  header?: never | undefined | { 'X-API-Value-Lists': never | undefined };
}): Promise<TestType | undefined>;
export async function read({ 
  id, 
  ...rest
}: EndpointOptions<operations, 'read_standardized_tests_test_types'> & {
  header: { 'X-API-Value-Lists': 'include' };
}): Promise<TestTypeExpanded | undefined>;
export async function read({ 
  id, 
  ...rest
}: EndpointOptions<operations, 'read_standardized_tests_test_types'>): Promise<TestType|TestTypeExpanded|undefined> {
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