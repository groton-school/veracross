import { client } from '#Data/client.js';
import { RequestError } from '#errors/RequestError.js';
import { operations } from '#spec/Data-API.js';
import { EndpointOptions } from '#types/EndpointOptions.js';
import {  ResponseData } from '#types/ResponseData.js';
import {
  expandValues,
  ResponseDataValuesExpanded
} from '#types/ResponseValueLists.js'

export const READ_SCOPE = 'academics.rubric_scales:read';

export type RubricScale = ResponseData<operations, 'read_academics_rubric_scales'>;
export type RubricScaleExpanded = ResponseDataValuesExpanded<operations, 'read_academics_rubric_scales'>;

/** Read Academics: Rubric Scales */
export async function read({ 
  id, 
  ...rest
}: EndpointOptions<operations, 'read_academics_rubric_scales'> & {
  header?: never | undefined | { 'X-API-Value-Lists': never | undefined };
}): Promise<RubricScale | undefined>;
export async function read({ 
  id, 
  ...rest
}: EndpointOptions<operations, 'read_academics_rubric_scales'> & {
  header: { 'X-API-Value-Lists': 'include' };
}): Promise<RubricScaleExpanded | undefined>;
export async function read({ 
  id, 
  ...rest
}: EndpointOptions<operations, 'read_academics_rubric_scales'>): Promise<RubricScale|RubricScaleExpanded|undefined> {
  const { data: body, error } = await client().GET('/academics/rubric_scales/{id}', {
    params: { path: { id,  }, ...rest }
  });
  if (error) {
    throw new RequestError(
      'Error retrieving RubricScale',
      {
        component: READ_SCOPE,
        cause: error
      }
    );
  }
  const { data, value_lists } = body;
  return expandValues<operations, 'read_academics_rubric_scales'>(data, value_lists);
}