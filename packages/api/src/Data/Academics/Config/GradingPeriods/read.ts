import { client } from '#Data/client.js';
import { RequestError } from '#errors/RequestError.js';
import { operations } from '#spec/Data-API.js';
import { EndpointOptions } from '#types/EndpointOptions.js';
import {  ResponseData } from '#types/ResponseData.js';
import {
  expandValues,
  ResponseDataValuesExpanded
} from '#types/ResponseValueLists.js'

export const READ_SCOPE = 'academics.config.grading_periods:read';

export type GradingPeriod = ResponseData<operations, 'read_academics_grading_periods'>;
export type GradingPeriodExpanded = ResponseDataValuesExpanded<operations, 'read_academics_grading_periods'>;

/** Read Academics: Grading Periods */
export async function read({ 
  id, 
  ...rest
}: EndpointOptions<operations, 'read_academics_grading_periods'> & {
  header?: never | undefined | { 'X-API-Value-Lists': never | undefined };
}): Promise<GradingPeriod | undefined>;
export async function read({ 
  id, 
  ...rest
}: EndpointOptions<operations, 'read_academics_grading_periods'> & {
  header: { 'X-API-Value-Lists': 'include' };
}): Promise<GradingPeriodExpanded | undefined>;
export async function read({ 
  id, 
  ...rest
}: EndpointOptions<operations, 'read_academics_grading_periods'>): Promise<GradingPeriod|GradingPeriodExpanded|undefined> {
  const { data: body, error } = await client().GET('/academics/config/grading_periods/{id}', {
    params: { path: { id,  }, ...rest }
  });
  if (error) {
    throw new RequestError(
      'Error retrieving GradingPeriod',
      {
        component: READ_SCOPE,
        cause: error
      }
    );
  }
  const { data, value_lists } = body;
  return expandValues<operations, 'read_academics_grading_periods'>(data, value_lists);
}