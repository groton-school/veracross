import { client } from '#Data/client.js';
import { RequestError } from '#errors/RequestError.js';
import { operations } from '#spec/Data-API.js';
import { EndpointOptions } from '#types/EndpointOptions.js';
import {  ResponseData } from '#types/ResponseData.js';
import {
  expandValues,
  ResponseDataValuesExpanded
} from '#types/ResponseValueLists.js'

export const READ_SCOPE = 'academics.rubric_categories:read';

export type RubricCategory = ResponseData<operations, 'read_academics_rubric_categories'>;
export type RubricCategoryExpanded = ResponseDataValuesExpanded<operations, 'read_academics_rubric_categories'>;

/** Read Academics: Rubric Categories */
export async function read({ 
  id, 
  ...rest
}: EndpointOptions<operations, 'read_academics_rubric_categories'> & {
  header?: never | undefined | { 'X-API-Value-Lists': never | undefined };
}): Promise<RubricCategory | undefined>;
export async function read({ 
  id, 
  ...rest
}: EndpointOptions<operations, 'read_academics_rubric_categories'> & {
  header: { 'X-API-Value-Lists': 'include' };
}): Promise<RubricCategoryExpanded | undefined>;
export async function read({ 
  id, 
  ...rest
}: EndpointOptions<operations, 'read_academics_rubric_categories'>): Promise<RubricCategory|RubricCategoryExpanded|undefined> {
  const { data: body, error } = await client().GET('/academics/rubric_categories/{id}', {
    params: { path: { id,  }, ...rest }
  });
  if (error) {
    throw new RequestError(
      'Error retrieving RubricCategory',
      {
        component: READ_SCOPE,
        cause: error
      }
    );
  }
  const { data, value_lists } = body;
  return expandValues<operations, 'read_academics_rubric_categories'>(data, value_lists);
}