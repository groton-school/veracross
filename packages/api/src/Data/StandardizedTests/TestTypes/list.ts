import { client, defaults } from '#Data/client.js';
import { RequestError } from '#errors/RequestError.js';
import { operations } from '#spec/Data-API.js';
import { EndpointOptions } from '#types/EndpointOptions.js';
import {  ResponseData } from '#types/ResponseData.js';
import {
  expandValues,
  ResponseDataValuesExpanded
} from '#types/ResponseValueLists.js'

export const LIST_SCOPE = 'standardized_tests.test_types:list';

export type TestTypeCollection = ResponseData<operations, 'list_standardized_tests_test_types'>;
export type TestTypeExpandedCollection = ResponseDataValuesExpanded<operations, 'list_standardized_tests_test_types'>;

/** List Standardized Tests: Test Types */
export async function list({ 
  header,
  ...rest
}: EndpointOptions<operations, 'list_standardized_tests_test_types'> & {
  header?: never | undefined | { 'X-API-Value-Lists': never | undefined };
}): Promise<TestTypeCollection>;
export async function list({ 
  header,
  ...rest
}: EndpointOptions<operations, 'list_standardized_tests_test_types'> & {
  header: { 'X-API-Value-Lists': 'include' };
}): Promise<TestTypeExpandedCollection>;
export async function list({ 
  header,
  ...rest
}: EndpointOptions<operations, 'list_standardized_tests_test_types'>): Promise<TestTypeCollection|TestTypeExpandedCollection> {
  const collection = [];
  let page = !!header && header['X-Page-Number'] ?
    header['X-Page-Number'] :
    1;
  const page_size = !!header && header['X-Page-Size'] ?
    header['X-Page-Size'] :
    defaults().DEFAULT_PAGE_SIZE;
  let done: boolean;
  do {
    const { data: body, error } = await client().GET('/standardized_tests/test_types', {
      params: {
                header: {
          ...header,
          'X-Page-Number': page,
          'X-Page-Size': page_size
        },
        ...rest
      }
    });
    if (error) {
      throw new RequestError(
        `Error list of TestType at page ${page}`,
        {
          component: LIST_SCOPE,
          cause: error
        }
      );
    }
    const { data, value_lists } = body;
    collection.push(...expandValues<operations, 'list_standardized_tests_test_types'>(
      data,
      value_lists
    ));
    page++;
    done = data.length < page_size;
  } while (!done);
  return collection as TestTypeCollection|TestTypeExpandedCollection;
}