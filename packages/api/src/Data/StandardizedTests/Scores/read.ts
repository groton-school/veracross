import { client } from '#Data/client.js';
import { RequestError } from '#errors/RequestError.js';
import { operations } from '#spec/Data-API.js';
import { EndpointOptions } from '#types/EndpointOptions.js';
import {  ResponseData } from '#types/ResponseData.js';
import {
  expandValues,
  ResponseDataValuesExpanded
} from '#types/ResponseValueLists.js'

export const READ_SCOPE = 'standardized_tests.scores:read';

export type Score = ResponseData<operations, 'read_standardized_tests_scores'>;
export type ScoreExpanded = ResponseDataValuesExpanded<operations, 'read_standardized_tests_scores'>;

/** Read Standardized Tests: Scores */
export async function read({ 
  id, 
  ...rest
}: EndpointOptions<operations, 'read_standardized_tests_scores'> & {
  header?: never | undefined | { 'X-API-Value-Lists': never | undefined };
}): Promise<Score | undefined>;
export async function read({ 
  id, 
  ...rest
}: EndpointOptions<operations, 'read_standardized_tests_scores'> & {
  header: { 'X-API-Value-Lists': 'include' };
}): Promise<ScoreExpanded | undefined>;
export async function read({ 
  id, 
  ...rest
}: EndpointOptions<operations, 'read_standardized_tests_scores'>): Promise<Score|ScoreExpanded|undefined> {
  const { data: body, error } = await client().GET('/standardized_tests/scores/{id}', {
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
  const { data, value_lists } = body;
  return expandValues<operations, 'read_standardized_tests_scores'>(data, value_lists);
}