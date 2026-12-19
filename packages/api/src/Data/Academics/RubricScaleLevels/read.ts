import { client } from '#Data/client.js';
import { RequestError } from '#errors/RequestError.js';
import { operations } from '#spec/Data-API.js';
import { EndpointOptions } from '#types/EndpointOptions.js';
import {  ResponseData } from '#types/ResponseData.js';
import {
  expandValues,
  ResponseDataValuesExpanded
} from '#types/ResponseValueLists.js'

export const READ_SCOPE = 'academics.rubric_scale_levels:read';

export type RubricScalesLevel = ResponseData<operations, 'read_academics_rubric_scales_levels'>;
export type RubricScalesLevelExpanded = ResponseDataValuesExpanded<operations, 'read_academics_rubric_scales_levels'>;

/** Read Academics: Rubric Scales - Levels */
export async function read({ 
  id, 
  ...rest
}: EndpointOptions<operations, 'read_academics_rubric_scales_levels'> & {
  header?: never | undefined | { 'X-API-Value-Lists': never | undefined };
}): Promise<RubricScalesLevel | undefined>;
export async function read({ 
  id, 
  ...rest
}: EndpointOptions<operations, 'read_academics_rubric_scales_levels'> & {
  header: { 'X-API-Value-Lists': 'include' };
}): Promise<RubricScalesLevelExpanded | undefined>;
export async function read({ 
  id, 
  ...rest
}: EndpointOptions<operations, 'read_academics_rubric_scales_levels'>): Promise<RubricScalesLevel|RubricScalesLevelExpanded|undefined> {
  const { data: body, error } = await client().GET('/academics/rubric_scale_levels/{id}', {
    params: { path: { id,  }, ...rest }
  });
  if (error) {
    throw new RequestError(
      'Error retrieving RubricScalesLevel',
      {
        component: READ_SCOPE,
        cause: error
      }
    );
  }
  const { data, value_lists } = body;
  return expandValues<operations, 'read_academics_rubric_scales_levels'>(data, value_lists);
}