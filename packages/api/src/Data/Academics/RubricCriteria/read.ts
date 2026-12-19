import { client } from '#Data/client.js';
import { RequestError } from '#errors/RequestError.js';
import { operations } from '#spec/Data-API.js';
import { EndpointOptions } from '#types/EndpointOptions.js';
import {  ResponseData } from '#types/ResponseData.js';
import {
  expandValues,
  ResponseDataValuesExpanded
} from '#types/ResponseValueLists.js'

export const READ_SCOPE = 'academics.rubric_criteria:read';

export type RubricCriterion = ResponseData<operations, 'read_academics_rubric_criteria'>;
export type RubricCriterionExpanded = ResponseDataValuesExpanded<operations, 'read_academics_rubric_criteria'>;

/** Read Academics: Rubric Criteria */
export async function read({ 
  id, 
  ...rest
}: EndpointOptions<operations, 'read_academics_rubric_criteria'> & {
  header?: never | undefined | { 'X-API-Value-Lists': never | undefined };
}): Promise<RubricCriterion | undefined>;
export async function read({ 
  id, 
  ...rest
}: EndpointOptions<operations, 'read_academics_rubric_criteria'> & {
  header: { 'X-API-Value-Lists': 'include' };
}): Promise<RubricCriterionExpanded | undefined>;
export async function read({ 
  id, 
  ...rest
}: EndpointOptions<operations, 'read_academics_rubric_criteria'>): Promise<RubricCriterion|RubricCriterionExpanded|undefined> {
  const { data: body, error } = await client().GET('/academics/rubric_criteria/{id}', {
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
  const { data, value_lists } = body;
  return expandValues<operations, 'read_academics_rubric_criteria'>(data, value_lists);
}