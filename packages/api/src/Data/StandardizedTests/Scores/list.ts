import { client, defaults } from '#Data/client.js';
import { RequestError } from '#errors/RequestError.js';
import { operations } from '#spec/Data-API.js';
import { EndpointOptions } from '#types/EndpointOptions.js';
import {  ResponseData } from '#types/ResponseData.js';
import {
  expandValues,
  ResponseDataValuesExpanded
} from '#types/ResponseValueLists.js'

export const LIST_SCOPE = 'standardized_tests.scores:list';

export type ScoreCollection = ResponseData<operations, 'list_standardized_tests_scores'>;
export type ScoreExpandedCollection = ResponseDataValuesExpanded<operations, 'list_standardized_tests_scores'>;

/** List Standardized Tests: Scores */
export async function list({ 
  header,
  ...rest
}: EndpointOptions<operations, 'list_standardized_tests_scores'> & {
  header?: never | undefined | { 'X-API-Value-Lists': never | undefined };
}): Promise<ScoreCollection>;
export async function list({ 
  header,
  ...rest
}: EndpointOptions<operations, 'list_standardized_tests_scores'> & {
  header: { 'X-API-Value-Lists': 'include' };
}): Promise<ScoreExpandedCollection>;
export async function list({ 
  header,
  ...rest
}: EndpointOptions<operations, 'list_standardized_tests_scores'>): Promise<ScoreCollection|ScoreExpandedCollection> {
  const collection = [];
  let page = !!header && header['X-Page-Number'] ?
    header['X-Page-Number'] :
    1;
  const page_size = !!header && header['X-Page-Size'] ?
    header['X-Page-Size'] :
    defaults().DEFAULT_PAGE_SIZE;
  let done: boolean;
  do {
    const { data: body, error } = await client().GET('/standardized_tests/scores', {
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
        `Error list of Score at page ${page}`,
        {
          component: LIST_SCOPE,
          cause: error
        }
      );
    }
    const { data, value_lists } = body;
    collection.push(...expandValues<operations, 'list_standardized_tests_scores'>(
      data,
      value_lists
    ));
    page++;
    done = data.length < page_size;
  } while (!done);
  return collection as ScoreCollection|ScoreExpandedCollection;
}