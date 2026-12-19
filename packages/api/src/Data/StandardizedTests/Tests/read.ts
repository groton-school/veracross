import { client } from '#Data/client.js';
import { RequestError } from '#errors/RequestError.js';
import { operations } from '#spec/Data-API.js';
import { EndpointOptions } from '#types/EndpointOptions.js';
import {  ResponseData } from '#types/ResponseData.js';
import {
  expandValues,
  ResponseDataValuesExpanded
} from '#types/ResponseValueLists.js'

export const READ_SCOPE = 'standardized_tests.tests:read';

export type Test = ResponseData<operations, 'read_standardized_tests_tests'>;
export type TestExpanded = ResponseDataValuesExpanded<operations, 'read_standardized_tests_tests'>;

/** Read Standardized Tests: Tests */
export async function read({ 
  id, 
  ...rest
}: EndpointOptions<operations, 'read_standardized_tests_tests'> & {
  header?: never | undefined | { 'X-API-Value-Lists': never | undefined };
}): Promise<Test | undefined>;
export async function read({ 
  id, 
  ...rest
}: EndpointOptions<operations, 'read_standardized_tests_tests'> & {
  header: { 'X-API-Value-Lists': 'include' };
}): Promise<TestExpanded | undefined>;
export async function read({ 
  id, 
  ...rest
}: EndpointOptions<operations, 'read_standardized_tests_tests'>): Promise<Test|TestExpanded|undefined> {
  const { data: body, error } = await client().GET('/standardized_tests/tests/{id}', {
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
  const { data, value_lists } = body;
  return expandValues<operations, 'read_standardized_tests_tests'>(data, value_lists);
}